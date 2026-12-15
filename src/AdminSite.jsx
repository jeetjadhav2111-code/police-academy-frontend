import { useEffect, useState } from 'react';
import { apiGet, apiPost, apiUpload } from './api';
import { useTranslation } from 'react-i18next';

const EMPTY = { course: 'GROUND', title: '', content: '', sortOrder: 0 };

function AdminSite() {
  const { t } = useTranslation();
  const [items, setItems] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState('');
    const [file, setFile] = useState(null);
  const [caption, setCaption] = useState('');

  const load = () => {
    apiGet('/api/public/syllabus').then(setItems).catch(() => setMessage(t('couldNotLoadSyllabus')));
    apiGet('/api/public/gallery').then(setPhotos).catch(() => setMessage(t('couldNotLoadPhotos')));
  };
  useEffect(load, []);

  async function run(action, success) {
    try {
      await action();
      setMessage(success);
      load();
    } catch {
      setMessage(t('notSavedCheckFields'));
    }
  }

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  function add(e) {
    e.preventDefault();
    run(async () => {
      await apiPost('/api/admin/syllabus', { ...form, sortOrder: Number(form.sortOrder) });
      setForm(EMPTY);
    }, t('syllabusTopicAdded'));
  }
  function upload(e) {
    e.preventDefault();
    const formEl = e.target;
    if (!file) return;
    if (file.size > 3_000_000) {
      setMessage(t('photoSizeLimit'));
      return;
    }
    run(async () => {
      const data = new FormData();
      data.append('file', file);
      data.append('caption', caption);
      await apiUpload('/api/admin/gallery', data);
      setFile(null);
      setCaption('');
      formEl.reset();
    }, t('photoUploaded'));
  }
  return (
    <div style={{ maxWidth: '40rem', margin: '2rem auto', textAlign: 'left' }}>
      <h3>{t('websiteContent')}</h3>
      {message && <p><strong>{message}</strong></p>}

      <form onSubmit={add}>
        <select value={form.course} onChange={change('course')}>
          <option value="GROUND">{t('groundCourse')}</option>
          <option value="TECHNICAL">{t('technicalCourse')}</option>
        </select>{' '}
        <input required maxLength={150} placeholder={t('topicTitle')} aria-label={t('topicTitle')} value={form.title} onChange={change('title')} />{' '}
        <input type="number" min="0" max="1000" title={t('order')} aria-label={t('order')} value={form.sortOrder} onChange={change('sortOrder')} style={{ width: '4.5rem' }} />
        <textarea required maxLength={2000} placeholder={t('topicDetails')} aria-label={t('topicDetails')} value={form.content} onChange={change('content')}
                  style={{ display: 'block', width: '100%', boxSizing: 'border-box', margin: '8px 0' }} />
        <button type="submit">{t('addTopic')}</button>
      </form>

      {items.map((s) => (
        <div key={s.id} style={{ marginTop: 8 }}>
          {s.course}: {s.title}{' '}
          <button onClick={() => run(() => apiPost(`/api/admin/syllabus/${s.id}/delete`, {}), t('topicDeleted'))}>
            {t('delete')}
          </button>
        </div>
      ))}

      <h4>{t('galleryPhotos')}</h4>
      
            <form onSubmit={upload} style={{ marginBottom: 12 }}>
        <input required type="file" accept="image/jpeg,image/png"
               onChange={(e) => setFile(e.target.files[0] ?? null)} />{' '}
        <input maxLength={150} placeholder={t('caption')} aria-label={t('caption')} value={caption}
               onChange={(e) => setCaption(e.target.value)} />{' '}
        <button type="submit">{t('uploadPhoto')}</button>
      </form>

      {photos.length === 0 && <p>{t('noPhotosYet')}</p>}
      {photos.map((p) => (
        <div key={p.id} style={{ marginBottom: 8 }}>
          <img className="admin-gallery-thumb" src={p.image_url} alt={p.caption} />{' '}
          {p.caption}{' '}
          <button onClick={() => run(() => apiPost(`/api/admin/gallery/${p.id}/delete`, {}), t('photoDeleted'))}>
            {t('delete')}
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminSite;
