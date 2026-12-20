import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';
import { useTranslation } from 'react-i18next';

function AdminRegistrations() {
  const { t } = useTranslation();
  const [status, setStatus] = useState('PENDING_VERIFICATION');
  const [search, setSearch] = useState('');
  const [list, setList] = useState([]);
  const [review, setReview] = useState(null);
  const [choice, setChoice] = useState('');
  const [remarks, setRemarks] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  function load() {
    const query = new URLSearchParams({ status, search });
    apiGet(`/api/admin/registrations?${query}`)
      .then(setList)
      .catch(() => setMessage(t('couldNotLoadRegistrations')));
  }

  useEffect(load, [status, search]);

  async function open(reg) {
    setReview(null);
    setRemarks('');
    setMessage('');
    try {
      const matches = await apiGet(`/api/admin/registrations/${reg.id}/matches`);
      setReview({ reg, matches });
      setChoice(matches.length === 0 ? 'new' : '');
    } catch {
      setMessage(t('couldNotCheckStudents'));
    }
  }

  async function decide(action) {
    if ((action === 'reject' || action === 'request-correction') && !remarks.trim()) {
      setMessage(action === 'reject' ? t('reasonRequiredToReject') : t('correctionReasonRequired'));
      return;
    }
    if (action === 'approve' && !choice) {
      setMessage(t('chooseStudentProfile'));
      return;
    }
    const confirmKey = action === 'approve' ? 'confirmApprove' : action === 'reject' ? 'confirmReject' : 'confirmCorrection';
    if (!window.confirm(t(confirmKey, { name: review.reg.full_name }))) return;

    setBusy(true);
    const body = action === 'approve'
      ? { remarks, studentId: choice === 'new' ? null : Number(choice) }
      : { remarks };
    try {
      await apiPost(`/api/admin/registrations/${review.reg.id}/${action}`, body);
      setMessage(
        action === 'approve' ? t('registrationApproved')
          : action === 'reject' ? t('registrationRejected')
            : t('correctionLinkCreated')
      );
      setReview(null);
      load();
    } catch (err) {
      setMessage(err.status === 409
        ? t('registrationAlreadyDecided')
        : t('couldNotSaveDecision'));
    } finally {
      setBusy(false);
    }
  }

  const canReview = (s) => s === 'PENDING_VERIFICATION' || s === 'CORRECTION_REQUESTED';

  return (
    <div style={{ maxWidth: '45rem', margin: '0 auto', textAlign: 'left' }}>
      <h3>{t('studentRegistrations')}</h3>
      <select value={status} onChange={(e) => { setStatus(e.target.value); setReview(null); }}>
        <option value="PENDING_VERIFICATION">{t('pending')}</option>
        <option value="CORRECTION_REQUESTED">{t('correctionRequested')}</option>
        <option value="APPROVED">{t('approved')}</option>
        <option value="REJECTED">{t('rejected')}</option>
        <option value="">{t('all')}</option>
      </select>{' '}
      <input placeholder={t('searchNameMobileEmail')} aria-label={t('searchNameMobileEmail')} value={search} onChange={(e) => setSearch(e.target.value)} />

      {message && <p><strong>{message}</strong></p>}
      {list.length === 0 && <p>{t('noRegistrations')}</p>}

      <ul>
        {list.map((r) => (
          <li key={r.id} style={{ marginBottom: 8 }}>
            {r.full_name}, {r.mobile}, {r.admission_category}, {t('admitted')} {r.original_admission_date} ({r.status}){' '}
            {canReview(r.status) && <button onClick={() => open(r)}>{t('review')}</button>}
          </li>
        ))}
      </ul>

      {review && (
        <div style={{ border: '1px solid #ccc', padding: '1rem' }}>
          <h4>{review.reg.full_name}</h4>
          <p>{t('email')}: {review.reg.email}. {t('checkOldRecords')}</p>
                    <p>
            {t('files')}:{' '}
            <a href={`/api/admin/registrations/${review.reg.id}/files/photo`} target="_blank" rel="noopener noreferrer">{t('photo')}</a>
            {' | '}
            <a href={`/api/admin/registrations/${review.reg.id}/files/receipt`} target="_blank" rel="noopener noreferrer">{t('receipt')}</a>
            {' '}{t('fileNotFoundNote')}
          </p>
          {review.reg.status === 'CORRECTION_REQUESTED' && (
            <p><em>{t('waitingCorrectionReview')}</em></p>
          )}

          {review.matches.map((s) => (
            <label key={s.id} style={{ display: 'block' }}>
              <input type="radio" name="student" checked={choice === String(s.id)}
                     onChange={() => setChoice(String(s.id))} />{' '}
              {t('linkStudent')} {s.full_name}, {t('idLabel')} {s.student_code || t('none')}, {t('born')} {s.date_of_birth}, {s.mobile}
            </label>
          ))}
          <label style={{ display: 'block' }}>
            <input type="radio" name="student" checked={choice === 'new'} onChange={() => setChoice('new')} />{' '}
            {t('createNewStudentProfile')}
          </label>

          <textarea placeholder={t('registrationRemarks')} aria-label={t('registrationRemarks')} value={remarks}
                    onChange={(e) => setRemarks(e.target.value)} style={{ width: '100%', margin: '.75rem 0' }} />
          <button disabled={busy} onClick={() => decide('approve')}>{t('approve')}</button>{' '}
          <button disabled={busy} onClick={() => decide('request-correction')}>{t('requestCorrection')}</button>{' '}
          <button disabled={busy} onClick={() => decide('reject')}>{t('reject')}</button>
        </div>
      )}
    </div>
  );
}

export default AdminRegistrations;
