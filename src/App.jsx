import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Home from './Home';
import Gallery from './Gallery';
import Login from './Login';
import Dashboard from './Dashboard';
import RegistrationForm from './RegistrationForm';
import TeacherAttendance from './TeacherAttendance';
import TeacherTests from './TeacherTests';
import StudentAttendance from './StudentAttendance';
import StudentResults from './StudentResults';
import AdminRegistrations from './AdminRegistrations';
import AdminEnrollment from './AdminEnrollment';
import AdminActivation from './AdminActivation';
import AdminReports from './AdminReports';
import AdminInquiries from './AdminInquiries';
import AdminSite from './AdminSite';
import Activate from './Activate';
import ForgotPassword from './ForgotPassword';
import Correction from './Correction';
import { getMe, logout } from './api';
import { academy } from './config/academy';
import { SiteHeader, SiteFooter } from './components/SiteChrome';
import './Dashboard.css';
import './Auth.css';
import './responsive.css';

function homeFor(user) {
  if (!user) return '/login';
  if (user.roles.includes('ROLE_ADMIN')) return '/admin';
  if (user.roles.includes('ROLE_TEACHER')) return '/teacher';
  if (user.roles.includes('ROLE_STUDENT')) return '/student';
  return '/login';
}

function App() {
  const [user, setUser] = useState(undefined);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    getMe().then(setUser).catch(() => setUser(null));
  }, []);

  useEffect(() => {
    const language = i18n.language === 'mr' ? 'mr' : 'en';
    document.documentElement.lang = language;
    document.title = `${academy.name[language]} | ${t('siteTitleSuffix')}`;
  }, [i18n.language, t]);

  async function handleLogout() {
    await logout();
    setUser(null);
  }

  function guard(role, titleKey, content) {
    if (user === undefined) {
      return <main className="page-content"><p className="loading-message">{t('loading')}</p></main>;
    }
    if (!user) return <Navigate to="/login" replace />;
    if (!user.roles.includes(role)) return <Navigate to={homeFor(user)} replace />;

    return <div className="portal">
      <Dashboard titleKey={titleKey} user={user} onLogout={handleLogout}>{content}</Dashboard>
    </div>;
  }

  const admin = <>
    <AdminRegistrations />
    <AdminEnrollment />
    <AdminActivation />
    <AdminReports />
    <AdminInquiries />
    <AdminSite />
  </>;

  return <BrowserRouter>
    <div className="site-shell">
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/register" element={<RegistrationForm />} />
        <Route path="/activate" element={<Activate />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/correction" element={<Correction />} />
        <Route path="/login" element={user ? <Navigate to={homeFor(user)} replace /> : <Login onLoggedIn={setUser} />} />
        <Route path="/admin" element={guard('ROLE_ADMIN', 'adminDashboard', admin)} />
        <Route path="/teacher" element={guard('ROLE_TEACHER', 'teacherDashboard', <><TeacherAttendance /><TeacherTests /></>)} />
        <Route path="/student" element={guard('ROLE_STUDENT', 'studentDashboard', <><StudentAttendance /><StudentResults /></>)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <SiteFooter />
    </div>
  </BrowserRouter>;
}

export default App;
