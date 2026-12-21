import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';
import { academy } from '../config/academy';
import { socialLinks } from '../config/social';
import { createContactLinks } from '../config/contactLinks';
import logo from '../assets/logo.png';

const socials = [
  { key: 'instagram', label: 'socialInstagram', Icon: FaInstagram },
  { key: 'whatsapp', label: 'socialWhatsApp', Icon: FaWhatsapp },
  { key: 'telegram', label: 'socialTelegram', Icon: FaTelegramPlane },
];

export function SocialLinks({ className = '' }) {
  const { t } = useTranslation();
  const availableSocials = socials.filter(({ key }) => (
    typeof socialLinks[key] === 'string' && socialLinks[key].trim().length > 0
  ));

  if (availableSocials.length === 0) return null;

  return <div className={['social-links', className].filter(Boolean).join(' ')}>
    {availableSocials.map(({ key, label, Icon }) => (
      <a key={key} href={socialLinks[key]} target="_blank" rel="noopener noreferrer" aria-label={t(label)}>
        <Icon aria-hidden="true" focusable="false" />
      </a>
    ))}
  </div>;
}

export function SiteHeader({ user }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const language = i18n.language === 'mr' ? 'mr' : 'en';
  const closeMenu = () => setOpen(false);
  const setLanguage = (event) => i18n.changeLanguage(event.target.value);

  return <header className="site-header">
    <Link className="site-brand" to="/" onClick={closeMenu} aria-label={academy.name[language]}>
      <img className="site-logo" src={logo} alt={t('academyLogoAlt')} />
      <span className="site-brand-name">{academy.name[language]}</span>
    </Link>
    <button className="menu-toggle" type="button" aria-label={open ? t('closeMenu') : t('openMenu')} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
      <span/><span/><span/>
    </button>
    <nav id="site-navigation" className={open ? 'site-navigation is-open' : 'site-navigation'} aria-label={t('mainNavigation')}>
      <Link to="/" onClick={closeMenu} aria-current={location.pathname === '/' ? 'page' : undefined}>{t('navHome')}</Link>
      <Link to="/about" onClick={closeMenu} aria-current={location.pathname === '/about' ? 'page' : undefined}>{t('navAbout')}</Link>
      <Link to="/register" onClick={closeMenu}>{t('navRegister')}</Link>
      <Link to="/gallery" onClick={closeMenu} aria-current={location.pathname === '/gallery' ? 'page' : undefined}>{t('navGallery')}</Link>
      <Link to="/login" onClick={closeMenu}>{t('navLogin')}</Link>
      {user && <Link to="/announcements" onClick={closeMenu} aria-current={location.pathname === '/announcements' ? 'page' : undefined}>{t('navAnnouncements')}</Link>}
      {user && <Link to="/chat" onClick={closeMenu} aria-current={location.pathname === '/chat' ? 'page' : undefined}>{t('groupChat')}</Link>}
      <label className="language-picker">
        <span className="visually-hidden">{t('language')}</span>
        <select value={language} onChange={setLanguage} aria-label={t('language')}>
          <option value="en">{t('languageEnglish')}</option>
          <option value="mr">{t('languageMarathi')}</option>
        </select>
      </label>
    </nav>
  </header>;
}

export function SiteFooter() {
  const { t, i18n } = useTranslation();
  const language = i18n.language === 'mr' ? 'mr' : 'en';
  const ownerName = academy.ownerName.trim();
  const ownerPhone = academy.ownerPhone.trim();
  const contact = ownerPhone ? createContactLinks(ownerPhone) : null;
  const mapDestination = encodeURIComponent(academy.mapQuery);

  return <footer className="site-footer">
    <div className="site-footer-inner">
      <section className="footer-about">
        <div className="footer-brand">
          <img className="footer-logo" src={logo} alt={t('academyLogoAlt')} />
          <h2>{academy.name[language]}</h2>
        </div>
        <p>{t('footerPromise')}</p>
        <SocialLinks className="footer-social-links" />
      </section>

      <nav className="footer-quick-links" aria-label={t('quickLinks')}>
        <h2>{t('quickLinks')}</h2>
        <ul>
          <li><Link to="/">{t('navHome')}</Link></li>
          <li><Link to="/gallery">{t('navGallery')}</Link></li>
          <li><Link to="/register">{t('navRegister')}</Link></li>
          <li><Link to="/login">{t('navLogin')}</Link></li>
        </ul>
      </nav>

      <section className="footer-contact">
        <h2>{t('contact')}</h2>
        {ownerName && <p><strong>{t('ownerName')}:</strong> {ownerName}</p>}
        {ownerPhone && <p><strong>{t('ownerPhone')}:</strong> <a href={contact.tel}>{ownerPhone}</a></p>}
        {contact?.whatsapp && <a className="footer-contact-whatsapp" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">{t('contactWhatsApp')}</a>}
        {academy.email.trim() && <p><strong>{t('email')}:</strong> <a href={'mailto:' + academy.email}>{academy.email}</a></p>}
        <p className="footer-address"><strong>{t('location')}:</strong> {t('academyAddress')}</p>
        <a className="directions-link" href={'https://www.google.com/maps/dir/?api=1&destination=' + mapDestination} target="_blank" rel="noopener noreferrer">{t('getDirections')}</a>
      </section>
    </div>
    <p className="copyright">© {new Date().getFullYear()} {academy.name[language]}</p>
  </footer>;
}
