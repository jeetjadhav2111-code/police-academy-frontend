import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';
import { useTranslation } from 'react-i18next';

const EMPTY = { batchId: '', name: '', subject: '', testDate: '', maxMarks: '', passingMarks: '' };
const LABELS = { name: 'testName', subject: 'subject', testDate: 'testDate', maxMarks: 'maximumMarks', passingMarks: 'passingMarks' };

function TeacherTests() {
  const { t } = useTranslation();
  const [batches, setBatches] = useState([]);
  const [tests, setTests] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [test, setTest] = useState(null);
  const [rows, setRows] = useState([]);
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');

  const loadTests = () => apiGet('/api/teacher/tests').then(setTests)
    .catch(() => setMessage(t('couldNotLoadTests')));

  useEffect(() => {
    apiGet('/api/teacher/batches')
      .then((list) => setBatches(list.filter((b) => b.category === 'TECHNICAL')))
      .catch(() => setMessage(t('couldNotLoadBatches')));
    loadTests();
  }, []);

  async function run(action, success) {
    try {
      await action();
      setMessage(success);
    } catch {
      setMessage(t('testValuesCheck'));
    }
  }

  function create(e) {
    e.preventDefault();
    run(async () => {
      await apiPost('/api/teacher/tests', form);
      setForm(EMPTY);
      await loadTests();
    }, t('testCreated'));
  }

  async function open(testItem) {
    setTest(testItem);
    setRows([]);
    setReason('');
    setMessage('');
    try {
      setRows(await apiGet(`/api/teacher/tests/${testItem.id}/marks`));
    } catch {
      setMessage(t('couldNotLoadStudents'));
    }
  }

  function save() {
    const records = rows.filter((r) => r.marks !== null && r.marks !== '')
      .map((r) => ({ studentId: r.student_id, marks: Number(r.marks) }));
    run(() => apiPost(`/api/teacher/tests/${test.id}/marks`, { records, reason }), t('marksSaved'));
  }

  function publish() {
    run(async () => {
      await apiPost(`/api/teacher/tests/${test.id}/publish`, {});
      setTest({ ...test, status: 'PUBLISHED' });
      await loadTests();
    }, t('resultsPublished'));
  }

  return (
    <div style={{ maxWidth: '40rem', margin: '2rem auto', textAlign: 'left' }}>
      <h3>{t('technicalTests')}</h3>
      <form onSubmit={create}>
        <select required value={form.batchId} onChange={(e) => setForm({ ...form, batchId: e.target.value })}>
          <option value="">{t('technicalBatch')}</option>
          {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
        {Object.keys(LABELS).map((key) => (
          <label key={key} style={{ display: 'block', marginTop: 6 }}>
            {t(LABELS[key])}{' '}
            <input required value={form[key]}
                   type={key === 'testDate' ? 'date' : key.includes('Marks') ? 'number' : 'text'}
                   step="0.01" min="0"
                   onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
          </label>
        ))}
        <button type="submit">{t('createTest')}</button>
      </form>

      {message && <p><strong>{message}</strong></p>}
      <ul>
        {tests.map((testItem) => (
          <li key={testItem.id}>
            {testItem.name}, {testItem.batch}, {testItem.test_date} ({testItem.status}) <button onClick={() => open(testItem)}>{t('marks')}</button>
          </li>
        ))}
      </ul>

      {test && (
        <div>
          <h4>{test.name}: {t('outOf')} {test.max_marks}</h4>
          {rows.length === 0 && <p>{t('noStudentsForTestDate')}</p>}
          {rows.map((r, i) => (
            <label key={r.student_id} style={{ display: 'block' }}>
              {r.full_name}{' '}
              <input type="number" step="0.01" min="0" max={test.max_marks} value={r.marks ?? ''}
                     onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, marks: e.target.value } : x)))} />
            </label>
          ))}
          {test.status === 'PUBLISHED' && (
            <input placeholder={t('reasonForChange')} aria-label={t('reasonForChange')} value={reason} onChange={(e) => setReason(e.target.value)} />
          )}{' '}
          <button onClick={save}>{t('saveMarks')}</button>{' '}
          {test.status === 'DRAFT' && <button onClick={publish}>{t('publishResults')}</button>}
        </div>
      )}
    </div>
  );
}

export default TeacherTests;
