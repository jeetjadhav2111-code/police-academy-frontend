import Announcements from './Announcements';
import BatchChat from './BatchChat';
import GroundDemo from './GroundDemo';
function Dashboard({ title, user, onLogout, children }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>
        Signed in as {user.email}{' '}
        <button onClick={onLogout} style={{ padding: '6px 12px' }}>Sign out</button>
      </p>
      {children}
      <GroundDemo user={user} />
      <Announcements user={user} />
      <BatchChat />
    </div>
  );
}

export default Dashboard;