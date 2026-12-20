import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiGet } from './api';
import { academy } from './config/academy';
import { socialLinks } from './config/social';
import { createContactLinks } from './config/contactLinks';
import AdmissionInquiryForm from './AdmissionInquiryForm';
import { SocialLinks } from './components/SiteChrome';
import './Home.css';

const motivations = ['mottoDiscipline', 'mottoSweat', 'mottoDream', 'mottoCourage'];

function syllabusItems(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function Home({ user }) {
  const { t, i18n } = useTranslation();
  const [syllabus, setSyllabus] = useState([]);
  const [mottoIndex, setMottoIndex] = useState(0);
  const language = i18n.language === 'mr' ? 'mr' : 'en';
  const ownerName = academy.ownerName.trim();
  const ownerPhone = academy.ownerPhone.trim();
  const ownerContact = ownerPhone ? createContactLinks(ownerPhone) : null;
  const hasSocials = Object.values(socialLinks).some((url) => typeof url === 'string' && url.trim().length > 0);

  useEffect(() => {
    apiGet('/api/public/syllabus').then((data) => setSyllabus(syllabusItems(data))).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setMottoIndex((index) => (index + 1) % motivations.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  return <div className="home">
    <header className="hero">
      <div className="wrap hero-content">
        <svg className="hero-shield" viewBox="0 0 64 72" role="img" aria-label={t('academyBadge')}><title>{t('academyBadge')}</title><path d="M32 3 57 12v22c0 17-11 28-25 35C18 62 7 51 7 34V12z"/><path d="m32 17 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z"/></svg>
        <p className="hero-eyebrow">{t('heroEyebrow')}</p>
        <h1>{academy.name[language]}</h1>
        <p className="hero-lead">{t('heroLead')}</p>
        <blockquote className="motto" aria-live="polite">{t(motivations[mottoIndex])}</blockquote>
        <div className="actions">
          <Link className="btn" to="/register">{t('registerStudent')}</Link>
          <Link className="btn btn-outline" to="/login">{t('navLogin')}</Link>
        </div>
      </div>
    </header>

    <main className="wrap home-main">
      <div className="section columns">
        <section>
          <h2>{t('aboutAcademy')}</h2>
          <p>{t('aboutDescription')}</p>
        </section>
        <section>
          <h2>{t('courses')}</h2>
          <p>{t('coursesDescription')}</p>
        </section>
      </div>

      {syllabus.length > 0 && <section className="section">
        <h2>{t('syllabus')}</h2>
        <div className="columns">
          {['GROUND', 'TECHNICAL'].map((course) => {
            const items = syllabus.filter((item) => item.course === course);
            return items.length > 0 && <div key={course}>
              <h3>{course === 'GROUND' ? t('groundCourse') : t('technicalCourse')}</h3>
              {items.map((item) => <div key={item.id} className="topic"><strong>{item.title}</strong>{item.content}</div>)}
            </div>;
          })}
        </div>
      </section>}

      <section className="section gallery-teaser">
        <div><h2>{t('gallery')}</h2><p>{t('galleryIntro')}</p></div>
        <Link className="btn btn-outline-dark" to="/gallery">{t('viewGallery')} <span aria-hidden="true">↗</span></Link>
      </section>

      <section className="section group-chat-teaser">
        <div className="group-chat-teaser-icon" aria-hidden="true">☏</div>
        <div className="group-chat-teaser-copy"><h2>{t('groupChat')}</h2><p>{t('groupChatIntro')}</p></div>
        <Link className="btn" to={user ? '/chat' : '/login'}>{t('openGroupChat')}</Link>
      </section>

      <section className="section inquiry" id="contact">
        <h2>{t('admissionInquiry')}</h2>
        <AdmissionInquiryForm />
      </section>

      <section className="section location-section" id="location">
        <div className="location-copy">
          <h2>{t('location')}</h2>
          <p>{t('academyAddress')}</p>
          <a className="btn" href={'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(academy.mapQuery)} target="_blank" rel="noopener noreferrer">{t('getDirections')}</a>
          {(ownerName || ownerPhone) && <section className="owner-contact" aria-label={t('contact')}>
            <h3>{t('contact')}</h3>
            {ownerName && <p><strong>{t('ownerName')}:</strong> {ownerName}</p>}
            {ownerPhone && <p><strong>{t('ownerPhone')}:</strong> <a href={ownerContact.tel}>{ownerPhone}</a></p>}
            {ownerContact?.whatsapp && <a className="btn btn-outline-dark owner-whatsapp" href={ownerContact.whatsapp} target="_blank" rel="noopener noreferrer">{t('contactWhatsApp')}</a>}
          </section>}
          {hasSocials && <>
            <p className="contact-social-label">{t('connectWithUs')}</p>
            <SocialLinks />
          </>}
        </div>
        <div className="map-frame"><iframe title={t('mapTitle')} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={'https://www.google.com/maps?q=' + encodeURIComponent(academy.mapQuery) + '&output=embed'} /></div>
      </section>
    </main>
  </div>;
}

export default Home;
