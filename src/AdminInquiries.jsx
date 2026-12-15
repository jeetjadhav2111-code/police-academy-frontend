import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';
import { useTranslation } from 'react-i18next';

function AdminInquiries() {
  const { t } = useTranslation();
  const [list, setList] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    apiGet('/api/admin/inquiries').then(setList).catch(() => setMessage(t('couldNotLoadInquiries')));
  }, []);

  const edit = (id, key, value) => setList(list.map((q) => (q.id === id ? { ...q, [key]: value } : q)));

  async function save(q) {
    try {
      await apiPost(`/api/admin/inquiries/${q.id}`, { status: q.status, remarks: q.remarks });
      setMessage(t('inquiryUpdated'));
    } catch {
      setMessage(t('couldNotSaveTryAgain'));
    }
  }

  return (
    <div style={{ maxWidth: '40rem', margin: '2rem auto', textAlign: 'left' }}>
      <h3>{t('admissionInquiries')}</h3>
      {message && <p><strong>{message}</strong></p>}
      {list.length === 0 && <p>{t('noInquiriesYet')}</p>}
      {list.map((q) => (
        <div key={q.id} style={{ marginBottom: 16 }}>
          <div><strong>{q.name}</strong>, {q.mobile}, {q.course}, {q.date}</div>
          {q.message && <div>{q.message}</div>}
          <select value={q.status} onChange={(e) => edit(q.id, 'status', e.target.value)}>
            {['NEW', 'CONTACTED', 'CONVERTED', 'CLOSED'].map((s) => <option key={s} value={s}>{t(`inquiryStatus_${s}`)}</option>)}
          </select>{' '}
          <input placeholder={t('followUpRemarks')} aria-label={t('followUpRemarks')} value={q.remarks ?? ''} onChange={(e) => edit(q.id, 'remarks', e.target.value)} />{' '}
          <button onClick={() => save(q)}>{t('save')}</button>
        </div>
      ))}
    </div>
  );
}

export default AdminInquiries;
