import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiGet, apiPost } from './api';
import { academy } from './config/academy';
import { SocialLinks } from './components/SiteChrome';
import './Home.css';

const EMPTY = { name: '', mobile: '', email: '', course: 'BOTH', message: '' };
const motivations = ['mottoDiscipline', 'mottoSweat', 'mottoDream', 'mottoCourage', 'mottoWork'];

function Home() {
  const { t, i18n } = useTranslation();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('');
  const [syllabus, setSyllabus] = useState([]);
  const [mottoIndex, setMottoIndex] = useState(0);
  const language = i18n.language === 'mr' ? 'mr' : 'en';

  useEffect(() => {
    apiGet('/api/public/syllabus').then(setSyllabus).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setMottoIndex((index) => (index + 1) % motivations.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  const change = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  async function submit(event) {
    event.preventDefault();
    try {
      await apiPost('/api/public/inquiries', form);
      setForm(EMPTY);
      setStatus(t('inquirySuccess'));
    } catch {
      setStatus(t('inquiryFailure'));
    }
  }

  return <div className="home">
    <header className="hero">
      <div className="wrap hero-content">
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

      <section className="section inquiry" id="contact">
        <h2>{t('admissionInquiry')}</h2>
        <form onSubmit={submit}>
          <label>{t('yourName')}<input required maxLength={150} autoComplete="name" value={form.name} onChange={change('name')} /></label>
          <label>{t('mobileNumber')}<input required type="tel" inputMode="numeric" pattern="\d{10}" title={t('tenDigits')} value={form.mobile} onChange={change('mobile')} /></label>
          <label>{t('emailOptional')}<input type="email" autoComplete="email" value={form.email} onChange={change('email')} /></label>
          <label>{t('course')}<select value={form.course} onChange={change('course')}>
            <option value="GROUND">{t('groundCourse')}</option><option value="TECHNICAL">{t('technicalCourse')}</option><option value="BOTH">{t('bothCourses')}</option>
          </select></label>
          <label>{t('yourQuestion')}<textarea maxLength={1000} value={form.message} onChange={change('message')} /></label>
          <button className="btn" type="submit">{t('sendInquiry')}</button>
        </form>
        {status && <p className="status" role="status">{status}</p>}
      </section>

      <section className="section location-section" id="location">
        <div className="location-copy"><h2>{t('location')}</h2><p>{academy.address[language]}</p>
          <a className="btn" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(academy.mapQuery)}`} target="_blank" rel="noopener noreferrer">{t('getDirections')}</a>
          <p className="contact-social-label">{t('connectWithUs')}</p><SocialLinks />
        </div>
        <div className="map-frame"><iframe title={t('mapTitle')} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(academy.mapQuery)}&output=embed`} /></div>
      </section>
    </main>
  </div>;
}

export default Home;
