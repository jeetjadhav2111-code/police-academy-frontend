import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

function Correction() {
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
        setMessage('This link is invalid, used or expired. Ask the academy for a new one.');
      } else if (res.status === 413) {
        setIsError(true);
        setMessage('A file is too large. Each file must be 3 MB or less.');
      } else if (res.status === 400) {
        setIsError(true);
        setMessage('Please check your details and files. Mobile numbers must be 10 digits.');
      } else {
        throw new Error('Server error');
      }
    } catch {
      setIsError(true);
      setMessage('Could not submit. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (invalid) {
    return (
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h2>Correction link</h2>
        <p>This link is invalid, used or expired. Ask the academy for a new one.</p>
        <p><Link to="/">Go to home</Link></p>
      </div>
    );
  }

  if (done) {
    return (
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h2>Thank you</h2>
        <p>Your corrected registration was sent. The academy will verify your details.</p>
        <p><Link to="/">Go to home</Link></p>
      </div>
    );
  }

  if (!form) return <p>Loading...</p>;

  const field = { display: 'block', width: '100%', padding: 8, marginBottom: 12 };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 520, margin: '0 auto', textAlign: 'left' }}>
      <h2>Correct your registration</h2>

      {note && (
        <div style={{ border: '1px solid #c90', background: '#fff8e1', padding: 12, marginBottom: 16, color: '#000' }}>
          <strong>Message from the academy:</strong>
          <p style={{ margin: '6px 0 0' }}>{note}</p>
        </div>
      )}

      <label>Full name *
        <input style={field} name="fullName" value={form.fullName} onChange={handleChange} required />
      </label>
      <label>Date of birth *
        <input style={field} type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} required />
      </label>
      <label>Mobile number * (10 digits)
        <input style={field} name="mobile" value={form.mobile} onChange={handleChange} pattern="\d{10}" required />
      </label>
      <label>Email *
        <input style={field} type="email" name="email" value={form.email} onChange={handleChange} required />
      </label>
      <label>Address *
        <textarea style={field} name="address" value={form.address} onChange={handleChange} required />
      </label>

      <h3>Previous admission details</h3>
      <label>Existing student ID (if you remember it)
        <input style={field} name="previousStudentCode" value={form.previousStudentCode} onChange={handleChange} />
      </label>
      <label>Original admission date *
        <input style={field} type="date" name="originalAdmissionDate" value={form.originalAdmissionDate} onChange={handleChange} required />
      </label>
      <label>Admission category *
        <select style={field} name="admissionCategory" value={form.admissionCategory} onChange={handleChange}>
          <option value="GROUND">Ground</option>
          <option value="TECHNICAL">Technical</option>
          <option value="BOTH">Both</option>
        </select>
      </label>
      <label>Previous course
        <input style={field} name="previousCourse" value={form.previousCourse} onChange={handleChange} />
      </label>
      <label>Previous batch
        <input style={field} name="previousBatch" value={form.previousBatch} onChange={handleChange} />
      </label>
      <label>Enrollment status
        <input style={field} name="enrollmentStatus" value={form.enrollmentStatus} onChange={handleChange} />
      </label>

      <h3>Documents (optional)</h3>
      <p style={{ fontSize: 14 }}>Leave these empty to keep the files you sent before.</p>
      <label>New photo (JPG or PNG, up to 3 MB)
        <input style={field} type="file" accept="image/jpeg,image/png"
               onChange={(e) => setPhoto(e.target.files[0] || null)} />
      </label>
      <label>New fee receipt (JPG, PNG or PDF, up to 3 MB)
        <input style={field} type="file" accept="image/jpeg,image/png,application/pdf"
               onChange={(e) => setReceipt(e.target.files[0] || null)} />
      </label>

      <h3>Additional information</h3>
      <label>Parent / guardian name
        <input style={field} name="guardianName" value={form.guardianName} onChange={handleChange} />
      </label>
      <label>Emergency contact * (10 digits)
        <input style={field} name="emergencyContact" value={form.emergencyContact} onChange={handleChange} pattern="\d{10}" required />
      </label>

      <label style={{ display: 'block', marginBottom: 12 }}>
        <input type="checkbox" name="declarationAccepted" checked={form.declarationAccepted} onChange={handleChange} required />
        {' '}I declare that the details above are true.
      </label>

      <button type="submit" disabled={busy} style={{ padding: '10px 20px' }}>
        {busy ? 'Submitting...' : 'Send corrected registration'}
      </button>

      {message && <p style={{ color: isError ? 'crimson' : 'green' }}>{message}</p>}
    </form>
  );
}

export default Correction;