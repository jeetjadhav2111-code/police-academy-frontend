import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { apiGet } from './api';

function StudentResults() {
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState('Loading results...');

  useEffect(() => {
    apiGet('/api/student/me/results')
      .then((list) => {
        setResults(list);
        setMessage(list.length === 0 ? 'No published results yet.' : '');
      })
      .catch(() => setMessage('Could not load results. Refresh to try again.'));
  }, []);

  const chart = results.map((r) => ({
    name: r.name,
    percentage: Math.round((100 * r.marks) / r.max_marks),
  }));

  return (
    <div style={{ maxWidth: 640, margin: '32px auto', textAlign: 'left' }}>
      <h3>Technical test results</h3>
      {message && <p>{message}</p>}
      {results.length > 0 && (
        <>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chart}>
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} unit="%" />
              <Tooltip />
              <Bar dataKey="percentage" name="Score %" fill="#1f3a5f" maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
          <ul>
            {results.map((r) => (
              <li key={r.id}>
                {r.name} ({r.subject}, {r.test_date}): {r.marks} out of {r.max_marks},
                pass mark {r.passing_marks}. <strong>{r.passed ? 'Pass' : 'Fail'}</strong>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default StudentResults;