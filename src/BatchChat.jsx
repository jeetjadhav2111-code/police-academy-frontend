import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';

function BatchChat() {
  const [batches, setBatches] = useState([]);
  const [batchId, setBatchId] = useState('');
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    apiGet('/api/chat/batches').then(setBatches).catch(() => setError('Could not load your groups.'));
  }, []);

  function load(id) {
    return apiGet(`/api/chat/batches/${id}/messages`)
      .then((list) => { setMessages(list); setError(''); })
      .catch(() => setError('Could not load messages.'));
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
      setError('Message not sent. Please try again.');
    }
  }

  return (
    <div style={{ maxWidth: 640, margin: '32px auto', textAlign: 'left' }}>
      <h3>Batch chat</h3>
      <select value={batchId} onChange={(e) => setBatchId(e.target.value)}>
        <option value="">Select batch group</option>
        {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      {batchId && (
        <>
          <div style={{ maxHeight: 280, overflowY: 'auto', border: '1px solid #ccc', padding: 12, margin: '12px 0' }}>
            {messages.length === 0 && <p>No messages yet.</p>}
            {messages.map((m) => (
              <p key={m.id} style={{ margin: '0 0 8px' }}>
                <strong>{m.sender}</strong> <small>{m.time}</small><br />{m.message}
              </p>
            ))}
          </div>
          <form onSubmit={send}>
            <input value={text} maxLength={1000} placeholder="Type a message"
                   onChange={(e) => setText(e.target.value)} style={{ width: '75%', padding: 8 }} />{' '}
            <button type="submit">Send</button>
          </form>
        </>
      )}
    </div>
  );
}

export default BatchChat;