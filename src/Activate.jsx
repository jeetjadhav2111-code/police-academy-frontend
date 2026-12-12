import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiPost } from './api';

function Activate() {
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
      setMessage('This link is invalid, used or expired. Ask the academy for a new one.');
    }
  }

  if (done) return <p>Your account is active. <Link to="/login">Sign in</Link></p>;

  return (
    <form onSubmit={submit}>
      <h2>Set your password</h2>
      <input type="password" placeholder="At least 10 characters" minLength={10} maxLength={72}
             value={password} onChange={(e) => setPassword(e.target.value)} required />{' '}
      <button type="submit">Activate account</button>
      {message && <p style={{ color: 'crimson' }}>{message}</p>}
    </form>
  );
}

export default Activate;