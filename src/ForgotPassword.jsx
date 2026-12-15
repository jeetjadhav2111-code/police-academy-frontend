import { useState } from 'react';
import { Link } from 'react-router-dom';
import { apiPost } from './api';
import { useTranslation } from 'react-i18next';

function ForgotPassword() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const result = await apiPost('/api/public/forgot-password', { email });
      setMessage(result.message);
    } catch {
      setMessage(t('forgotFailure'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="public-form-page page-content">
    <form onSubmit={submit}>
      <h2>{t('forgotPassword')}</h2>
      <input type="email" placeholder={t('yourEmail')} aria-label={t('yourEmail')} value={email}
             onChange={(e) => setEmail(e.target.value)} required />{' '}
      <button type="submit" disabled={busy}>{busy ? t('sending') : t('getResetLink')}</button>
      {message && <p>{message}</p>}
      <p><Link to="/login">{t('backToSignIn')}</Link></p>
    </form>
    </main>
  );
}

export default ForgotPassword;
