import { useState } from 'react';
import { Link } from 'react-router-dom';
import { apiPost } from './api';

function ForgotPassword() {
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
      setMessage('Could not send the request. Check the email and try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>Forgot password</h2>
      <input type="email" placeholder="Your email" value={email}
             onChange={(e) => setEmail(e.target.value)} required />{' '}
      <button type="submit" disabled={busy}>Get reset link</button>
      {message && <p>{message}</p>}
      <p><Link to="/login">Back to sign in</Link></p>
    </form>
  );
}

export default ForgotPassword;