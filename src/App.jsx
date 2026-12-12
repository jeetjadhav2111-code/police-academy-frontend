import { useEffect, useState } from 'react';
import RegistrationForm from './RegistrationForm';
function App() {
  const [message, setMessage] = useState('Connecting to backend...');

  useEffect(() => {
    fetch('/api/health')
      .then((response) => {
        if (!response.ok) throw new Error('Request failed');
        return response.text();
      })
      .then(setMessage)
      .catch(() => setMessage('Cannot connect to backend'));
  }, []);

  return (
    <div>
      <h1>Welcome to Police Academy</h1>
      <p>Train Hard. Serve with Pride.</p>
      <p>{message}</p>
      <RegistrationForm />
    </div>
  );
}

export default App;