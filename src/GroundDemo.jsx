import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';

const DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
const EMPTY = { batchId: '', trainerId: '', date: '', startTime: '', endTime: '', topic: '', instructions: '' };

function GroundDemo({ user }) {
  const isAdmin = user.roles.includes('ROLE_ADMIN');
  const isTeacher = user.roles.includes('ROLE_TEACHER');
  const [demos, setDemos] = useState([]);
  const [batches, setBatches] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [weekday, setWeekday] = useState('SUNDAY');
  const [form, setForm] = useState(EMPTY);
  const [demo, setDemo] = useState(null);
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState('');

  const load = () => apiGet('/api/demos').then(setDemos)
    .catch(() => setMessage('Could not load demos.'));

  useEffect(() => {
    load();
    if (!isAdmin) return;
    apiGet('/api/admin/demo-day').then((d) => setWeekday(d.weekday));
    apiGet('/api/admin/batches').then((l) => setBatches(l.filter((b) => b.category === 'GROUND')));
    apiGet('/api/admin/teachers').then(setTeachers);
  }, []);

  async function run(action, success) {
    try {
      await action();
      setMessage(success);
      load();
    } catch (err) {
      setMessage(err.status === 403 ? 'That trainer is not assigned to this batch.'
        : err.status === 409 ? 'Not allowed: a demo already exists, or it is no longer scheduled.'
        : 'Not saved. Check the date, demo day and times.');
    }
  }

  function changeDay(value) {
    run(async () => {
      await apiPost('/api/admin/demo-day', { weekday: value });
      setWeekday(value);
    }, 'Demo day changed.');
  }

  function schedule(e) {
    e.preventDefault();
    run(async () => {
      await apiPost('/api/admin/demos', form);
      setForm(EMPTY);
    }, 'Demo scheduled.');
  }

  async function open(d) {
    setDemo(d);
    setRows([]);
    try {
      const list = await apiGet(`/api/teacher/demos/${d.id}/students`);
      setRows(list.map((s) => ({ ...s, participated: s.participated ?? false })));
    } catch {
      setMessage('Could not load students.');
    }
  }

  function save() {
    const records = rows.map((r) => ({
      studentId: r.student_id, participated: r.participated, remarks: r.remarks, feedback: r.feedback,
    }));
    run(() => apiPost(`/api/teacher/demos/${demo.id}/participation`, { records }), 'Participation saved.');
  }

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const edit = (i, key, value) => setRows(rows.map((r, j) => (j === i ? { ...r, [key]: value } : r)));

  return (
    <div style={{ maxWidth: 640, margin: '32px auto', textAlign: 'left' }}>
      <h3>Ground Demo</h3>

      {isAdmin && (
        <>
          <label>Weekly demo day{' '}
            <select value={weekday} onChange={(e) => changeDay(e.target.value)}>
              {DAYS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </label>
          <form onSubmit={schedule}>
            <select required value={form.batchId} onChange={change('batchId')}>
              <option value="">Ground batch</option>
              {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>{' '}
            <select required value={form.trainerId} onChange={change('trainerId')}>
              <option value="">Trainer</option>
              {teachers.map((t) => <option key={t.id} value={t.id}>{t.email}</option>)}
            </select>
            <div>
              <label>Date <input required type="date" value={form.date} onChange={change('date')} /></label>{' '}
              <label>From <input required type="time" value={form.startTime} onChange={change('startTime')} /></label>{' '}
              <label>To <input required type="time" value={form.endTime} onChange={change('endTime')} /></label>
            </div>
            <input required maxLength={150} placeholder="Topic" value={form.topic} onChange={change('topic')} />{' '}
            <input maxLength={1000} placeholder="Instructions" value={form.instructions} onChange={change('instructions')} />{' '}
            <button type="submit">Schedule demo</button>
          </form>
        </>
      )}

      {message && <p><strong>{message}</strong></p>}
      {demos.length === 0 && <p>No demos scheduled yet.</p>}
      <ul>
        {demos.map((d) => (
          <li key={d.id}>
            {d.date}, {d.start} to {d.finish}, {d.batch}: {d.topic} ({d.status})
            {d.instructions && <div>Instructions: {d.instructions}</div>}
            {d.participated !== null && <div>You {d.participated ? 'took part' : 'did not take part'}.</div>}
            {d.feedback && <div>Trainer feedback: {d.feedback}</div>}
            {isTeacher && d.status !== 'CANCELLED' && <button onClick={() => open(d)}>Participation</button>}
            {isAdmin && d.status === 'SCHEDULED' && (
              <button onClick={() => run(() => apiPost(`/api/admin/demos/${d.id}/cancel`, {}), 'Demo cancelled.')}>
                Cancel
              </button>
            )}
          </li>
        ))}
      </ul>

      {demo && (
        <div>
          <h4>{demo.batch}: {demo.topic}</h4>
          {rows.map((r, i) => (
            <div key={r.student_id} style={{ marginBottom: 8 }}>
              <label>
                <input type="checkbox" checked={r.participated}
                       onChange={(e) => edit(i, 'participated', e.target.checked)} /> {r.full_name}
              </label>{' '}
              <input placeholder="Performance remarks" value={r.remarks ?? ''} onChange={(e) => edit(i, 'remarks', e.target.value)} />{' '}
              <input placeholder="Feedback to student" value={r.feedback ?? ''} onChange={(e) => edit(i, 'feedback', e.target.value)} />
            </div>
          ))}
          {rows.length > 0 && <button onClick={save}>Save participation</button>}
        </div>
      )}
    </div>
  );
}

export default GroundDemo;