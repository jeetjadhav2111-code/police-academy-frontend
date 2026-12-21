import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiGet } from './api';
import { academy } from './config/academy';
import { socialLinks } from './config/social';
import { createContactLinks } from './config/contactLinks';
import AdmissionInquiryForm from './AdmissionInquiryForm';
import { SocialLinks } from './components/SiteChrome';
import aboutGroupImage from './assets/police/gallery-teamwork.svg';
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
  const location = useLocation();
  const [syllabus, setSyllabus] = useState([]);
  const [mottoIndex, setMottoIndex] = useState(0);
  const language = i18n.language === 'mr' ? 'mr' : 'en';
  const ownerName = academy.ownerName.trim();
  const ownerPhone = academy.ownerPhone.trim();
  const ownerContact = ownerPhone ? createContactLinks(ownerPhone) : null;
  const hasSocials = Object.values(socialLinks).some((url) => typeof url === 'string' && url.trim().length > 0);
  const whyChooseUs = academy.about.whyChooseUs[language];
  const trainingPrograms = academy.about.trainingPrograms[language];

  useEffect(() => {
    apiGet('/api/public/syllabus').then((data) => setSyllabus(syllabusItems(data))).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setMottoIndex((index) => (index + 1) % motivations.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/about') return undefined;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname]);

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
      <section className="section about-us" id="about" aria-labelledby="about-us-title">
        <div className="about-us-heading">
          <p className="about-eyebrow">{t('aboutEyebrow')}</p>
          <h2 id="about-us-title">{t('aboutUs')}</h2>
          <p>{t('aboutDescription')}</p>
        </div>

        <div className="about-story">
          <figure className="about-photo">
            <img src={aboutGroupImage} alt={t('aboutGroupPhotoAlt')} />
            <figcaption>{t('aboutPhotoCaption')}</figcaption>
          </figure>
          <article className="about-card about-story-card">
            <p className="about-card-eyebrow">{t('aboutUs')}</p>
            <h3>{t('academyStory')}</h3>
            <p>{academy.about.story[language]}</p>
          </article>
        </div>

        <div className="about-principles">
          <article className="about-card">
            <span className="about-card-mark" aria-hidden="true">01</span>
            <h3>{t('academyMission')}</h3>
            <p>{academy.about.mission[language]}</p>
          </article>
          <article className="about-card">
            <span className="about-card-mark" aria-hidden="true">02</span>
            <h3>{t('academyVision')}</h3>
            <p>{academy.about.vision[language]}</p>
          </article>
          <article className="about-card about-why-card">
            <span className="about-card-mark" aria-hidden="true">03</span>
            <h3>{t('whyChooseUs')}</h3>
            <ul className="about-feature-list">
              {whyChooseUs.map((reason, index) => <li key={`reason-${index}`}>{reason}</li>)}
            </ul>
          </article>
        </div>

        <section className="about-programs" aria-labelledby="about-programs-title">
          <div className="about-programs-heading">
            <p className="about-card-eyebrow">{t('courses')}</p>
            <h3 id="about-programs-title">{t('trainingPrograms')}</h3>
            <p>{t('coursesDescription')}</p>
          </div>
          <ul className="about-program-list">
            {trainingPrograms.map((program, index) => <li key={`program-${index}`}>{program}</li>)}
          </ul>
        </section>
      </section>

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
