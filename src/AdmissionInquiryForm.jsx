import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { apiPost } from './api';

export const INQUIRY_SESSION_KEY = 'academy-inquiry-submitted';

const EMPTY_FORM = {
  fullName: '',
  phone: '',
  email: '',
  age: '',
  city: '',
  courseInterest: '',
  message: '',
  website: '',
};

function validate(form) {
  if (!form.fullName.trim()) return 'inquiryNameRequired';
  if (!/^\d{10}$/.test(form.phone.trim())) return 'inquiryPhoneInvalid';
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'inquiryEmailInvalid';
  if (!Number.isInteger(Number(form.age)) || Number(form.age) < 1 || Number(form.age) > 120) return 'inquiryAgeInvalid';
  if (!form.city.trim()) return 'inquiryCityRequired';
  if (!form.courseInterest) return 'inquiryCourseRequired';
  if (form.message.length > 500) return 'inquiryMessageTooLong';
  if (form.website.trim()) return 'inquiryFailure';
  return '';
}

function AdmissionInquiryForm({ onSuccess }) {
  const { t } = useTranslation();
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const change = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setStatus(null);
  };

  async function submit(event) {
    event.preventDefault();
    const validationKey = validate(form);
    if (validationKey) {
      setStatus({ type: 'error', key: validationKey });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      await apiPost('/api/inquiries', {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || null,
        age: Number(form.age),
        city: form.city.trim(),
        courseInterest: form.courseInterest,
        message: form.message.trim(),
        website: form.website.trim(),
      });
      try {
        sessionStorage.setItem(INQUIRY_SESSION_KEY, 'submitted');
      } catch {
        // The successful API response still counts if session storage is unavailable.
      }
      setForm(EMPTY_FORM);
      setStatus({ type: 'success', key: 'inquirySuccess' });
      onSuccess?.();
    } catch {
      setStatus({ type: 'error', key: 'inquiryFailure' });
    } finally {
      setSubmitting(false);
    }
  }

  return <form className="admission-inquiry-form" onSubmit={submit} noValidate>
    <label>{t('fullName')}
      <input type="text" autoComplete="name" value={form.fullName} onChange={change('fullName')} aria-required="true" />
    </label>
    <label>{t('mobileNumber')}
      <input type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={form.phone} onChange={change('phone')} aria-required="true" />
    </label>
    <label>{t('emailOptional')}
      <input type="email" autoComplete="email" value={form.email} onChange={change('email')} />
    </label>
    <label>{t('age')}
      <input type="number" inputMode="numeric" min="1" max="120" step="1" value={form.age} onChange={change('age')} aria-required="true" />
    </label>
    <label>{t('city')}
      <input type="text" autoComplete="address-level2" value={form.city} onChange={change('city')} aria-required="true" />
    </label>
    <label>{t('courseInterest')}
      <select value={form.courseInterest} onChange={change('courseInterest')} aria-required="true">
        <option value="">{t('selectCourseInterest')}</option>
        <option value="GROUND">{t('groundCourse')}</option>
        <option value="TECHNICAL">{t('technicalCourse')}</option>
        <option value="BOTH">{t('bothCourses')}</option>
      </select>
    </label>
    <label>{t('message')}
      <textarea maxLength={500} value={form.message} onChange={change('message')} />
    </label>
    <div className="inquiry-honeypot" aria-hidden="true">
      <input type="text" name="website" tabIndex="-1" autoComplete="off" value={form.website} onChange={change('website')} />
    </div>
    <button className="btn" type="submit" disabled={submitting}>{submitting ? t('sendingInquiry') : t('sendInquiry')}</button>
    {status && <p className={'inquiry-form-status ' + status.type} role={status.type === 'error' ? 'alert' : 'status'}>{t(status.key)}</p>}
  </form>;
}

export default AdmissionInquiryForm;