import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { apiDelete, apiGet, apiPatch } from './api';

const PAGE_SIZE = 20;
const STATUSES = ['NEW', 'CONTACTED', 'CLOSED'];

function displayDate(value, language) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString(language === 'mr' ? 'mr-IN' : 'en-IN');
}

function InquiryActions({ inquiry, busy, onStatusChange, onDelete, t }) {
  return <div className="inquiry-actions">
    <button type="button" disabled={busy || inquiry.status === 'CONTACTED'} onClick={() => onStatusChange(inquiry, 'CONTACTED')}>{t('markContacted')}</button>
    <button type="button" disabled={busy || inquiry.status === 'CLOSED'} onClick={() => onStatusChange(inquiry, 'CLOSED')}>{t('markClosed')}</button>
    <button type="button" disabled={busy} onClick={() => onDelete(inquiry)}>{t('delete')}</button>
  </div>;
}

function AdminInquiries() {
  const { t, i18n } = useTranslation();
  const language = i18n.language === 'mr' ? 'mr' : 'en';
  const [inquiries, setInquiries] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [messageKey, setMessageKey] = useState('');
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    let mounted = true;
    const params = new URLSearchParams({ page: String(page), size: String(PAGE_SIZE) });
    if (statusFilter) params.set('status', statusFilter);
    setLoading(true);
    setLoadFailed(false);

    apiGet('/api/inquiries?' + params.toString())
      .then((result) => {
        if (!mounted) return;
        const items = Array.isArray(result) ? result : (result?.content || result?.items || []);
        setInquiries(Array.isArray(items) ? items : []);
        setTotalPages(Array.isArray(result) ? 1 : Math.max(1, Number(result?.totalPages) || 1));
      })
      .catch(() => {
        if (mounted) setLoadFailed(true);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => { mounted = false; };
  }, [page, statusFilter, reload]);

  function changeFilter(event) {
    setStatusFilter(event.target.value);
    setPage(0);
    setMessageKey('');
  }

  async function updateStatus(inquiry, status) {
    setBusyId(inquiry.id);
    setMessageKey('');
    try {
      await apiPatch('/api/inquiries/' + inquiry.id + '/status', { status });
      setMessageKey('inquiryStatusUpdated');
      setReload((current) => current + 1);
    } catch {
      setMessageKey('inquiryStatusError');
    } finally {
      setBusyId(null);
    }
  }

  async function removeInquiry(inquiry) {
    if (!window.confirm(t('confirmDeleteInquiry'))) return;
    setBusyId(inquiry.id);
    setMessageKey('');
    try {
      await apiDelete('/api/inquiries/' + inquiry.id);
      setMessageKey('inquiryDeleted');
      if (inquiries.length === 1 && page > 0) setPage((current) => current - 1);
      else setReload((current) => current + 1);
    } catch {
      setMessageKey('inquiryDeleteError');
    } finally {
      setBusyId(null);
    }
  }

  const statusLabel = (status) => t('inquiryStatus_' + status);
  const actions = (inquiry) => <InquiryActions
    inquiry={inquiry}
    busy={busyId === inquiry.id}
    onStatusChange={updateStatus}
    onDelete={removeInquiry}
    t={t}
  />;

  return <section className="admin-inquiries" id="admin-inquiries">
    <h3>{t('inquiries')}</h3>
    <div className="admin-inquiries-toolbar">
      <label>{t('filterByStatus')}
        <select value={statusFilter} onChange={changeFilter}>
          <option value="">{t('allStatuses')}</option>
          {STATUSES.map((status) => <option key={status} value={status}>{statusLabel(status)}</option>)}
        </select>
      </label>
    </div>
    {messageKey && <p className={messageKey.endsWith('Error') ? 'inquiries-error' : 'inquiries-success'} role={messageKey.endsWith('Error') ? 'alert' : 'status'}>{t(messageKey)}</p>}
    {loadFailed && <p className="inquiries-error" role="alert">{t('inquiriesLoadError')}</p>}
    {loading && <p role="status">{t('loading')}</p>}
    {!loading && !loadFailed && inquiries.length === 0 && <p>{t('noInquiriesYet')}</p>}

    {!loading && !loadFailed && inquiries.length > 0 && <>
      <div className="admin-inquiry-table-wrap">
        <table className="admin-inquiry-table">
          <thead><tr>
            <th>{t('fullName')}</th>
            <th>{t('mobileNumber')}</th>
            <th>{t('email')}</th>
            <th>{t('age')}</th>
            <th>{t('city')}</th>
            <th>{t('courseInterest')}</th>
            <th>{t('message')}</th>
            <th>{t('inquiryCreatedAt')}</th>
            <th>{t('status')}</th>
            <th>{t('actions')}</th>
          </tr></thead>
          <tbody>{inquiries.map((inquiry) => <tr key={inquiry.id}>
            <td>{inquiry.fullName}</td>
            <td>{inquiry.phone ? <a href={'tel:' + inquiry.phone}>{inquiry.phone}</a> : ''}</td>
            <td>{inquiry.email || ''}</td>
            <td>{inquiry.age ?? ''}</td>
            <td>{inquiry.city || ''}</td>
            <td>{inquiry.courseInterest || ''}</td>
            <td className="inquiry-message-cell">{inquiry.message || ''}</td>
            <td>{displayDate(inquiry.createdAt, language)}</td>
            <td>{statusLabel(inquiry.status)}</td>
            <td>{actions(inquiry)}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <div className="admin-inquiry-cards">
        {inquiries.map((inquiry) => <article className="admin-inquiry-card" key={inquiry.id}>
          <h4>{inquiry.fullName}</h4>
          <p><strong>{t('mobileNumber')}:</strong> {inquiry.phone ? <a href={'tel:' + inquiry.phone}>{inquiry.phone}</a> : ''}</p>
          {inquiry.email && <p><strong>{t('email')}:</strong> {inquiry.email}</p>}
          <p><strong>{t('age')}:</strong> {inquiry.age ?? ''}</p>
          <p><strong>{t('city')}:</strong> {inquiry.city || ''}</p>
          <p><strong>{t('courseInterest')}:</strong> {inquiry.courseInterest || ''}</p>
          {inquiry.message && <p><strong>{t('message')}:</strong> {inquiry.message}</p>}
          {inquiry.createdAt && <p><strong>{t('inquiryCreatedAt')}:</strong> {displayDate(inquiry.createdAt, language)}</p>}
          <p><strong>{t('status')}:</strong> {statusLabel(inquiry.status)}</p>
          {actions(inquiry)}
        </article>)}
      </div>
      {totalPages > 1 && <nav className="inquiry-pagination" aria-label={t('inquiryPagination')}>
        <button type="button" disabled={page === 0} onClick={() => setPage((current) => current - 1)}>{t('previousPage')}</button>
        <span>{t('pageSummary', { page: page + 1, totalPages })}</span>
        <button type="button" disabled={page + 1 >= totalPages} onClick={() => setPage((current) => current + 1)}>{t('nextPage')}</button>
      </nav>}
    </>}
  </section>;
}

export default AdminInquiries;