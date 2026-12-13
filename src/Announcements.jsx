import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';

const EMPTY = { title: '', message: '', audience: 'BATCH', batchId: '' };

function Announcements({ user }) {
  const isAdmin = user.roles.includes('ROLE_ADMIN');
  const canPost = isAdmin || user.roles.includes('ROLE_TEACHER');
  const [list, setList] = useState([]);
  const [batches, setBatches] = useState([]);
  const [form, setForm] = useState({ ...EMPTY, audience: isAdmin ? 'ALL' : 'BATCH' });
  const [status, setStatus] = useState('');

  const load = () => apiGet('/api/announcements').then(setList)
    .catch(() => setStatus('Could not load announcements.'));

  useEffect(() => {
    load();
    if (canPost) {
      apiGet(isAdmin ? '/api/admin/batches' : '/api/teacher/batches')
        .then(setBatches)
        .catch(() => setStatus('Could not load batches.'));
    }
  }, []);

  async function publish(e) {
    e.preventDefault();
    try {
      await apiPost('/api/announcements', {
        ...form,
        batchId: form.audience === 'BATCH' ? Number(form.batchId) : null,
      });
      setForm({ ...form, title: '', message: '' });
      setStatus('Announcement published.');
      load();
    } catch {
      setStatus('Could not publish. Check the fields and try again.');
    }
  }

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div style={{ maxWidth: 640, margin: '32px auto', textAlign: 'left' }}>
      <h3>Announcements</h3>
      {canPost && (
        <form onSubmit={publish}>
          {isAdmin && (
            <select value={form.audience} onChange={change('audience')}>
              <option value="ALL">Everyone</option>
              <option value="GROUND">All Ground</option>
              <option value="TECHNICAL">All Technical</option>
              <option value="BATCH">One batch</option>
            </select>
          )}{' '}
          {form.audience === 'BATCH' && (
            <select required value={form.batchId} onChange={change('batchId')}>
              <option value="">Select batch</option>
              {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          )}
          <input required maxLength={150} placeholder="Title" value={form.title}
                 onChange={change('title')} style={{ display: 'block', width: '100%', margin: '8px 0' }} />
          <textarea required maxLength={2000} placeholder="Message" value={form.message}
                    onChange={change('message')} style={{ width: '100%' }} />
          <button type="submit">Publish announcement</button>
        </form>
      )}
      {status && <p><strong>{status}</strong></p>}
      {list.length === 0 && <p>No announcements yet.</p>}
      {list.map((a) => (
        <article key={a.id}>
          <h4>{a.title}</h4>
          <p style={{ whiteSpace: 'pre-wrap' }}>{a.message}</p>
          <small>{a.date}, for {a.batch || a.audience.toLowerCase()}</small>
        </article>
      ))}
    </div>
  );
}

export default Announcements;