import { useState } from 'react';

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
  const [form, setForm] = useState(emptyForm);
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
      const response = await fetch('/api/registrations/existing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (response.status === 201) {
        setIsError(false);
        setMessage('Registration submitted. The academy will verify your details.');
        setForm(emptyForm);
      } else if (response.status === 409) {
        setIsError(true);
        setMessage('You have already submitted this registration.');
      } else if (response.status === 400) {
        setIsError(true);
        setMessage('Please check your details. Mobile numbers must be 10 digits.');
      } else {
        throw new Error('Server error');
      }
    } catch {
      setIsError(true);
      setMessage('Could not submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const field = { display: 'block', width: '100%', padding: 8, marginBottom: 12 };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 520, margin: '0 auto', textAlign: 'left' }}>
      <h2>Already a Student? Register Here</h2>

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

      <button type="submit" disabled={submitting} style={{ padding: '10px 20px' }}>
        {submitting ? 'Submitting...' : 'Submit registration'}
      </button>

      {message && (
        <p style={{ color: isError ? 'crimson' : 'green' }}>{message}</p>
      )}
    </form>
  );
}

export default RegistrationForm;