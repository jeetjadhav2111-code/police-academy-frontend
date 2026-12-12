function Dashboard({ title, user, onLogout }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>Signed in as {user.email}</p>
      <button onClick={onLogout} style={{ padding: '8px 16px' }}>Sign out</button>
    </div>
  );
}

export default Dashboard;