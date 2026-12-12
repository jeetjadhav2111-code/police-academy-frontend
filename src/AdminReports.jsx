import { useEffect, useState } from 'react';
import { apiGet } from './api';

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
  const [batches, setBatches] = useState([]);
  const [batchId, setBatchId] = useState('');
  const [period, setPeriod] = useState('day');
  const [date, setDate] = useState(fmt(new Date()));
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    apiGet('/api/admin/batches')
      .then(setBatches)
      .catch(() => setMessage('Could not load batches.'));
  }, []);

  const [from, to] = rangeFor(period, date);

  useEffect(() => {
    setRows([]);
    if (!batchId) return;
    apiGet(`/api/admin/reports/attendance?batchId=${batchId}&from=${from}&to=${to}`)
      .then((data) => {
        setRows(data);
        setMessage(data.length === 0 ? 'No attendance was marked in this period.' : '');
      })
      .catch(() => setMessage('Could not load the report.'));
  }, [batchId, from, to]);

  return (
    <div style={{ maxWidth: 720, margin: '32px auto', textAlign: 'left' }}>
      <h3>Attendance report</h3>

      <select value={batchId} onChange={(e) => setBatchId(e.target.value)}>
        <option value="">Select batch</option>
        {batches.map((b) => (
          <option key={b.id} value={b.id}>{b.name} ({b.category})</option>
        ))}
      </select>{' '}

      <select value={period} onChange={(e) => setPeriod(e.target.value)}>
        <option value="day">Daily</option>
        <option value="week">Weekly (Monday to Sunday)</option>
        <option value="month">Monthly</option>
      </select>{' '}

      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

      {batchId && <p>Showing {from} to {to}</p>}
      {message && <p><strong>{message}</strong></p>}

      {rows.length > 0 && (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>Student</th>
              <th>Present</th>
              <th>Late</th>
              <th>Absent</th>
              <th>Leave</th>
              <th>Attendance %</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.student_id}>
                <td style={{ padding: 6 }}>{r.full_name}</td>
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
        Late counts as present. Leave is not counted in the percentage.
      </p>
    </div>
  );
}

export default AdminReports;