import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { apiGet, apiPost } from './api';
import './Announcements.css';

const emptyForm = (isAdmin) => ({
  title: '',
  message: '',
  audience: isAdmin ? 'ALL' : 'BATCH',
  batchId: '',
});

function audienceLabel(announcement, t) {
  if (announcement.batch) return announcement.batch;
  if (announcement.audience === 'GROUND') return t('allGround');
  if (announcement.audience === 'TECHNICAL') return t('allTechnical');
  return t('everyone');
}

function roleLabel(role, t) {
  if (role === 'ADMIN') return t('chatRoleAdmin');
  if (role === 'TEACHER') return t('chatRoleTeacher');
  if (role === 'STUDENT') return t('chatRoleStudent');
  return role;
}

function Announcements({ user }) {
  const { t, i18n } = useTranslation();
  const isAdmin = user.roles.includes('ROLE_ADMIN');
  const isTeacher = user.roles.includes('ROLE_TEACHER');
  const isStudent = user.roles.includes('ROLE_STUDENT');
  const canPublish = isAdmin || isTeacher;
  const [announcements, setAnnouncements] = useState([]);
  const [batches, setBatches] = useState([]);
  const [form, setForm] = useState(() => emptyForm(isAdmin));
  const [replies, setReplies] = useState({});
  const [replyLoadFailures, setReplyLoadFailures] = useState({});
  const [replyDrafts, setReplyDrafts] = useState({});
  const [replyErrors, setReplyErrors] = useState({});
  const [replySending, setReplySending] = useState({});
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [batchError, setBatchError] = useState('');
  const [pageError, setPageError] = useState('');
  const [status, setStatus] = useState('');
  const [reload, setReload] = useState(0);
  const dateLocale = i18n.language === 'mr' ? 'mr-IN' : 'en-IN';

  useEffect(() => {
    let active = true;
    setLoading(true);
    setPageError('');

    apiGet('/api/announcements')
      .then(async (data) => {
        const items = Array.isArray(data) ? data : [];
        if (!active) return;
        setAnnouncements(items);

        if (isStudent) {
          const loadedReplies = await Promise.all(items.map(async (announcement) => {
            try {
              const data = await apiGet('/api/announcements/' + announcement.id + '/replies');
              return { id: announcement.id, items: Array.isArray(data) ? data : [], failed: false };
            } catch {
              return { id: announcement.id, items: [], failed: true };
            }
          }));
          if (!active) return;
          setReplies(Object.fromEntries(loadedReplies.map((entry) => [entry.id, entry.items])));
          setReplyLoadFailures(Object.fromEntries(loadedReplies.map((entry) => [entry.id, entry.failed])));
        }
      })
      .catch(() => {
        if (active) setPageError(t('couldNotLoadAnnouncements'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [isStudent, reload, t]);

  useEffect(() => {
    if (!canPublish) return undefined;
    let active = true;
    setBatchError('');
    apiGet(isAdmin ? '/api/admin/batches' : '/api/teacher/batches')
      .then((data) => {
        if (active) setBatches(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (active) setBatchError(t('couldNotLoadBatches'));
      });
    return () => { active = false; };
  }, [canPublish, isAdmin, t]);

  function updateForm(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function publish(event) {
    event.preventDefault();
    setPublishing(true);
    setStatus('');
    try {
      await apiPost('/api/announcements', {
        ...form,
        batchId: form.audience === 'BATCH' ? Number(form.batchId) : null,
      });
      setForm((current) => ({ ...current, title: '', message: '' }));
      setStatus(t('announcementPublished'));
      setReload((current) => current + 1);
    } catch {
      setStatus(t('announcementPublishFailure'));
    } finally {
      setPublishing(false);
    }
  }

  async function postReply(event, announcementId) {
    event.preventDefault();
    const content = (replyDrafts[announcementId] || '').trim();
    if (!content) return;

    setReplySending((current) => ({ ...current, [announcementId]: true }));
    setReplyErrors((current) => ({ ...current, [announcementId]: '' }));
    try {
      const posted = await apiPost('/api/announcements/' + announcementId + '/replies', { content });
      setReplies((current) => ({
        ...current,
        [announcementId]: [...(current[announcementId] || []), posted],
      }));
      setReplyLoadFailures((current) => ({ ...current, [announcementId]: false }));
      setReplyDrafts((current) => ({ ...current, [announcementId]: '' }));
    } catch {
      setReplyErrors((current) => ({ ...current, [announcementId]: t('replyPostFailure') }));
    } finally {
      setReplySending((current) => ({ ...current, [announcementId]: false }));
    }
  }

  return (
    <main className="announcements-page">
      <header className="announcements-page-header">
        <p className="announcements-eyebrow">{t('academyUpdates')}</p>
        <h1>{t('announcements')}</h1>
        <p>{t('announcementsIntro')}</p>
      </header>

      {canPublish && (
        <section className="announcement-compose">
          <h2>{t('publishAnnouncement')}</h2>
          <form className="announcement-form" onSubmit={publish}>
            {isAdmin && (
              <label>
                <span>{t('announcementTarget')}</span>
                <select
                  value={form.audience}
                  onChange={(event) => updateForm('audience', event.target.value)}
                >
                  <option value="ALL">{t('everyone')}</option>
                  <option value="GROUND">{t('allGround')}</option>
                  <option value="TECHNICAL">{t('allTechnical')}</option>
                  <option value="BATCH">{t('oneBatch')}</option>
                </select>
              </label>
            )}
            {form.audience === 'BATCH' && (
              <label>
                <span>{isAdmin ? t('selectBatch') : t('announcementTarget')}</span>
                <select
                  required
                  value={form.batchId}
                  onChange={(event) => updateForm('batchId', event.target.value)}
                >
                  <option value="">{t('selectBatch')}</option>
                  {batches.map((batch) => (
                    <option key={batch.id} value={batch.id}>{batch.name}</option>
                  ))}
                </select>
              </label>
            )}
            <label>
              <span>{t('title')}</span>
              <input
                required
                maxLength={150}
                value={form.title}
                onChange={(event) => updateForm('title', event.target.value)}
              />
            </label>
            <label className="announcement-form-wide">
              <span>{t('message')}</span>
              <textarea
                required
                maxLength={2000}
                value={form.message}
                onChange={(event) => updateForm('message', event.target.value)}
              />
            </label>
            {batchError && <p className="announcement-form-wide announcement-error" role="alert">{batchError}</p>}
            {status && <p className="announcement-form-wide announcement-status" role="status">{status}</p>}
            <button className="announcement-submit" type="submit" disabled={publishing}>
              {publishing ? t('publishingAnnouncement') : t('publishAnnouncement')}
            </button>
          </form>
        </section>
      )}

      <section className="announcements-list-section" aria-labelledby="announcements-list-title">
        <div className="announcements-list-heading">
          <h2 id="announcements-list-title">{t('latestAnnouncements')}</h2>
          <span>{announcements.length}</span>
        </div>
        {loading && <p className="announcement-empty">{t('loadingAnnouncements')}</p>}
        {!loading && pageError && <p className="announcement-error" role="alert">{pageError}</p>}
        {!loading && !pageError && announcements.length === 0 && (
          <p className="announcement-empty">{t('noAnnouncementsYet')}</p>
        )}
        {!loading && !pageError && announcements.length > 0 && (
          <div className="announcements-list">
            {announcements.map((announcement) => (
              <article className="announcement-card" key={announcement.id}>
                <div className="announcement-card-meta">
                  <span>{t('forAudience')} {audienceLabel(announcement, t)}</span>
                  {announcement.date && <time>{announcement.date}</time>}
                </div>
                <h3>{announcement.title}</h3>
                <p className="announcement-message">{announcement.message}</p>

                {isStudent && (
                  <section className="announcement-replies" aria-label={t('replies')}>
                    <h4>{t('replies')}</h4>
                    {replyLoadFailures[announcement.id] && (
                      <p className="announcement-error" role="alert">{t('couldNotLoadReplies')}</p>
                    )}
                    {!replyLoadFailures[announcement.id] && (replies[announcement.id] || []).length === 0 && (
                      <p className="announcement-empty">{t('noRepliesYet')}</p>
                    )}
                    {(replies[announcement.id] || []).map((reply) => (
                      <article className="announcement-reply" key={reply.id}>
                        <div className="announcement-reply-meta">
                          <strong>{reply.userName}</strong>
                          <span>{roleLabel(reply.role, t)}</span>
                          {reply.createdAt && (
                            <time>{new Date(reply.createdAt).toLocaleString(dateLocale)}</time>
                          )}
                        </div>
                        <p>{reply.content}</p>
                      </article>
                    ))}
                    <form className="announcement-reply-form" onSubmit={(event) => postReply(event, announcement.id)}>
                      <label className="visually-hidden" htmlFor={'reply-' + announcement.id}>{t('replyPlaceholder')}</label>
                      <textarea
                        id={'reply-' + announcement.id}
                        required
                        maxLength={500}
                        value={replyDrafts[announcement.id] || ''}
                        placeholder={t('replyPlaceholder')}
                        onChange={(event) => setReplyDrafts((current) => ({
                          ...current,
                          [announcement.id]: event.target.value,
                        }))}
                      />
                      <button type="submit" disabled={replySending[announcement.id]}>
                        {replySending[announcement.id] ? t('sending') : t('sendReply')}
                      </button>
                      {replyErrors[announcement.id] && (
                        <p className="announcement-error" role="alert">{replyErrors[announcement.id]}</p>
                      )}
                    </form>
                  </section>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Announcements;
