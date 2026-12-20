import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import logo from './assets/logo.png';

const emptyForm = {
  fullName: '',
  dateOfBirth: '',
  mobile: '',
  email: '',
  address: '',
  previousStudentCode: '',
  originalAdmissionDate: '',
  admissionCategory: 'GROUND',
  previousCourse: '',
  previousBatch: '',
  enrollmentStatus: '',
  guardianName: '',
  emergencyContact: '',
  declarationAccepted: false,
};

function RegistrationForm() {
  const { t } = useTranslation();
  const [form, setForm] = useState(emptyForm);
  const [photo, setPhoto] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    try {
      const data = new FormData();
      data.append('data', new Blob([JSON.stringify(form)], { type: 'application/json' }));
      if (photo) data.append('photo', photo);
      if (receipt) data.append('receipt', receipt);
      const response = await fetch('/api/registrations/existing', {
        method: 'POST',
        body: data,
      });
      if (response.status === 201) {
        setIsError(false);
        setMessage(t('registrationSubmitted'));
        setForm(emptyForm);
        setPhoto(null);
        setReceipt(null);
      } else if (response.status === 409) {
        setIsError(true);
        setMessage(t('registrationDuplicate'));
      } else if (response.status === 413) {
        setIsError(true);
        setMessage(t('fileTooLarge'));
      } else if (response.status === 400) {
        setIsError(true);
        setMessage(t('registrationCheckDetails'));
      } else {
        throw new Error('Server error');
      }
    } catch {
      setIsError(true);
      setMessage(t('registrationFailure'));
    } finally {
      setSubmitting(false);
    }
  }

  const field = { display: 'block', width: '100%', padding: '.5rem', marginBottom: '.75rem' };

  return (
    <main className="public-form-page page-content">
    <form onSubmit={handleSubmit}>
      <img className='auth-logo' src={logo} alt={t('academyLogoAlt')} />
      <h2>{t('registerTitle')}</h2>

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
      <label>{t('photoFileLabel')}
        <input style={field} type="file" accept="image/jpeg,image/png"
               onChange={(e) => setPhoto(e.target.files[0] || null)} />
      </label>
      <label>{t('feeReceiptFileLabel')}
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

      <button type="submit" disabled={submitting}>
        {submitting ? t('submitting') : t('submitRegistration')}
      </button>

      {message && (
        <p style={{ color: isError ? 'crimson' : 'green' }}>{message}</p>
      )}
    </form>
    </main>
  );
}

export default RegistrationForm;
