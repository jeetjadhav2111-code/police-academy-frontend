import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Correction() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const [form, setForm] = useState(null);
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [invalid, setInvalid] = useState(false);

  useEffect(() => {
    if (!token) {
      setInvalid(true);
      return;
    }
    fetch(`/api/public/corrections?token=${encodeURIComponent(token)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        const { note: n, ...rest } = data;
        setNote(n || '');
        setForm({
          ...rest,
          previousStudentCode: rest.previousStudentCode || '',
          previousCourse: rest.previousCourse || '',
          previousBatch: rest.previousBatch || '',
          enrollmentStatus: rest.enrollmentStatus || '',
          guardianName: rest.guardianName || '',
          declarationAccepted: false,
        });
      })
      .catch(() => setInvalid(true));
  }, [token]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const data = new FormData();
      data.append('data', new Blob([JSON.stringify({ ...form, token })], { type: 'application/json' }));
      if (photo) data.append('photo', photo);
      if (receipt) data.append('receipt', receipt);
      const res = await fetch('/api/public/corrections/submit', {
        method: 'POST',
        body: data,
      });
      if (res.ok) {
        setDone(true);
      } else if (res.status === 404 || res.status === 409) {
        setIsError(true);
        setMessage(t('invalidActivationLink'));
      } else if (res.status === 413) {
        setIsError(true);
        setMessage(t('fileTooLarge'));
      } else if (res.status === 400) {
        setIsError(true);
        setMessage(t('registrationCheckDetails'));
      } else {
        throw new Error('Server error');
      }
    } catch {
      setIsError(true);
      setMessage(t('registrationFailure'));
    } finally {
      setBusy(false);
    }
  }

  if (invalid) {
    return (
      <main className="public-form-page page-content">
        <h2>{t('correctionLink')}</h2>
        <p>{t('invalidActivationLink')}</p>
        <p><Link to="/">{t('goToHome')}</Link></p>
      </main>
    );
  }

  if (done) {
    return (
      <main className="public-form-page page-content">
        <h2>{t('thankYou')}</h2>
        <p>{t('correctionSubmitted')}</p>
        <p><Link to="/">{t('goToHome')}</Link></p>
      </main>
    );
  }

  if (!form) return <p className="public-form-page page-content">{t('loading')}</p>;

  const field = { display: 'block', width: '100%', padding: '.5rem', marginBottom: '.75rem' };

  return (
    <main className="public-form-page page-content"><form onSubmit={handleSubmit}>
      <h2>{t('correctRegistration')}</h2>

      {note && (
        <div style={{ border: '1px solid #c90', background: '#fff8e1', padding: '.75rem', marginBottom: '1rem', color: '#000' }}>
          <strong>{t('messageFromAcademy')}</strong>
          <p style={{ margin: '.375rem 0 0' }}>{note}</p>
        </div>
      )}

      <label>{t('fullName')} *
        <input style={field} name="fullName" value={form.fullName} onChange={handleChange} required />
      </label>
      <label>{t('dateOfBirth')} *
        <input style={field} type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} required />
      </label>
      <label>{t('mobileNumber')} * ({t('tenDigits')})
        <input style={field} name="mobile" value={form.mobile} onChange={handleChange} pattern="\d{10}" required />
      </label>
      <label>{t('email')} *
        <input style={field} type="email" name="email" value={form.email} onChange={handleChange} required />
      </label>
      <label>{t('address')} *
        <textarea style={field} name="address" value={form.address} onChange={handleChange} required />
      </label>

      <h3>{t('previousAdmissionDetails')}</h3>
      <label>{t('existingStudentId')}
        <input style={field} name="previousStudentCode" value={form.previousStudentCode} onChange={handleChange} />
      </label>
      <label>{t('originalAdmissionDate')} *
        <input style={field} type="date" name="originalAdmissionDate" value={form.originalAdmissionDate} onChange={handleChange} required />
      </label>
      <label>{t('admissionCategory')} *
        <select style={field} name="admissionCategory" value={form.admissionCategory} onChange={handleChange}>
          <option value="GROUND">{t('groundCourse')}</option>
          <option value="TECHNICAL">{t('technicalCourse')}</option>
          <option value="BOTH">{t('bothCourses')}</option>
        </select>
      </label>
      <label>{t('previousCourse')}
        <input style={field} name="previousCourse" value={form.previousCourse} onChange={handleChange} />
      </label>
      <label>{t('previousBatch')}
        <input style={field} name="previousBatch" value={form.previousBatch} onChange={handleChange} />
      </label>
      <label>{t('enrollmentStatus')}
        <input style={field} name="enrollmentStatus" value={form.enrollmentStatus} onChange={handleChange} />
      </label>

      <h3>{t('documentsOptional')}</h3>
      <p style={{ fontSize: 14 }}>{t('keepPreviousFiles')}</p>
      <label>{t('newPhotoFileLabel')}
        <input style={field} type="file" accept="image/jpeg,image/png"
               onChange={(e) => setPhoto(e.target.files[0] || null)} />
      </label>
      <label>{t('newReceiptFileLabel')}
        <input style={field} type="file" accept="image/jpeg,image/png,application/pdf"
               onChange={(e) => setReceipt(e.target.files[0] || null)} />
      </label>

      <h3>{t('additionalInformation')}</h3>
      <label>{t('guardianName')}
        <input style={field} name="guardianName" value={form.guardianName} onChange={handleChange} />
      </label>
      <label>{t('emergencyContact')} * ({t('tenDigits')})
        <input style={field} name="emergencyContact" value={form.emergencyContact} onChange={handleChange} pattern="\d{10}" required />
      </label>

      <label style={{ display: 'block', marginBottom: 12 }}>
        <input type="checkbox" name="declarationAccepted" checked={form.declarationAccepted} onChange={handleChange} required />
        {' '}{t('declaration')}
      </label>

      <button type="submit" disabled={busy}>
        {busy ? t('submitting') : t('sendCorrectedRegistration')}
      </button>

      {message && <p style={{ color: isError ? 'crimson' : 'green' }}>{message}</p>}
    </form></main>
  );
}

export default Correction;
