import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';
import { useTranslation } from 'react-i18next';

function AdminActivation() {
  const { t } = useTranslation();
  const [students, setStudents] = useState([]);
  const [studentId, setStudentId] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    apiGet('/api/admin/students').then(setStudents).catch(() => setMessage(t('couldNotLoadStudents')));
  }, []);

  async function createLink() {
    try {
      await apiPost(`/api/admin/students/${studentId}/activation`, {});
      setMessage(t('activationLinkCreated'));
    } catch (err) {
      setMessage(err.status === 409
        ? t('studentAlreadyActivated')
        : t('couldNotCreateActivationLink'));
    }
  }

  return (
    <div style={{ maxWidth: '45rem', margin: '2rem auto', textAlign: 'left' }}>
      <h3>{t('activateStudentLogin')}</h3>
      <select value={studentId} onChange={(e) => { setStudentId(e.target.value); setMessage(''); }}>
        <option value="">{t('selectStudent')}</option>
        {students.map((s) => <option key={s.id} value={s.id}>{s.full_name} ({s.mobile})</option>)}
      </select>{' '}
      <button onClick={createLink} disabled={!studentId}>{t('createActivationLink')}</button>
      {message && <p><strong>{message}</strong></p>}
    </div>
  );
}

export default AdminActivation;
