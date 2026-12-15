import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { gallery } from './data/gallery';
import { academy } from './config/academy';

function Gallery() {
  const { t, i18n } = useTranslation();
  const [active, setActive] = useState(-1);
  const touchStart = useRef(null);
  const language = i18n.language === 'mr' ? 'mr' : 'en';
  const close = () => setActive(-1);
  const previous = () => setActive((index) => (index - 1 + gallery.length) % gallery.length);
  const next = () => setActive((index) => (index + 1) % gallery.length);

  useEffect(() => {
    if (active < 0) return undefined;
    document.body.classList.add('modal-open');
    const handleKey = (event) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') previous();
      if (event.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKey);
    };
  }, [active]);

  const onTouchStart = (event) => { touchStart.current = event.changedTouches[0].clientX; };
  const onTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(delta) > 48) (delta > 0 ? previous : next)();
    touchStart.current = null;
  };

  return <main className="gallery-page page-content">
    <div className="section-wrap">
      <p className="gallery-eyebrow">{academy.name[language]}</p>
      <h1>{t('gallery')}</h1>
      <p className="gallery-intro">{t('galleryIntro')}</p>
      <div className="gallery-grid">
        {gallery.map((photo, index) => <button className="gallery-card" type="button" key={photo.url} onClick={() => setActive(index)} aria-label={`${t('openPhoto')}: ${photo.caption[language]}`}>
          <img src={photo.url} alt={photo.caption[language]} loading="lazy" />
          <span>{photo.caption[language]}</span>
        </button>)}
      </div>
    </div>
    {active >= 0 && <div className="lightbox" role="dialog" aria-modal="true" aria-label={t('photoViewer')} onClick={close} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <button className="lightbox-close" type="button" aria-label={t('close')} onClick={close}>×</button>
      <button className="lightbox-arrow previous" type="button" aria-label={t('previousPhoto')} onClick={(event) => { event.stopPropagation(); previous(); }}>‹</button>
      <figure onClick={(event) => event.stopPropagation()}>
        <img src={gallery[active].url} alt={gallery[active].caption[language]} />
        <figcaption>{gallery[active].caption[language]} <span>({active + 1}/{gallery.length})</span></figcaption>
      </figure>
      <button className="lightbox-arrow next" type="button" aria-label={t('nextPhoto')} onClick={(event) => { event.stopPropagation(); next(); }}>›</button>
    </div>}
  </main>;
}

export default Gallery;
