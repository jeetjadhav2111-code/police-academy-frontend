import { useState } from 'react';
import { login } from './api';

function Login({ onLoggedIn }) {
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

  const field = { display: 'block', width: '100%', padding: 8, marginBottom: 12 };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 360, margin: '0 auto', textAlign: 'left' }}>
      <h2>Sign in</h2>
      <label>Email
        <input style={field} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label>Password
        <input style={field} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </label>
      <button type="submit" disabled={busy} style={{ padding: '10px 20px' }}>
        {busy ? 'Signing in...' : 'Sign in'}
      </button>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
    </form>
  );
}

export default Login;