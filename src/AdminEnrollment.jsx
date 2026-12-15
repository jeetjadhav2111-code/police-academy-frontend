import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';
import { useTranslation } from 'react-i18next';

function AdminEnrollment() {
  const { t } = useTranslation();
  const [students, setStudents] = useState([]);
  const [batches, setBatches] = useState([]);
  const [studentId, setStudentId] = useState('');
  const [batchId, setBatchId] = useState('');
  const [enrollments, setEnrollments] = useState([]);
  const [transferTo, setTransferTo] = useState({});
  const [message, setMessage] = useState('');

  function loadBatches() {
    apiGet('/api/admin/batches').then(setBatches).catch(() => setMessage(t('couldNotLoadBatches')));
  }

  function loadEnrollments(id) {
    setEnrollments([]);
    if (!id) return;
    apiGet(`/api/admin/students/${id}/enrollments`)
      .then(setEnrollments)
      .catch(() => setMessage(t('couldNotLoadEnrollments')));
  }

  useEffect(() => {
    apiGet('/api/admin/students').then(setStudents).catch(() => setMessage(t('couldNotLoadStudents')));
    loadBatches();
  }, []);

  async function enroll() {
    try {
      await apiPost('/api/admin/enrollments', { studentId: Number(studentId), batchId: Number(batchId) });
      setMessage(t('studentEnrolled'));
      loadEnrollments(studentId);
      loadBatches();
    } catch (err) {
      setMessage(err.status === 409
        ? t('enrollmentUnavailable')
        : t('couldNotEnroll'));
    }
  }

  async function remove(e) {
    if (!window.confirm(t('confirmRemoveStudent', { batch: e.batch }))) return;
    try {
      await apiPost(`/api/admin/enrollments/${e.id}/remove`, {});
      setMessage(t('studentRemovedFromBatch'));
      loadEnrollments(studentId);
      loadBatches();
    } catch {
      setMessage(t('couldNotRemoveEnrollment'));
    }
  }

  async function transfer(e) {
    const target = transferTo[e.id];
    if (!target) {
      setMessage(t('chooseNewBatch'));
      return;
    }
    if (!window.confirm(t('confirmTransferStudent', { batch: e.batch }))) return;
    try {
      await apiPost(`/api/admin/enrollments/${e.id}/transfer`, { newBatchId: Number(target) });
      setMessage(t('studentTransferred'));
      setTransferTo({});
      loadEnrollments(studentId);
      loadBatches();
    } catch (err) {
      setMessage(err.status === 409
        ? t('transferUnavailable')
        : t('couldNotTransfer'));
    }
  }

  return (
    <div style={{ maxWidth: '45rem', margin: '2rem auto', textAlign: 'left' }}>
      <h3>{t('enrollStudent')}</h3>

      <select value={studentId} onChange={(e) => {
        setStudentId(e.target.value);
        setMessage('');
        loadEnrollments(e.target.value);
      }}>
        <option value="">{t('selectStudent')}</option>
        {students.map((s) => (
          <option key={s.id} value={s.id}>{s.full_name} ({s.mobile})</option>
        ))}
      </select>{' '}

      <select value={batchId} onChange={(e) => setBatchId(e.target.value)}>
        <option value="">{t('selectBatch')}</option>
        {batches.map((b) => (
          <option key={b.id} value={b.id}>{b.name} ({b.category}, {b.enrolled}/{b.capacity})</option>
        ))}
      </select>{' '}

      <button onClick={enroll} disabled={!studentId || !batchId}>{t('enroll')}</button>

      {message && <p><strong>{message}</strong></p>}

      {enrollments.length > 0 && <h4>{t('studentBatches')}</h4>}
      <ul>
        {enrollments.map((e) => (
          <li key={e.id} style={{ marginBottom: 10 }}>
            {e.batch}, {e.category}, from {e.start_date} ({e.status})
            {e.status === 'ACTIVE' && (
              <div style={{ marginTop: 4 }}>
                <select value={transferTo[e.id] || ''}
                        onChange={(ev) => setTransferTo({ ...transferTo, [e.id]: ev.target.value })}>
                  <option value="">{t('transferTo')}</option>
                  {batches
                    .filter((b) => b.category === e.category && b.name !== e.batch)
                    .map((b) => (
                      <option key={b.id} value={b.id}>{b.name} ({b.enrolled}/{b.capacity})</option>
                    ))}
                </select>{' '}
                <button onClick={() => transfer(e)}>{t('transfer')}</button>{' '}
                <button onClick={() => remove(e)}>{t('remove')}</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminEnrollment;
