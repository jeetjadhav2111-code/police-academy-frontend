import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';

function AdminActivation() {
  const [students, setStudents] = useState([]);
  const [studentId, setStudentId] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    apiGet('/api/admin/students').then(setStudents).catch(() => setMessage('Could not load students.'));
  }, []);

  async function createLink() {
    try {
      await apiPost(`/api/admin/students/${studentId}/activation`, {});
      setMessage('Link created. For now, copy it from the IntelliJ console.');
    } catch (err) {
      setMessage(err.status === 409
        ? 'This student is already activated, or the email belongs to another account.'
        : 'Could not create the link. Check that the student has an email.');
    }
  }

  return (
    <div style={{ maxWidth: 720, margin: '32px auto', textAlign: 'left' }}>
      <h3>Activate a student login</h3>
      <select value={studentId} onChange={(e) => { setStudentId(e.target.value); setMessage(''); }}>
        <option value="">Select student</option>
        {students.map((s) => <option key={s.id} value={s.id}>{s.full_name} ({s.mobile})</option>)}
      </select>{' '}
      <button onClick={createLink} disabled={!studentId}>Create activation link</button>
      {message && <p><strong>{message}</strong></p>}
    </div>
  );
}

export default AdminActivation;