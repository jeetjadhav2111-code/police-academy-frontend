import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { academy } from '../config/academy';
import { socialLinks } from '../config/social';

const socials = [
  ['instagram', 'Instagram', <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" className="icon-fill"/></svg>],
  ['whatsapp', 'WhatsApp', <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.8Z"/><path d="M9 8.4c.4-.5.8-.4 1.1.1l.8 1.4c.2.4 0 .7-.4 1l-.5.4c.7 1.4 1.7 2.3 3 2.9l.5-.7c.2-.3.5-.4.9-.2l1.3.7c.4.2.5.6.3 1-.4.9-1.3 1.4-2.3 1.2-3.3-.7-6.1-3.4-6.7-6.3-.2-.8.7-1.4 2-1.5Z"/></svg>],
  ['telegram', 'Telegram', <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 3-4 18-6-6-3.5 3 .5-5L21 3Z"/><path d="m8 13 8-6"/></svg>],
];

export function SocialLinks({ className = '' }) {
  return <div className={`social-links ${className}`.trim()}>
    {socials.filter(([key]) => socialLinks[key]).map(([key, label, icon]) => (
      <a key={key} href={socialLinks[key]} target="_blank" rel="noopener noreferrer" aria-label={label}>{icon}</a>
    ))}
  </div>;
}

export function SiteHeader() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const language = i18n.language === 'mr' ? 'mr' : 'en';
  const closeMenu = () => setOpen(false);
  const setLanguage = (event) => i18n.changeLanguage(event.target.value);

  return <header className="site-header">
    <Link className="site-brand" to="/" onClick={closeMenu} aria-label={academy.name[language]}>
      <span className="brand-emblem" aria-hidden="true">✦</span>
      <span>{academy.name[language]}</span>
    </Link>
    <button className="menu-toggle" type="button" aria-label={open ? t('closeMenu') : t('openMenu')} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
      <span/><span/><span/>
    </button>
    <nav id="site-navigation" className={`site-navigation${open ? ' is-open' : ''}`} aria-label={t('mainNavigation')}>
      <Link to="/" onClick={closeMenu} aria-current={location.pathname === '/' ? 'page' : undefined}>{t('navHome')}</Link>
      <Link to="/gallery" onClick={closeMenu} aria-current={location.pathname === '/gallery' ? 'page' : undefined}>{t('navGallery')}</Link>
      <Link to="/register" onClick={closeMenu}>{t('navRegister')}</Link>
      <Link to="/login" onClick={closeMenu}>{t('navLogin')}</Link>
      <label className="language-picker">
        <span className="visually-hidden">{t('language')}</span>
        <select value={language} onChange={setLanguage} aria-label={t('language')}>
          <option value="en">English</option>
          <option value="mr">मराठी</option>
        </select>
      </label>
    </nav>
  </header>;
}

export function SiteFooter() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'mr' ? 'mr' : 'en';
  const query = encodeURIComponent(academy.mapQuery);
  return <footer className="site-footer">
    <div className="site-footer-inner">
      <section>
        <h2>{academy.name[lang]}</h2>
        <p>{t('footerPromise')}</p>
        <SocialLinks />
      </section>
      <section>
        <h2>{t('location')}</h2>
        <p>{academy.address[lang]}</p>
        <a className="directions-link" href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noopener noreferrer">{t('getDirections')} ↗</a>
      </section>
    </div>
    <p className="copyright">© {new Date().getFullYear()} {academy.name[lang]}</p>
  </footer>;
}
