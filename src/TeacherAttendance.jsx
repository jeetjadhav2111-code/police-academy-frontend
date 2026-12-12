import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';

const STATUSES = [
  ['PRESENT', 'Present'],
  ['ABSENT', 'Absent'],
  ['LATE', 'Late'],
  ['LEAVE', 'Leave'],
];

function todayLocal() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

function TeacherAttendance() {
  const [batches, setBatches] = useState([]);
  const [batchId, setBatchId] = useState('');
  const [date, setDate] = useState(todayLocal());
  const [sessionName, setSessionName] = useState('MORNING');
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [busy, setBusy] = useState(false);

  function show(text, error) {
    setMessage(text);
    setIsError(error);
  }

  useEffect(() => {
    apiGet('/api/teacher/batches')
      .then(setBatches)
      .catch(() => show('Could not load your batches.', true));
  }, []);

  useEffect(() => {
    setStudents([]);
    setMarks({});
    if (!batchId || !date) return;
    apiGet(`/api/teacher/batches/${batchId}/students?date=${date}`)
      .then((list) => {
        setStudents(list);
        const start = {};
        list.forEach((s) => { start[s.id] = 'PRESENT'; });
        setMarks(start);
        setMessage('');
      })
      .catch(() => show('Could not load students for this batch.', true));
  }, [batchId, date]);

  async function submit() {
    setBusy(true);
    setMessage('');
    try {
      await apiPost('/api/teacher/attendance', {
        batchId: Number(batchId),
        date,
        sessionName,
        records: students.map((s) => ({ studentId: s.id, status: marks[s.id] })),
      });
      show('Attendance submitted.', false);
    } catch (err) {
      if (err.status === 409) show('Attendance was already submitted for this batch, date and session.', true);
      else if (err.status === 403) show('You are not assigned to this batch.', true);
      else if (err.status === 400) show('Please check the date and that every student is marked.', true);
      else show('Could not submit. Please try again.', true);
    } finally {
      setBusy(false);
    }
  }

  const field = { padding: 8, marginRight: 12, marginBottom: 12 };

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'left' }}>
      <h3>Mark attendance</h3>

      <select style={field} value={batchId} onChange={(e) => setBatchId(e.target.value)}>
        <option value="">Select batch</option>
        {batches.map((b) => (
          <option key={b.id} value={b.id}>{b.name} ({b.category})</option>
        ))}
      </select>

      <input style={field} type="date" value={date} max={todayLocal()} onChange={(e) => setDate(e.target.value)} />

      <select style={field} value={sessionName} onChange={(e) => setSessionName(e.target.value)}>
        <option value="MORNING">Morning</option>
        <option value="AFTERNOON">Afternoon</option>
        <option value="EVENING">Evening</option>
      </select>

      {batchId && students.length === 0 && <p>No students are enrolled in this batch on this date.</p>}

      {students.length > 0 && (
        <>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>Student</th>
                <th style={{ textAlign: 'left' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td style={{ padding: 6 }}>{s.full_name}</td>
                  <td style={{ padding: 6 }}>
                    <select value={marks[s.id]} onChange={(e) => setMarks({ ...marks, [s.id]: e.target.value })}>
                      {STATUSES.map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={submit} disabled={busy} style={{ padding: '10px 20px', marginTop: 12 }}>
            {busy ? 'Submitting...' : 'Submit attendance'}
          </button>
        </>
      )}

      {message && <p style={{ color: isError ? 'crimson' : 'green' }}>{message}</p>}
    </div>
  );
}

export default TeacherAttendance;