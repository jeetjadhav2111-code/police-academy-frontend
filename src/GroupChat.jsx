import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { useTranslation } from 'react-i18next';
import { apiDelete, apiGet } from './api';
import './GroupChat.css';

const PAGE_SIZE = 50;

function responseData(payload) {
  return payload?.data && typeof payload.data === 'object' ? payload.data : payload;
}

function listFrom(payload) {
  if (Array.isArray(payload)) return payload;
  const data = responseData(payload);
  if (Array.isArray(data?.groups)) return data.groups;
  if (Array.isArray(data?.messages)) return data.messages;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.items)) return data.items;
  return [];
}

function messageTime(message) {
  const value = message?.createdAt ?? message?.sentAt ?? message?.time ?? message?.timestamp;
  const time = value ? new Date(value).getTime() : 0;
  return Number.isFinite(time) ? time : 0;
}

function sortMessages(messages) {
  return [...messages].sort((a, b) => messageTime(a) - messageTime(b));
}

function messageId(message) {
  return message?.id ?? message?.messageId;
}

function roleKey(role) {
  const value = Array.isArray(role) ? role[0] : role;
  const normalized = String(value ?? '').toUpperCase().replace(/^ROLE_/, '');
  if (normalized === 'ADMIN') return 'chatRoleAdmin';
  if (normalized === 'TEACHER') return 'chatRoleTeacher';
  if (normalized === 'STUDENT') return 'chatRoleStudent';
  return '';
}

function senderName(message) {
  const sender = message?.sender;
  return message?.senderName ?? message?.userName ?? message?.name
    ?? (typeof sender === 'string' ? sender : sender?.fullName ?? sender?.name)
    ?? message?.user?.fullName ?? message?.user?.name ?? '';
}

function senderRole(message) {
  return message?.senderRole ?? message?.role ?? message?.sender?.role ?? message?.user?.role
    ?? message?.sender?.roles ?? message?.user?.roles;
}

function ownMessage(message, user) {
  const authorId = message?.senderId ?? message?.userId ?? message?.sender?.id ?? message?.user?.id;
  if (authorId != null && user?.id != null) return String(authorId) === String(user.id);

  const authorEmail = message?.senderEmail ?? message?.email ?? message?.sender?.email ?? message?.user?.email;
  if (authorEmail && user?.email) return String(authorEmail).toLowerCase() === String(user.email).toLowerCase();

  const authorName = senderName(message);
  const currentName = user?.fullName ?? user?.name;
  return Boolean(authorName && ((currentName && authorName === currentName)
    || (user?.email && authorName.toLowerCase() === String(user.email).toLowerCase())));
}

function formatTime(message, language) {
  const value = message?.createdAt ?? message?.sentAt ?? message?.time ?? message?.timestamp;
  if (value == null || value === '') return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat(language === 'mr' ? 'mr-IN' : 'en-IN', {
    hour: 'numeric', minute: '2-digit',
  }).format(date);
}

