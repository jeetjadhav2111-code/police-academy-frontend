import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';
import { useTranslation } from 'react-i18next';

const EMPTY = { title: '', message: '', audience: 'BATCH', batchId: '' };

function Announcements({ user }) {
  const { t } = useTranslation();
  const isAdmin = user.roles.includes('ROLE_ADMIN');
  const canPost = isAdmin || user.roles.includes('ROLE_TEACHER');
  const [list, setList] = useState([]);
  const [batches, setBatches] = useState([]);
  const [form, setForm] = useState({ ...EMPTY, audience: isAdmin ? 'ALL' : 'BATCH' });
  const [status, setStatus] = useState('');

  const load = () => apiGet('/api/announcements').then(setList)
    .catch(() => setStatus(t('couldNotLoadAnnouncements')));

  useEffect(() => {
    load();
    if (canPost) {
      apiGet(isAdmin ? '/api/admin/batches' : '/api/teacher/batches')
        .then(setBatches)
        .catch(() => setStatus(t('couldNotLoadBatches')));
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
      setStatus(t('announcementPublished'));
      load();
    } catch {
      setStatus(t('announcementPublishFailure'));
    }
  }

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div style={{ maxWidth: '40rem', margin: '2rem auto', textAlign: 'left' }}>
      <h3>{t('announcements')}</h3>
      {canPost && (
        <form onSubmit={publish}>
          {isAdmin && (
            <select value={form.audience} onChange={change('audience')}>
              <option value="ALL">{t('everyone')}</option>
              <option value="GROUND">{t('allGround')}</option>
              <option value="TECHNICAL">{t('allTechnical')}</option>
              <option value="BATCH">{t('oneBatch')}</option>
            </select>
          )}{' '}
          {form.audience === 'BATCH' && (
            <select required value={form.batchId} onChange={change('batchId')}>
              <option value="">{t('selectBatch')}</option>
              {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          )}
          <input required maxLength={150} placeholder={t('title')} aria-label={t('title')} value={form.title}
                 onChange={change('title')} style={{ display: 'block', width: '100%', margin: '.5rem 0' }} />
          <textarea required maxLength={2000} placeholder={t('message')} aria-label={t('message')} value={form.message}
                    onChange={change('message')} style={{ width: '100%' }} />
          <button type="submit">{t('publishAnnouncement')}</button>
        </form>
      )}
      {status && <p><strong>{status}</strong></p>}
      {list.length === 0 && <p>{t('noAnnouncementsYet')}</p>}
      {list.map((a) => (
        <article key={a.id}>
          <h4>{a.title}</h4>
          <p style={{ whiteSpace: 'pre-wrap' }}>{a.message}</p>
          <small>{a.date}, {t('forAudience')} {a.batch || a.audience.toLowerCase()}</small>
        </article>
      ))}
    </div>
  );
}

export default Announcements;
