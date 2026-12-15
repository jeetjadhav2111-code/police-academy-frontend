import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { apiGet } from './api';
import { useTranslation } from 'react-i18next';

const NAMES = { GROUND: 'groundCourse', TECHNICAL: 'technicalCourse' };

function periodOf(date, view) {
  if (view === 'month') return date.slice(0, 7);
  const d = new Date(`${date}T00:00:00`);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // go back to Monday
  return d.toLocaleDateString('en-CA');
}

function chartData(records, view) {
  const groups = {};
  records.filter((r) => r.status !== 'LEAVE').forEach((r) => {
    const key = periodOf(r.date, view);
    groups[key] ??= { period: key, total: 0, attended: 0 };
    groups[key].total += 1;
    if (r.status !== 'ABSENT') groups[key].attended += 1;
  });
  return Object.values(groups)
    .sort((a, b) => a.period.localeCompare(b.period))
    .map((g) => ({ period: g.period, percentage: Math.round((100 * g.attended) / g.total) }));
}

function StudentAttendance() {
  const { t } = useTranslation();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [view, setView] = useState('week');

  useEffect(() => {
    apiGet('/api/student/me/attendance')
      .then(setData)
      .catch(() => setError(t('attendanceLoadFailure')));
  }, []);

  if (error) return <p style={{ color: 'crimson' }}>{error}</p>;
  if (!data) return <p>{t('loadingAttendance')}</p>;
  if (data.records.length === 0) return <p>{t('noAttendanceYet')}</p>;

  return (
    <div style={{ maxWidth: '40rem', margin: '0 auto', textAlign: 'left' }}>
      <label>
        {t('showGraphBy')}{' '}
        <select value={view} onChange={(e) => setView(e.target.value)}>
          <option value="week">{t('weekStartingMonday')}</option>
          <option value="month">{t('month')}</option>
        </select>
      </label>

      {data.summary.map((s) => (
        <section key={s.category}>
          <h3>{t(NAMES[s.category])}: {s.percentage === null ? t('noPercentageYet') : `${s.percentage}%`}</h3>
          <p>{t('attendedCount', { count: s.attended })}, {t('absentCount', { count: s.absent })}, {t('leaveCount', { count: s.leaves })}</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData(data.records.filter((r) => r.category === s.category), view)}>
              <XAxis dataKey="period" />
              <YAxis domain={[0, 100]} unit="%" />
              <Tooltip />
              <Bar dataKey="percentage" name={t('attendancePercent')} maxBarSize={48} fill="#1f3a5f" />
            </BarChart>
          </ResponsiveContainer>
        </section>
      ))}

      <h3>{t('history')}</h3>
      <table style={{ width: '100%' }}>
        <thead>
          <tr><th>{t('date')}</th><th>{t('session')}</th><th>{t('batch')}</th><th>{t('status')}</th></tr>
        </thead>
        <tbody>
          {data.records.map((r) => (
            <tr key={`${r.date}-${r.batch}-${r.session_name}`}>
              <td>{r.date}</td><td>{r.session_name}</td><td>{r.batch}</td><td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentAttendance;