function GroupChat({ user }) {
  const { t, i18n } = useTranslation();
  const [groups, setGroups] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [loadingGroups, setLoadingGroups] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [hasOlder, setHasOlder] = useState(false);
  const [connection, setConnection] = useState('connecting');
  const [mobileGroupsOpen, setMobileGroupsOpen] = useState(false);
  const messagePaneRef = useRef(null);
  const shouldScrollLatestRef = useRef(true);
  const prependAnchorRef = useRef(null);
  const pageStateRef = useRef({ page: 0, direction: 1, hasOlder: false, loading: false });
  const loadOlderRef = useRef(() => {});
  const clientRef = useRef(null);
  const translationRef = useRef(t);
  translationRef.current = t;

  const selected = groups.find((group) => String(group.id ?? group.groupId) === String(selectedId));
  const groupName = selected?.name ?? selected?.groupName ?? selected?.title ?? selected?.batchName ?? t('chatUnnamedGroup');
  const roles = Array.isArray(user?.roles) ? user.roles : [user?.role].filter(Boolean);
  const isAdmin = roles.some((role) => String(role).toUpperCase() === 'ROLE_ADMIN' || String(role).toUpperCase() === 'ADMIN');

  useEffect(() => {
    let active = true;
    apiGet('/api/chat/groups')
      .then((payload) => {
        if (!active) return;
        const nextGroups = listFrom(payload);
        setGroups(nextGroups);
        setSelectedId((current) => current || (nextGroups[0]?.id ?? nextGroups[0]?.groupId ?? ''));
      })
      .catch(() => { if (active) setError(translationRef.current('chatGroupsLoadError')); })
      .finally(() => { if (active) setLoadingGroups(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!selectedId) {
      setMessages([]);
      setConnection('disconnected');
      return undefined;
    }

    let active = true;
    let loadingPage = false;
    const baseUrl = `/api/chat/groups/${encodeURIComponent(selectedId)}/messages`;
    setMessages([]);
    setText('');
    setError('');
    setLoadingMessages(true);
    setHasOlder(false);
    setConnection('connecting');
    shouldScrollLatestRef.current = true;
    pageStateRef.current = { page: 0, direction: 1, hasOlder: false, loading: false };

    const fetchPage = (page) => apiGet(`${baseUrl}?page=${page}&size=${PAGE_SIZE}`);

    async function loadInitial() {
      try {
        const first = responseData(await fetchPage(0));
        if (!active) return;
        const firstList = listFrom(first);
        const isPage = !Array.isArray(first) && Array.isArray(first?.content);
        if (!isPage) {
          setMessages(sortMessages(firstList));
          pageStateRef.current = { page: 0, direction: 1, hasOlder: false, loading: false };
          return;
        }

        const totalPages = Number(first.totalPages ?? 1);
        let latestPayload = first;
        let latestPage = Number(first.number ?? 0);
        let olderDirection = 1;
        if (totalPages > 1) {
          const lastPageNumber = totalPages - 1;
          const last = responseData(await fetchPage(lastPageNumber));
          if (!active) return;
          const firstNewest = Math.max(0, ...firstList.map(messageTime));
          const lastNewest = Math.max(0, ...listFrom(last).map(messageTime));
          if (lastNewest > firstNewest) {
            latestPayload = last;
            latestPage = lastPageNumber;
            olderDirection = -1;
          }
        }

        setMessages(sortMessages(listFrom(latestPayload)));
        const hasMore = totalPages > 1;
        pageStateRef.current = { page: latestPage, direction: olderDirection, hasOlder: hasMore, loading: false };
        setHasOlder(hasMore);
      } catch {
        if (active) setError(translationRef.current('chatMessagesLoadError'));
      } finally {
        if (active) setLoadingMessages(false);
      }
    }

    const loadOlder = async () => {
      const state = pageStateRef.current;
      if (!active || loadingPage || !state.hasOlder) return;
      const nextPage = state.page + state.direction;
      loadingPage = true;
      pageStateRef.current = { ...state, loading: true };
      setLoadingOlder(true);
      const pane = messagePaneRef.current;
      if (pane) prependAnchorRef.current = { height: pane.scrollHeight, top: pane.scrollTop };
      try {
        const payload = responseData(await fetchPage(nextPage));
        if (!active) return;
        const older = listFrom(payload);
        setMessages((current) => {
          const seen = new Set(current.map((item) => messageId(item)).filter((id) => id != null).map(String));
          return sortMessages([...current, ...older.filter((item) => {
            const id = messageId(item);
            return id == null || !seen.has(String(id));
          })]);
        });
        const totalPages = Number(payload?.totalPages);
        const nextHasOlder = Number.isFinite(totalPages)
          ? nextPage >= 0 && nextPage < totalPages
          : (payload?.last === true ? false : older.length >= PAGE_SIZE);
        pageStateRef.current = { page: nextPage, direction: state.direction, hasOlder: nextHasOlder, loading: false };
        setHasOlder(nextHasOlder);
      } catch {
        prependAnchorRef.current = null;
        if (active) setError(translationRef.current('chatMessagesLoadError'));
      } finally {
        loadingPage = false;
        pageStateRef.current = { ...pageStateRef.current, loading: false };
        if (active) setLoadingOlder(false);
      }
    };
    loadOlderRef.current = loadOlder;
    loadInitial();

    const client = new Client({
      webSocketFactory: () => new SockJS('/ws'),
      reconnectDelay: 3000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      onConnect: () => {
        if (!active) return;
        setConnection('connected');
        client.subscribe(`/topic/chat/${encodeURIComponent(selectedId)}`, (frame) => {
          let incoming;
          try { incoming = JSON.parse(frame.body); } catch { incoming = { message: frame.body }; }
          if (incoming && typeof incoming === 'object' && incoming.data && !incoming.message && !incoming.content) incoming = incoming.data;
          const pane = messagePaneRef.current;
          shouldScrollLatestRef.current = !pane || pane.scrollHeight - pane.scrollTop - pane.clientHeight < 120;
          setMessages((current) => {
            const id = messageId(incoming);
            if (id != null && current.some((item) => String(messageId(item)) === String(id))) return current;
            return sortMessages([...current, incoming]);
          });
        });
      },
      onWebSocketClose: () => { if (active) setConnection('reconnecting'); },
      onWebSocketError: () => { if (active) setConnection('reconnecting'); },
      onStompError: () => { if (active) setConnection('reconnecting'); },
    });
    clientRef.current = client;
    client.activate();

    return () => {
      active = false;
      loadOlderRef.current = () => {};
      if (clientRef.current === client) clientRef.current = null;
      client.deactivate();
    };
  }, [selectedId]);

  useLayoutEffect(() => {
    const pane = messagePaneRef.current;
    if (!pane) return;
    if (prependAnchorRef.current) {
      const anchor = prependAnchorRef.current;
      pane.scrollTop = anchor.top + pane.scrollHeight - anchor.height;
      prependAnchorRef.current = null;
    } else if (shouldScrollLatestRef.current) {
      pane.scrollTop = pane.scrollHeight;
      shouldScrollLatestRef.current = false;
    }
  }, [messages]);

  function handleScroll() {
    if (messagePaneRef.current?.scrollTop < 90 && hasOlder && !loadingOlder) loadOlderRef.current();
  }

  function selectGroup(group) {
    setSelectedId(group.id ?? group.groupId);
    setMobileGroupsOpen(false);
  }

  function sendMessage(event) {
    event.preventDefault();
    const message = text.trim();
    if (!message || !selectedId) return;
    const client = clientRef.current;
    if (!client?.connected) {
      setError(t('chatNotConnected'));
      return;
    }
    try {
      shouldScrollLatestRef.current = true;
      client.publish({
        destination: `/app/chat/${encodeURIComponent(selectedId)}`,
        body: JSON.stringify({ message }),
      });
      setText('');
      setError('');
    } catch {
      setError(t('chatSendError'));
    }
  }

  async function deleteMessage(message) {
    const id = messageId(message);
    if (id == null || !window.confirm(t('chatDeleteConfirm'))) return;
    try {
      await apiDelete(`/api/chat/messages/${encodeURIComponent(id)}`);
      setMessages((current) => current.filter((item) => String(messageId(item)) !== String(id)));
    } catch {
      setError(t('chatDeleteError'));
    }
  }

  const connectionLabel = connection === 'connected' ? t('chatConnected')
    : connection === 'reconnecting' ? t('chatReconnecting')
      : connection === 'disconnected' ? t('chatDisconnected') : t('chatConnecting');

  return <main className="group-chat-page">
    <header className="group-chat-page-heading">
      <div><p className="chat-eyebrow">{t('groupChat')}</p><h1>{t('groupChat')}</h1></div>
      <p>{t('groupChatIntro')}</p>
    </header>
    <section className="group-chat-shell" aria-label={t('groupChat')}>
      {mobileGroupsOpen && <button className="chat-drawer-backdrop" type="button" aria-label={t('closeChatGroups')} onClick={() => setMobileGroupsOpen(false)} />}
      <aside className={`chat-groups-panel${mobileGroupsOpen ? ' is-open' : ''}`} aria-label={t('chatGroups')}>
        <div className="chat-groups-heading"><h2>{t('chatGroups')}</h2><button type="button" className="chat-drawer-close" aria-label={t('closeChatGroups')} onClick={() => setMobileGroupsOpen(false)}>×</button></div>
        {loadingGroups && <p className="chat-muted">{t('loading')}</p>}
        {!loadingGroups && groups.length === 0 && <p className="chat-muted">{t('chatNoGroups')}</p>}
        <nav className="chat-groups-list" aria-label={t('chatGroups')}>
          {groups.map((group) => {
            const id = group.id ?? group.groupId;
            const label = group.name ?? group.groupName ?? group.title ?? group.batchName ?? t('chatUnnamedGroup');
            return <button type="button" key={id} className={String(id) === String(selectedId) ? 'chat-group-button is-selected' : 'chat-group-button'} aria-current={String(id) === String(selectedId) ? 'true' : undefined} onClick={() => selectGroup(group)}>
              <span className="chat-group-avatar" aria-hidden="true">{String(label).trim().slice(0, 1).toLocaleUpperCase()}</span>
              <span className="chat-group-label">{label}</span>
              <span className="chat-group-arrow" aria-hidden="true">›</span>
            </button>;
          })}
        </nav>
      </aside>

      <div className="chat-conversation">
        <header className="chat-conversation-heading">
          <button type="button" className="chat-open-groups" aria-label={t('openChatGroups')} onClick={() => setMobileGroupsOpen(true)}>☰</button>
          <div className="chat-conversation-title"><h2>{selected ? groupName : t('chatSelectGroup')}</h2><span className={`chat-connection chat-connection-${connection}`}><i aria-hidden="true" />{connectionLabel}</span></div>
        </header>

        {error && <p className="chat-error" role="alert">{error}</p>}
        {!selected && !loadingGroups && <div className="chat-empty-state"><span aria-hidden="true">◌</span><p>{t('chatSelectGroup')}</p></div>}
        {selected && <>
          <div className="chat-message-pane" ref={messagePaneRef} onScroll={handleScroll} aria-label={t('chatMessages')} aria-live="polite">
            {hasOlder && !loadingOlder && <button type="button" className="chat-load-older" onClick={() => loadOlderRef.current()}>{t('chatLoadOlder')}</button>}
            {loadingOlder && <p className="chat-older-loading">{t('chatLoadingOlder')}</p>}
            {loadingMessages && <p className="chat-muted chat-pane-message">{t('chatLoadingMessages')}</p>}
            {!loadingMessages && messages.length === 0 && <p className="chat-muted chat-pane-message">{t('chatNoMessages')}</p>}
            {!loadingMessages && messages.map((message, index) => {
              const own = ownMessage(message, user);
              const sender = senderName(message) || t('chatUnknownSender');
              const content = message?.message ?? message?.content ?? message?.text ?? message?.body ?? '';
              const role = roleKey(senderRole(message));
              const id = messageId(message);
              return <article key={id ?? `${messageTime(message)}-${index}`} className={`chat-message-row${own ? ' is-own' : ''}`}>
                <div className="chat-message-bubble">
                  <div className="chat-message-meta"><strong>{sender}</strong>{role && <span className="chat-role-badge">{t(role)}</span>}</div>
                  <p>{content}</p>
                  <footer><time dateTime={message?.createdAt ?? message?.sentAt ?? undefined}>{formatTime(message, i18n.language)}</time>
                    {isAdmin && id != null && <button type="button" className="chat-delete-button" onClick={() => deleteMessage(message)} aria-label={t('deleteChatMessage')}>{t('deleteChatMessage')}</button>}
                  </footer>
                </div>
              </article>;
            })}
          </div>
          <form className="chat-composer" onSubmit={sendMessage}>
            <textarea value={text} rows={1} maxLength={2000} placeholder={t('chatMessagePlaceholder')} aria-label={t('chatMessagePlaceholder')} onChange={(event) => setText(event.target.value)} onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); }
            }} />
            <button type="submit" disabled={!text.trim()} aria-label={t('send')}>{t('send')}</button>
          </form>
        </>}
      </div>
    </section>
  </main>;
}

export default GroupChat;
