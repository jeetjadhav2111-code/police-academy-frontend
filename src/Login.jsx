import { useState } from 'react';
import { login } from './api';
import './Login.css';
import logo from './assets/logo.png';
import { useTranslation } from 'react-i18next';

function Login({ onLoggedIn }) {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const user = await login(email, password);
      onLoggedIn(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <img className="auth-logo" src={logo} alt={t('academyLogoAlt')} />
        <h2>{t('navLogin')}</h2>
        <label>{t('email')}
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>{t('password')}
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <p className="login-error" role="alert">{error}</p>}
        <button type="submit" disabled={busy}>
          {busy ? t('signingIn') : t('navLogin')}
        </button>
        <p><a href="/forgot-password">{t('forgotPassword')}</a></p>
      </form>
    </div>
  );
}

export default Login;
