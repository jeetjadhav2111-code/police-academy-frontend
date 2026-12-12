import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [message, setMessage] = useState('Connecting to backend...');

  useEffect(() => {
    fetch('/api/health')
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then(setMessage)
      .catch(() => setMessage('Cannot connect to backend'));
  }, []);

  return (
    <div>
      <h1>Welcome to Police Academy</h1>
      <p>Train Hard. Serve with Pride.</p>
      <p>{message}</p>
      <p><Link to="/login">Sign in</Link> | <Link to="/register">Already a student? Register here</Link></p>
    </div>
  );
}

export default Home;