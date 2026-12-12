import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';

function AdminEnrollment() {
  const [students, setStudents] = useState([]);
  const [batches, setBatches] = useState([]);
  const [studentId, setStudentId] = useState('');
  const [batchId, setBatchId] = useState('');
  const [enrollments, setEnrollments] = useState([]);
  const [transferTo, setTransferTo] = useState({});
  const [message, setMessage] = useState('');

  function loadBatches() {
    apiGet('/api/admin/batches').then(setBatches).catch(() => setMessage('Could not load batches.'));
  }

  function loadEnrollments(id) {
    setEnrollments([]);
    if (!id) return;
    apiGet(`/api/admin/students/${id}/enrollments`)
      .then(setEnrollments)
      .catch(() => setMessage('Could not load enrollments.'));
  }

  useEffect(() => {
    apiGet('/api/admin/students').then(setStudents).catch(() => setMessage('Could not load students.'));
    loadBatches();
  }, []);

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

  async function remove(e) {
    if (!window.confirm(`Remove this student from ${e.batch}? Past attendance is kept.`)) return;
    try {
      await apiPost(`/api/admin/enrollments/${e.id}/remove`, {});
      setMessage('Student removed from the batch.');
      loadEnrollments(studentId);
      loadBatches();
    } catch {
      setMessage('Could not remove the enrollment.');
    }
  }

  async function transfer(e) {
    const target = transferTo[e.id];
    if (!target) {
      setMessage('Choose the new batch first.');
      return;
    }
    if (!window.confirm(`Transfer this student out of ${e.batch}? The old enrollment is kept as history.`)) return;
    try {
      await apiPost(`/api/admin/enrollments/${e.id}/transfer`, { newBatchId: Number(target) });
      setMessage('Student transferred.');
      setTransferTo({});
      loadEnrollments(studentId);
      loadBatches();
    } catch (err) {
      setMessage(err.status === 409
        ? 'Not transferred: the new batch is full or inactive.'
        : 'Could not transfer. Choose a different batch in the same category.');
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

      {enrollments.length > 0 && <h4>This student's batches</h4>}
      <ul>
        {enrollments.map((e) => (
          <li key={e.id} style={{ marginBottom: 10 }}>
            {e.batch}, {e.category}, from {e.start_date} ({e.status})
            {e.status === 'ACTIVE' && (
              <div style={{ marginTop: 4 }}>
                <select value={transferTo[e.id] || ''}
                        onChange={(ev) => setTransferTo({ ...transferTo, [e.id]: ev.target.value })}>
                  <option value="">Transfer to...</option>
                  {batches
                    .filter((b) => b.category === e.category && b.name !== e.batch)
                    .map((b) => (
                      <option key={b.id} value={b.id}>{b.name} ({b.enrolled}/{b.capacity})</option>
                    ))}
                </select>{' '}
                <button onClick={() => transfer(e)}>Transfer</button>{' '}
                <button onClick={() => remove(e)}>Remove</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminEnrollment;