import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';

const EMPTY = { batchId: '', name: '', subject: '', testDate: '', maxMarks: '', passingMarks: '' };
const LABELS = { name: 'Test name', subject: 'Subject', testDate: 'Test date', maxMarks: 'Maximum marks', passingMarks: 'Passing marks' };

function TeacherTests() {
  const [batches, setBatches] = useState([]);
  const [tests, setTests] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [test, setTest] = useState(null);
  const [rows, setRows] = useState([]);
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');

  const loadTests = () => apiGet('/api/teacher/tests').then(setTests)
    .catch(() => setMessage('Could not load tests.'));

  useEffect(() => {
    apiGet('/api/teacher/batches')
      .then((list) => setBatches(list.filter((b) => b.category === 'TECHNICAL')))
      .catch(() => setMessage('Could not load batches.'));
    loadTests();
  }, []);

  async function run(action, success) {
    try {
      await action();
      setMessage(success);
    } catch {
      setMessage('Not saved. Check the values. Published marks also need a reason.');
    }
  }

  function create(e) {
    e.preventDefault();
    run(async () => {
      await apiPost('/api/teacher/tests', form);
      setForm(EMPTY);
      await loadTests();
    }, 'Test created.');
  }

  async function open(t) {
    setTest(t);
    setRows([]);
    setReason('');
    setMessage('');
    try {
      setRows(await apiGet(`/api/teacher/tests/${t.id}/marks`));
    } catch {
      setMessage('Could not load students.');
    }
  }

  function save() {
    const records = rows.filter((r) => r.marks !== null && r.marks !== '')
      .map((r) => ({ studentId: r.student_id, marks: Number(r.marks) }));
    run(() => apiPost(`/api/teacher/tests/${test.id}/marks`, { records, reason }), 'Marks saved.');
  }

  function publish() {
    run(async () => {
      await apiPost(`/api/teacher/tests/${test.id}/publish`, {});
      setTest({ ...test, status: 'PUBLISHED' });
      await loadTests();
    }, 'Results published.');
  }

  return (
    <div style={{ maxWidth: 640, margin: '32px auto', textAlign: 'left' }}>
      <h3>Technical tests</h3>
      <form onSubmit={create}>
        <select required value={form.batchId} onChange={(e) => setForm({ ...form, batchId: e.target.value })}>
          <option value="">Technical batch</option>
          {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
        {Object.keys(LABELS).map((key) => (
          <label key={key} style={{ display: 'block', marginTop: 6 }}>
            {LABELS[key]}{' '}
            <input required value={form[key]}
                   type={key === 'testDate' ? 'date' : key.includes('Marks') ? 'number' : 'text'}
                   step="0.01" min="0"
                   onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
          </label>
        ))}
        <button type="submit">Create test</button>
      </form>

      {message && <p><strong>{message}</strong></p>}
      <ul>
        {tests.map((t) => (
          <li key={t.id}>
            {t.name}, {t.batch}, {t.test_date} ({t.status}) <button onClick={() => open(t)}>Marks</button>
          </li>
        ))}
      </ul>

      {test && (
        <div>
          <h4>{test.name}: out of {test.max_marks}</h4>
          {rows.length === 0 && <p>No students were in this batch on the test date.</p>}
          {rows.map((r, i) => (
            <label key={r.student_id} style={{ display: 'block' }}>
              {r.full_name}{' '}
              <input type="number" step="0.01" min="0" max={test.max_marks} value={r.marks ?? ''}
                     onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, marks: e.target.value } : x)))} />
            </label>
          ))}
          {test.status === 'PUBLISHED' && (
            <input placeholder="Reason for change" value={reason} onChange={(e) => setReason(e.target.value)} />
          )}{' '}
          <button onClick={save}>Save marks</button>{' '}
          {test.status === 'DRAFT' && <button onClick={publish}>Publish results</button>}
        </div>
      )}
    </div>
  );
}

export default TeacherTests;