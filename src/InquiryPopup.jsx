import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import AdmissionInquiryForm, { INQUIRY_SESSION_KEY } from './AdmissionInquiryForm';

function InquiryPopup({ user }) {
  const { t } = useTranslation();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (user === undefined) return;
    if (user) {
      setOpen(false);
      return;
    }
    try {
      setOpen(sessionStorage.getItem(INQUIRY_SESSION_KEY) !== 'submitted');
    } catch {
      setOpen(true);
    }
  }, [user, location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  if (!open) return null;

  const closeAfterSuccess = () => {
    window.setTimeout(() => setOpen(false), 1600);
  };

  return <div className="inquiry-popup-backdrop" onClick={(event) => {
    if (event.target === event.currentTarget) setOpen(false);
  }}>
    <section className="inquiry-popup-dialog" role="dialog" aria-modal="true" aria-labelledby="inquiry-popup-title">
      <button className="inquiry-popup-close" type="button" aria-label={t('close')} onClick={() => setOpen(false)}>×</button>
      <h2 id="inquiry-popup-title">{t('admissionInquiry')}</h2>
      <AdmissionInquiryForm onSuccess={closeAfterSuccess} />
    </section>
  </div>;
}

export default InquiryPopup;