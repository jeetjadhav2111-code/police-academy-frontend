import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';

function AdminRegistrations() {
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
      .catch(() => setMessage('Could not load registrations.'));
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
      setMessage('Could not check for matching students.');
    }
  }

  async function decide(action) {
    if ((action === 'reject' || action === 'request-correction') && !remarks.trim()) {
      setMessage(action === 'reject'
        ? 'Enter a reason before rejecting.'
        : 'Write what the student needs to fix before requesting a correction.');
      return;
    }
    if (action === 'approve' && !choice) {
      setMessage('Choose an existing student or a new profile.');
      return;
    }
    const verb = action === 'request-correction' ? 'ask for a correction from' : action;
    if (!window.confirm(`Are you sure you want to ${verb} ${review.reg.full_name}?`)) return;

    setBusy(true);
    const body = action === 'approve'
      ? { remarks, studentId: choice === 'new' ? null : Number(choice) }
      : { remarks };
    try {
      await apiPost(`/api/admin/registrations/${review.reg.id}/${action}`, body);
      setMessage(
        action === 'approve' ? 'Registration approved.'
          : action === 'reject' ? 'Registration rejected.'
            : 'Correction requested. The link is printed in the IntelliJ console.'
      );
      setReview(null);
      load();
    } catch (err) {
      setMessage(err.status === 409
        ? 'Already decided, or this student ID already exists. Link to the existing student.'
        : 'Could not save the decision. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  const canReview = (s) => s === 'PENDING_VERIFICATION' || s === 'CORRECTION_REQUESTED';

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'left' }}>
      <h3>Student registrations</h3>
      <select value={status} onChange={(e) => { setStatus(e.target.value); setReview(null); }}>
        <option value="PENDING_VERIFICATION">Pending</option>
        <option value="CORRECTION_REQUESTED">Correction requested</option>
        <option value="APPROVED">Approved</option>
        <option value="REJECTED">Rejected</option>
        <option value="">All</option>
      </select>{' '}
      <input placeholder="Name, mobile or email" value={search} onChange={(e) => setSearch(e.target.value)} />

      {message && <p><strong>{message}</strong></p>}
      {list.length === 0 && <p>No registrations found.</p>}

      <ul>
        {list.map((r) => (
          <li key={r.id} style={{ marginBottom: 8 }}>
            {r.full_name}, {r.mobile}, {r.admission_category}, admitted {r.original_admission_date} ({r.status}){' '}
            {canReview(r.status) && <button onClick={() => open(r)}>Review</button>}
          </li>
        ))}
      </ul>

      {review && (
        <div style={{ border: '1px solid #ccc', padding: 16 }}>
          <h4>{review.reg.full_name}</h4>
          <p>Email: {review.reg.email}. Check the old academy records before deciding.</p>
                    <p>
            Files:{' '}
            <a href={`/api/admin/registrations/${review.reg.id}/files/photo`} target="_blank" rel="noreferrer">Photo</a>
            {' | '}
            <a href={`/api/admin/registrations/${review.reg.id}/files/receipt`} target="_blank" rel="noreferrer">Receipt</a>
            {' '}(if a link shows "not found", no file was uploaded)
          </p>
                    <p>
            Files:{' '}
            <a href={`/api/admin/registrations/${review.reg.id}/files/photo`} target="_blank" rel="noreferrer">Photo</a>
            {' | '}
            <a href={`/api/admin/registrations/${review.reg.id}/files/receipt`} target="_blank" rel="noreferrer">Receipt</a>
            {' '}(if a link shows "not found", no file was uploaded)
          </p>
          {review.reg.status === 'CORRECTION_REQUESTED' && (
            <p><em>Waiting for the student to correct this. You can still approve, reject, or send a new request.</em></p>
          )}

          {review.matches.map((s) => (
            <label key={s.id} style={{ display: 'block' }}>
              <input type="radio" name="student" checked={choice === String(s.id)}
                     onChange={() => setChoice(String(s.id))} />{' '}
              Link to {s.full_name}, ID {s.student_code || 'none'}, born {s.date_of_birth}, {s.mobile}
            </label>
          ))}
          <label style={{ display: 'block' }}>
            <input type="radio" name="student" checked={choice === 'new'} onChange={() => setChoice('new')} />{' '}
            Create a new student profile
          </label>

          <textarea placeholder="Remarks (required to reject or request a correction)" value={remarks}
                    onChange={(e) => setRemarks(e.target.value)} style={{ width: '100%', margin: '12px 0' }} />
          <button disabled={busy} onClick={() => decide('approve')}>Approve</button>{' '}
          <button disabled={busy} onClick={() => decide('request-correction')}>Request correction</button>{' '}
          <button disabled={busy} onClick={() => decide('reject')}>Reject</button>
        </div>
      )}
    </div>
  );
}

export default AdminRegistrations;