import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { apiGet } from './api';
import { academy } from './config/academy';

function photoImage(photo) {
  return photo.imageUrl || photo.image_url || '';
}

function photoCaption(photo, language) {
  const english = photo.captionEn || photo.caption_en || '';
  const marathi = photo.captionMr || photo.caption_mr || '';
  return language === 'mr' ? (marathi || english) : (english || marathi);
}

function Gallery() {
  const { t, i18n } = useTranslation();
  const language = i18n.language === 'mr' ? 'mr' : 'en';
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const touchStart = useRef(null);

  useEffect(() => {
    let mounted = true;
    apiGet('/api/gallery')
      .then((result) => {
        if (mounted) setPhotos(Array.isArray(result) ? result : []);
      })
      .catch(() => {
        if (mounted) setLoadFailed(true);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    document.body.classList.add('modal-open');
    const handleKey = (event) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowLeft') {
        setActiveIndex((index) => (index - 1 + photos.length) % photos.length);
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((index) => (index + 1) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, photos.length]);

  const previous = () => setActiveIndex((index) => (index - 1 + photos.length) % photos.length);
  const next = () => setActiveIndex((index) => (index + 1) % photos.length);
  const onTouchStart = (event) => { touchStart.current = event.changedTouches[0].clientX; };
  const onTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(delta) > 48) (delta > 0 ? previous : next)();
    touchStart.current = null;
  };

  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  return <main className="gallery-page page-content">
    <div className="section-wrap">
      <p className="gallery-eyebrow">{academy.name[language]}</p>
      <h1>{t('gallery')}</h1>
      <p className="gallery-intro">{t('galleryIntro')}</p>
      {loading && <p role="status">{t('loading')}</p>}
      {loadFailed && <p role="alert">{t('couldNotLoadPhotos')}</p>}
      {!loading && !loadFailed && photos.length === 0 && <p>{t('noPhotosYet')}</p>}
      {!loadFailed && <div className="gallery-grid">
        {photos.map((photo, index) => {
          const caption = photoCaption(photo, language);
          return <button className="gallery-card" type="button" key={photo.id ?? photoImage(photo)} onClick={() => setActiveIndex(index)} aria-label={caption ? t('openPhoto') + ': ' + caption : t('openPhoto')}>
            <img src={photoImage(photo)} alt={caption || t('gallery')} loading="lazy" />
            {caption && <span>{caption}</span>}
          </button>;
        })}
      </div>}
    </div>
    {activePhoto && <div className="lightbox" role="dialog" aria-modal="true" aria-label={t('photoViewer')} onClick={() => setActiveIndex(null)} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <button className="lightbox-close" type="button" aria-label={t('close')} onClick={() => setActiveIndex(null)}>×</button>
      <button className="lightbox-arrow previous" type="button" aria-label={t('previousPhoto')} onClick={(event) => { event.stopPropagation(); previous(); }}>‹</button>
      <figure onClick={(event) => event.stopPropagation()}>
        <img src={photoImage(activePhoto)} alt={photoCaption(activePhoto, language) || t('gallery')} />
        {photoCaption(activePhoto, language) && <figcaption>{photoCaption(activePhoto, language)} <span>({activeIndex + 1}/{photos.length})</span></figcaption>}
      </figure>
      <button className="lightbox-arrow next" type="button" aria-label={t('nextPhoto')} onClick={(event) => { event.stopPropagation(); next(); }}>›</button>
    </div>}
  </main>;
}

export default Gallery;