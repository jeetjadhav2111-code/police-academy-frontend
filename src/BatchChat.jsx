import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';
import { useTranslation } from 'react-i18next';

function BatchChat() {
  const { t } = useTranslation();
  const [batches, setBatches] = useState([]);
  const [batchId, setBatchId] = useState('');
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    apiGet('/api/chat/batches').then(setBatches).catch(() => setError(t('couldNotLoadGroups')));
  }, []);

  function load(id) {
    return apiGet(`/api/chat/batches/${id}/messages`)
      .then((list) => { setMessages(list); setError(''); })
      .catch(() => setError(t('couldNotLoadMessages')));
  }

  useEffect(() => {
    setMessages([]);
    if (!batchId) return;
    load(batchId);
    const timer = setInterval(() => load(batchId), 5000); // check for new messages
    return () => clearInterval(timer);
  }, [batchId]);

  async function send(e) {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      await apiPost(`/api/chat/batches/${batchId}/messages`, { message: text });
      setText('');
      load(batchId);
    } catch {
      setError(t('messageSendFailure'));
    }
  }

  return (
    <div style={{ maxWidth: '40rem', margin: '2rem auto', textAlign: 'left' }}>
      <h3>{t('batchChat')}</h3>
      <select value={batchId} onChange={(e) => setBatchId(e.target.value)}>
        <option value="">{t('selectBatchGroup')}</option>
        {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      {batchId && (
        <>
          <div style={{ maxHeight: '17.5rem', overflowY: 'auto', border: '1px solid #ccc', padding: '.75rem', margin: '.75rem 0' }}>
            {messages.length === 0 && <p>{t('noMessagesYet')}</p>}
            {messages.map((m) => (
              <p key={m.id} style={{ margin: '0 0 8px' }}>
                <strong>{m.sender}</strong> <small>{m.time}</small><br />{m.message}
              </p>
            ))}
          </div>
          <form onSubmit={send}>
            <input value={text} maxLength={1000} placeholder={t('typeMessage')} aria-label={t('typeMessage')}
                   onChange={(e) => setText(e.target.value)} style={{ width: '75%', padding: '.5rem' }} />{' '}
            <button type="submit">{t('send')}</button>
          </form>
        </>
      )}
    </div>
  );
}

export default BatchChat;
