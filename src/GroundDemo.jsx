import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';
import { useTranslation } from 'react-i18next';

const DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
const EMPTY = { batchId: '', trainerId: '', date: '', startTime: '', endTime: '', topic: '', instructions: '' };

function GroundDemo({ user }) {
  const { t } = useTranslation();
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
    .catch(() => setMessage(t('couldNotLoadDemos')));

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
      setMessage(err.status === 403 ? t('trainerNotAssigned')
        : err.status === 409 ? t('demoNotAllowed')
        : t('demoCheckDetails'));
    }
  }

  function changeDay(value) {
    run(async () => {
      await apiPost('/api/admin/demo-day', { weekday: value });
      setWeekday(value);
    }, t('demoDayChanged'));
  }

  function schedule(e) {
    e.preventDefault();
    run(async () => {
      await apiPost('/api/admin/demos', form);
      setForm(EMPTY);
    }, t('demoScheduled'));
  }

  async function open(d) {
    setDemo(d);
    setRows([]);
    try {
      const list = await apiGet(`/api/teacher/demos/${d.id}/students`);
      setRows(list.map((s) => ({ ...s, participated: s.participated ?? false })));
    } catch {
      setMessage(t('couldNotLoadStudents'));
    }
  }

  function save() {
    const records = rows.map((r) => ({
      studentId: r.student_id, participated: r.participated, remarks: r.remarks, feedback: r.feedback,
    }));
    run(() => apiPost(`/api/teacher/demos/${demo.id}/participation`, { records }), t('participationSaved'));
  }

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const edit = (i, key, value) => setRows(rows.map((r, j) => (j === i ? { ...r, [key]: value } : r)));

  return (
    <div style={{ maxWidth: '40rem', margin: '2rem auto', textAlign: 'left' }}>
      <h3>{t('groundDemo')}</h3>

      {isAdmin && (
        <>
          <label>{t('weeklyDemoDay')}{' '}
            <select value={weekday} onChange={(e) => changeDay(e.target.value)}>
              {DAYS.map((d) => <option key={d} value={d}>{t(`weekday_${d}`)}</option>)}
            </select>
          </label>
          <form onSubmit={schedule}>
            <select required value={form.batchId} onChange={change('batchId')}>
              <option value="">{t('groundBatch')}</option>
              {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>{' '}
            <select required value={form.trainerId} onChange={change('trainerId')}>
              <option value="">{t('trainer')}</option>
              {teachers.map((t) => <option key={t.id} value={t.id}>{t.email}</option>)}
            </select>
            <div>
              <label>{t('date')} <input required type="date" value={form.date} onChange={change('date')} /></label>{' '}
              <label>{t('from')} <input required type="time" value={form.startTime} onChange={change('startTime')} /></label>{' '}
              <label>{t('to')} <input required type="time" value={form.endTime} onChange={change('endTime')} /></label>
            </div>
            <input required maxLength={150} placeholder={t('topic')} aria-label={t('topic')} value={form.topic} onChange={change('topic')} />{' '}
            <input maxLength={1000} placeholder={t('instructions')} aria-label={t('instructions')} value={form.instructions} onChange={change('instructions')} />{' '}
            <button type="submit">{t('scheduleDemo')}</button>
          </form>
        </>
      )}

      {message && <p><strong>{message}</strong></p>}
      {demos.length === 0 && <p>{t('noDemosScheduled')}</p>}
      <ul>
        {demos.map((d) => (
          <li key={d.id}>
            {d.date}, {d.start} to {d.finish}, {d.batch}: {d.topic} ({d.status})
            {d.instructions && <div>{t('instructions')}: {d.instructions}</div>}
            {d.participated !== null && <div>{d.participated ? t('youParticipated') : t('youDidNotParticipate')}</div>}
            {d.feedback && <div>{t('trainerFeedback')}: {d.feedback}</div>}
            {isTeacher && d.status !== 'CANCELLED' && <button onClick={() => open(d)}>{t('participation')}</button>}
            {isAdmin && d.status === 'SCHEDULED' && (
              <button onClick={() => run(() => apiPost(`/api/admin/demos/${d.id}/cancel`, {}), t('demoCancelled'))}>
                {t('cancel')}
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
              <input placeholder={t('performanceRemarks')} aria-label={t('performanceRemarks')} value={r.remarks ?? ''} onChange={(e) => edit(i, 'remarks', e.target.value)} />{' '}
              <input placeholder={t('feedbackToStudent')} aria-label={t('feedbackToStudent')} value={r.feedback ?? ''} onChange={(e) => edit(i, 'feedback', e.target.value)} />
            </div>
          ))}
          {rows.length > 0 && <button onClick={save}>{t('saveParticipation')}</button>}
        </div>
      )}
    </div>
  );
}

export default GroundDemo;
