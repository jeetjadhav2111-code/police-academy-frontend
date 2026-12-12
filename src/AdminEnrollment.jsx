import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';

function AdminEnrollment() {
  const [students, setStudents] = useState([]);
  const [batches, setBatches] = useState([]);
  const [studentId, setStudentId] = useState('');
  const [batchId, setBatchId] = useState('');
  const [enrollments, setEnrollments] = useState([]);
  const [message, setMessage] = useState('');

  function loadBatches() {
    apiGet('/api/admin/batches').then(setBatches).catch(() => setMessage('Could not load batches.'));
  }

  useEffect(() => {
    apiGet('/api/admin/students').then(setStudents).catch(() => setMessage('Could not load students.'));
    loadBatches();
  }, []);

  function loadEnrollments(id) {
    setEnrollments([]);
    if (!id) return;
    apiGet(`/api/admin/students/${id}/enrollments`)
      .then(setEnrollments)
      .catch(() => setMessage('Could not load enrollments.'));
  }

  async function enroll() {
    try {
      await apiPost('/api/admin/enrollments', { studentId: Number(studentId), batchId: Number(batchId) });
      setMessage('Student enrolled.');
      loadEnrollments(studentId);
      loadBatches();
    } catch (err) {
      setMessage(err.status === 409
        ? 'Not enrolled: the batch is full or inactive, or the student already has a batch in this category.'
        : 'Could not enroll. Please try again.');
    }
  }

  return (
    <div style={{ maxWidth: 720, margin: '32px auto', textAlign: 'left' }}>
      <h3>Enroll a student in a batch</h3>

      <select value={studentId} onChange={(e) => {
        setStudentId(e.target.value);
        setMessage('');
        loadEnrollments(e.target.value);
      }}>
        <option value="">Select student</option>
        {students.map((s) => (
          <option key={s.id} value={s.id}>{s.full_name} ({s.mobile})</option>
        ))}
      </select>{' '}

      <select value={batchId} onChange={(e) => setBatchId(e.target.value)}>
        <option value="">Select batch</option>
        {batches.map((b) => (
          <option key={b.id} value={b.id}>{b.name} ({b.category}, {b.enrolled}/{b.capacity})</option>
        ))}
      </select>{' '}

      <button onClick={enroll} disabled={!studentId || !batchId}>Enroll</button>

      {message && <p><strong>{message}</strong></p>}
      <ul>
        {enrollments.map((e) => (
          <li key={e.id}>{e.batch}, {e.category}, from {e.start_date} ({e.status})</li>
        ))}
      </ul>
    </div>
  );
}

export default AdminEnrollment;