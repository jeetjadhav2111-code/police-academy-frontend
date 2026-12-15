import { useEffect, useState } from 'react';
import { apiGet } from './api';
import { useTranslation } from 'react-i18next';

function fmt(d) {
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

function rangeFor(period, dateStr) {
  const d = new Date(`${dateStr}T00:00:00`);
  if (period === 'day') return [dateStr, dateStr];
  if (period === 'week') {
    const start = new Date(d);
    start.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // back to Monday
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    return [fmt(start), fmt(end)];
  }
  const start = new Date(d.getFullYear(), d.getMonth(), 1);
  const end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  return [fmt(start), fmt(end)];
}

function AdminReports() {
  const { t } = useTranslation();
  const [batches, setBatches] = useState([]);
  const [batchId, setBatchId] = useState('');
  const [period, setPeriod] = useState('day');
  const [date, setDate] = useState(fmt(new Date()));
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    apiGet('/api/admin/batches')
      .then(setBatches)
      .catch(() => setMessage(t('couldNotLoadBatches')));
  }, []);

  const [from, to] = rangeFor(period, date);

  useEffect(() => {
    setRows([]);
    if (!batchId) return;
    apiGet(`/api/admin/reports/attendance?batchId=${batchId}&from=${from}&to=${to}`)
      .then((data) => {
        setRows(data);
        setMessage(data.length === 0 ? t('noAttendanceInPeriod') : '');
      })
      .catch(() => setMessage(t('couldNotLoadReport')));
  }, [batchId, from, to]);

  return (
    <div style={{ maxWidth: '45rem', margin: '2rem auto', textAlign: 'left' }}>
      <h3>{t('attendanceReport')}</h3>

      <select value={batchId} onChange={(e) => setBatchId(e.target.value)}>
        <option value="">{t('selectBatch')}</option>
        {batches.map((b) => (
          <option key={b.id} value={b.id}>{b.name} ({b.category})</option>
        ))}
      </select>{' '}

      <select value={period} onChange={(e) => setPeriod(e.target.value)}>
        <option value="day">{t('daily')}</option>
        <option value="week">{t('weeklyMondaySunday')}</option>
        <option value="month">{t('monthly')}</option>
      </select>{' '}

      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

      {batchId && <p>{t('showingRange', { from, to })}</p>}
      {message && <p><strong>{message}</strong></p>}

      {rows.length > 0 && (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>{t('student')}</th>
              <th>{t('present')}</th>
              <th>{t('late')}</th>
              <th>{t('absent')}</th>
              <th>{t('leave')}</th>
              <th>{t('attendancePercent')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.student_id}>
                <td style={{ padding: '.375rem' }}>{r.full_name}</td>
                <td style={{ textAlign: 'center' }}>{r.present}</td>
                <td style={{ textAlign: 'center' }}>{r.late}</td>
                <td style={{ textAlign: 'center' }}>{r.absent}</td>
                <td style={{ textAlign: 'center' }}>{r.leaves}</td>
                <td style={{ textAlign: 'center' }}>{r.percentage === null ? '-' : `${r.percentage}%`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p style={{ fontSize: 13 }}>
        {t('attendanceReportNote')}
      </p>
    </div>
  );
}

export default AdminReports;
