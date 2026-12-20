import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';
import { useTranslation } from 'react-i18next';

const STATUSES = [
  ['PRESENT', 'present'],
  ['ABSENT', 'absent'],
  ['LATE', 'late'],
  ['LEAVE', 'leave'],
];

function todayLocal() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

function TeacherAttendance() {
  const { t } = useTranslation();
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
      .catch(() => show(t('couldNotLoadBatches'), true));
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
      .catch(() => show(t('couldNotLoadStudents'), true));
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
      show(t('attendanceSubmitted'), false);
    } catch (err) {
      if (err.status === 409) show(t('attendanceAlreadySubmitted'), true);
      else if (err.status === 403) show(t('notAssignedToBatch'), true);
      else if (err.status === 400) show(t('attendanceCheckMarks'), true);
      else show(t('couldNotSubmit'), true);
    } finally {
      setBusy(false);
    }
  }

  const field = { padding: '.5rem', marginRight: '.75rem', marginBottom: '.75rem' };

  return (
    <div style={{ maxWidth: '40rem', margin: '0 auto', textAlign: 'left' }}>
      <h3>{t('markAttendance')}</h3>

      <select style={field} value={batchId} onChange={(e) => setBatchId(e.target.value)}>
        <option value="">{t('selectBatch')}</option>
        {batches.map((b) => (
          <option key={b.id} value={b.id}>{b.name} ({b.category})</option>
        ))}
      </select>

      <input style={field} type="date" value={date} max={todayLocal()} onChange={(e) => setDate(e.target.value)} />

      <select style={field} value={sessionName} onChange={(e) => setSessionName(e.target.value)}>
        <option value="MORNING">{t('morning')}</option>
        <option value="AFTERNOON">{t('afternoon')}</option>
        <option value="EVENING">{t('evening')}</option>
      </select>

      {batchId && students.length === 0 && <p>{t('noStudentsForBatchDate')}</p>}

      {students.length > 0 && (
        <>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>{t('student')}</th>
                <th style={{ textAlign: 'left' }}>{t('status')}</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td style={{ padding: '.375rem' }}>{s.full_name}</td>
                  <td style={{ padding: '.375rem' }}>
                    <select value={marks[s.id]} onChange={(e) => setMarks({ ...marks, [s.id]: e.target.value })}>
                      {STATUSES.map(([value, label]) => (
                        <option key={value} value={value}>{t(label)}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={submit} disabled={busy} style={{ padding: '.625rem 1.25rem', marginTop: '.75rem' }}>
            {busy ? t('submitting') : t('submitAttendance')}
          </button>
        </>
      )}

      {message && <p style={{ color: isError ? 'crimson' : 'green' }}>{message}</p>}
    </div>
  );
}

export default TeacherAttendance;
