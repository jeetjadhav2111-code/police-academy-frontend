import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { apiDelete, apiGet, apiPut, apiUpload } from './api';

const MAX_IMAGE_SIZE = 50 * 1024 * 1024;
const MAX_VIDEO_SIZE = 120 * 1024 * 1024;

function photoImage(photo) {
  return photo.imageUrl || photo.image_url || '';
}

function mediaType(file) {
  const extension = file.name.split('.').pop().toLowerCase();
  if (['jpg', 'jpeg', 'png', 'webp'].includes(extension)) return 'image';
  if (['mp4', 'webm'].includes(extension)) return 'video';
  return '';
}

function sizeErrorKey(type) {
  return type === 'video' ? 'galleryVideoFileSizeError' : 'galleryImageFileSizeError';
}

function isVideoUrl(url) {
  return /\/video\/upload\//i.test(url) || /\.(mp4|webm)(?:[?#].*)?$/i.test(url);
}

function AdminGallery() {
  const { t } = useTranslation();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [queue, setQueue] = useState([]);
  const [errorKey, setErrorKey] = useState('');
  const [successKey, setSuccessKey] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ captionEn: '', captionMr: '' });
  const [busyId, setBusyId] = useState(null);
  const previewUrls = useRef([]);

  const refreshPhotos = useCallback(async () => {
    setLoading(true);
    try {
      const result = await apiGet('/api/gallery');
      setPhotos(Array.isArray(result) ? result : []);
      setLoadFailed(false);
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPhotos();
  }, [refreshPhotos]);

  useEffect(() => () => {
    previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  function clearPreviewUrls() {
    previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
    previewUrls.current = [];
  }

  function selectFiles(event) {
    clearPreviewUrls();
    const incoming = Array.from(event.target.files || []);
    const invalidKeys = new Set();
    const validFiles = incoming.filter((file) => {
      const type = mediaType(file);
      if (!type) {
        invalidKeys.add('galleryFileTypeError');
        return false;
      }
      const maxSize = type === 'video' ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE;
      if (file.size > maxSize) {
        invalidKeys.add(sizeErrorKey(type));
        return false;
      }
      return true;
    });

    const nextQueue = validFiles.map((file, index) => {
      const preview = URL.createObjectURL(file);
      previewUrls.current.push(preview);
      return {
        key: file.name + '-' + file.lastModified + '-' + index,
        file,
        mediaType: mediaType(file),
        preview,
        captionEn: '',
        captionMr: '',
      };
    });
    setQueue(nextQueue);
    setErrorKey(Array.from(invalidKeys).join('|'));
    setSuccessKey('');
    event.target.value = '';
  }

  function changeCaption(key, field, value) {
    setQueue((current) => current.map((item) => (
      item.key === key ? { ...item, [field]: value } : item
    )));
  }

  async function uploadPhotos(event) {
    event.preventDefault();
    if (queue.length === 0) return;
    const sizeErrors = Array.from(new Set(queue.filter((item) => (
      item.file.size > (item.mediaType === 'video' ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE)
    )).map((item) => sizeErrorKey(item.mediaType))));
    if (sizeErrors.length > 0) {
      setErrorKey(sizeErrors.join('|'));
      return;
    }
    if (queue.some((item) => !item.captionEn.trim() || !item.captionMr.trim())) {
      setErrorKey('galleryCaptionsRequired');
      return;
    }

    setErrorKey('');
    setSuccessKey('');
    setUploading(true);
    setUploadProgress(0);
    const totalBytes = Math.max(1, queue.reduce((sum, item) => sum + item.file.size, 0));
    let uploadedBytes = 0;
    let uploadedCount = 0;

    try {
      for (const item of queue) {
        const body = new FormData();
        body.append('file', item.file);
        body.append('captionEn', item.captionEn.trim());
        body.append('captionMr', item.captionMr.trim());

        await apiUpload('/api/gallery', body, (filePercent) => {
          const currentBytes = item.file.size * filePercent / 100;
          setUploadProgress(Math.min(100, Math.round(((uploadedBytes + currentBytes) / totalBytes) * 100)));
        });
        uploadedBytes += item.file.size;
        uploadedCount += 1;
        setUploadProgress(Math.round((uploadedBytes / totalBytes) * 100));
      }

      setUploadProgress(100);
      clearPreviewUrls();
      setQueue([]);
      setSuccessKey('galleryUploadSuccess');
      await refreshPhotos();
    } catch {
      if (uploadedCount > 0) {
        const remaining = queue.slice(uploadedCount);
        const completedPreviews = queue.slice(0, uploadedCount).map((item) => item.preview);
        completedPreviews.forEach((url) => URL.revokeObjectURL(url));
        previewUrls.current = previewUrls.current.filter((url) => !completedPreviews.includes(url));
        setQueue(remaining);
      }
      setErrorKey('galleryUploadError');
    } finally {
      setUploading(false);
    }
  }

  function beginEdit(photo) {
    setEditingId(photo.id);
    setDraft({
      captionEn: photo.captionEn || photo.caption_en || '',
      captionMr: photo.captionMr || photo.caption_mr || '',
    });
    setErrorKey('');
    setSuccessKey('');
  }

  async function saveCaptions(photo) {
    if (!draft.captionEn.trim() || !draft.captionMr.trim()) {
      setErrorKey('galleryCaptionsRequired');
      return;
    }
    setBusyId(photo.id);
    setErrorKey('');
    setSuccessKey('');
    try {
      await apiPut('/api/gallery/' + photo.id, {
        captionEn: draft.captionEn.trim(),
        captionMr: draft.captionMr.trim(),
      });
      setPhotos((current) => current.map((item) => (
        item.id === photo.id
          ? { ...item, captionEn: draft.captionEn.trim(), captionMr: draft.captionMr.trim() }
          : item
      )));
      setEditingId(null);
      setSuccessKey('galleryCaptionsSaved');
    } catch {
      setErrorKey('galleryCaptionSaveError');
    } finally {
      setBusyId(null);
    }
  }

  async function deletePhoto(photo) {
    if (!window.confirm(t('confirmDeleteGalleryPhoto'))) return;
    setBusyId(photo.id);
    setErrorKey('');
    setSuccessKey('');
    try {
      await apiDelete('/api/gallery/' + photo.id);
      setPhotos((current) => current.filter((item) => item.id !== photo.id));
      setSuccessKey('photoDeleted');
    } catch {
      setErrorKey('galleryDeleteError');
    } finally {
      setBusyId(null);
    }
  }

  return <section className="admin-gallery-manager">
    <h3>{t('manageGallery')}</h3>
    <p>{t('galleryUploadGuidance')}</p>
    {loadFailed && <p role="alert">{t('couldNotLoadPhotos')}</p>}
    {errorKey && <p className="gallery-admin-error" role="alert">{errorKey.split('|').map((key) => t(key)).join(' ')}</p>}
    {successKey && <p className="gallery-admin-success" role="status">{t(successKey)}</p>}

    <form className="admin-gallery-upload" onSubmit={uploadPhotos}>
      <label htmlFor="gallery-files">{t('chooseGalleryImages')}</label>
      <input id="gallery-files" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,.jpg,.jpeg,.png,.webp,.mp4,.webm" multiple onChange={selectFiles} />
      {queue.length > 0 && <div className="admin-gallery-queue">
        {queue.map((item, index) => <article className="admin-gallery-queue-card" key={item.key}>
          {item.mediaType === 'video'
            ? <video src={item.preview} controls playsInline preload="metadata" aria-label={t('videoPreview')} />
            : <img src={item.preview} alt={t('galleryPreview')} />}
          <p className="admin-gallery-file-name">{item.file.name}</p>
          <label htmlFor={'gallery-caption-en-' + index}>{t('captionEnglish')}</label>
          <input id={'gallery-caption-en-' + index} value={item.captionEn} onChange={(event) => changeCaption(item.key, 'captionEn', event.target.value)} />
          <label htmlFor={'gallery-caption-mr-' + index}>{t('captionMarathi')}</label>
          <input id={'gallery-caption-mr-' + index} value={item.captionMr} onChange={(event) => changeCaption(item.key, 'captionMr', event.target.value)} />
        </article>)}
      </div>}
      {uploading && <div className="gallery-upload-progress">
        <progress max="100" value={uploadProgress} aria-label={t('galleryUploadProgress', { progress: uploadProgress })} />
        <p role="status">{t('galleryUploadProgress', { progress: uploadProgress })}</p>
      </div>}
      <button type="submit" disabled={uploading || queue.length === 0}>{uploading ? t('uploading') : t('uploadGalleryPhotos')}</button>
    </form>

    <h4>{t('galleryPhotos')}</h4>
    {loading && <p role="status">{t('loading')}</p>}
    {!loading && !loadFailed && photos.length === 0 && <p>{t('noPhotosYet')}</p>}
    {!loadFailed && <div className="admin-gallery-grid">
      {photos.map((photo) => {
        const image = photoImage(photo);
        const captionEn = photo.captionEn || photo.caption_en || '';
        const captionMr = photo.captionMr || photo.caption_mr || '';
        const isEditing = editingId === photo.id;
        const busy = busyId === photo.id;
        const video = isVideoUrl(image);
        return <article className="admin-gallery-card" key={photo.id}>
          {video
            ? <video className="admin-gallery-thumb" src={image} controls playsInline preload="metadata" aria-label={captionEn || captionMr || t('videoPreview')} />
            : <img className="admin-gallery-thumb" src={image} alt={captionEn || captionMr || t('gallery')} loading="lazy" />}
          {isEditing ? <div className="admin-gallery-edit-form">
            <label>{t('captionEnglish')}<input value={draft.captionEn} onChange={(event) => setDraft((current) => ({ ...current, captionEn: event.target.value }))} /></label>
            <label>{t('captionMarathi')}<input value={draft.captionMr} onChange={(event) => setDraft((current) => ({ ...current, captionMr: event.target.value }))} /></label>
            <button type="button" disabled={busy} onClick={() => saveCaptions(photo)}>{t('saveCaptions')}</button>{' '}
            <button type="button" disabled={busy} onClick={() => setEditingId(null)}>{t('cancel')}</button>
          </div> : <>
            {captionEn && <p><strong>{t('captionEnglish')}:</strong> {captionEn}</p>}
            {captionMr && <p><strong>{t('captionMarathi')}:</strong> {captionMr}</p>}
            <button type="button" disabled={busy || uploading} onClick={() => beginEdit(photo)}>{t('editCaptions')}</button>{' '}
            <button type="button" disabled={busy || uploading} onClick={() => deletePhoto(photo)}>{t('delete')}</button>
          </>}
        </article>;
      })}
    </div>}
  </section>;
}

export default AdminGallery;
