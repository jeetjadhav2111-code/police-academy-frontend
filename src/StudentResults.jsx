import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { apiGet } from './api';
import { useTranslation } from 'react-i18next';

function StudentResults() {
  const { t } = useTranslation();
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState('loadingResults');

  useEffect(() => {
    apiGet('/api/student/me/results')
      .then((list) => {
        setResults(list);
        setMessage(list.length === 0 ? 'noPublishedResults' : '');
      })
      .catch(() => setMessage('resultsLoadFailure'));
  }, []);

  const chart = results.map((r) => ({
    name: r.name,
    percentage: Math.round((100 * r.marks) / r.max_marks),
  }));

  return (
    <div style={{ maxWidth: '40rem', margin: '2rem auto', textAlign: 'left' }}>
      <h3>{t('technicalTestResults')}</h3>
      {message && <p>{t(message)}</p>}
      {results.length > 0 && (
        <>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chart}>
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} unit="%" />
              <Tooltip />
              <Bar dataKey="percentage" name={t('scorePercent')} fill="#1f3a5f" maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
          <ul>
            {results.map((r) => (
              <li key={r.id}>
                {r.name} ({r.subject}, {r.test_date}): {r.marks} out of {r.max_marks},
                {t('passingMark')} {r.passing_marks}. <strong>{r.passed ? t('pass') : t('fail')}</strong>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default StudentResults;
