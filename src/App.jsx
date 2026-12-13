import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './Home';
import Login from './Login';
import Dashboard from './Dashboard';
import RegistrationForm from './RegistrationForm';
import TeacherAttendance from './TeacherAttendance';
import StudentAttendance from './StudentAttendance';
import AdminRegistrations from './AdminRegistrations';
import AdminEnrollment from './AdminEnrollment';
import AdminActivation from './AdminActivation';
import AdminReports from './AdminReports';
import Activate from './Activate';
import ForgotPassword from './ForgotPassword';
import Correction from './Correction';
import { getMe, logout } from './api';
import TeacherTests from './TeacherTests';
import StudentResults from './StudentResults';


function homeFor(user) {
  if (!user) return '/login';
  if (user.roles.includes('ROLE_ADMIN')) return '/admin';
  if (user.roles.includes('ROLE_TEACHER')) return '/teacher';
  if (user.roles.includes('ROLE_STUDENT')) return '/student';
  return '/login';
}

function App() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    getMe().then(setUser).catch(() => setUser(null));
  }, []);

  async function handleLogout() {
    await logout();
    setUser(null);
  }

  function guard(role, title, content) {
    if (!user) return <Navigate to="/login" replace />;
    if (!user.roles.includes(role)) return <Navigate to={homeFor(user)} replace />;
    return <Dashboard title={title} user={user} onLogout={handleLogout}>{content}</Dashboard>;
  }

  if (user === undefined) return <p>Loading...</p>;

  const admin = (
    <>
      <AdminRegistrations />
      <AdminEnrollment />
      <AdminActivation />
      <AdminReports />
    </>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegistrationForm />} />
        <Route path="/activate" element={<Activate />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/correction" element={<Correction />} />
        <Route
          path="/login"
          element={user ? <Navigate to={homeFor(user)} replace /> : <Login onLoggedIn={setUser} />}
        />
        <Route path="/admin" element={guard('ROLE_ADMIN', 'Admin dashboard', admin)} />
       <Route path="/teacher" element={guard('ROLE_TEACHER', 'Teacher dashboard', <><TeacherAttendance /><TeacherTests /></>)} />
        <Route path="/student" element={guard('ROLE_STUDENT', 'Student dashboard', <><StudentAttendance /><StudentResults /></>)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;