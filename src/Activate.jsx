import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiPost } from './api';
import { useTranslation } from 'react-i18next';

function Activate() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [done, setDone] = useState(false);

  async function submit(e) {
    e.preventDefault();
    try {
      await apiPost('/api/public/activate', { token: params.get('token'), password });
      setDone(true);
    } catch {
      setMessage(t('invalidActivationLink'));
    }
  }

  if (done) return <main className="public-form-page page-content"><p>{t('accountActive')} <Link to="/login">{t('navLogin')}</Link></p></main>;

  return (
    <main className="public-form-page page-content"><form onSubmit={submit}>
      <h2>{t('setPassword')}</h2>
      <input type="password" placeholder={t('passwordMinimum')} aria-label={t('password')} minLength={10} maxLength={72}
             value={password} onChange={(e) => setPassword(e.target.value)} required />{' '}
      <button type="submit">{t('activateAccount')}</button>
      {message && <p style={{ color: 'crimson' }}>{message}</p>}
    </form></main>
  );
}

export default Activate;
