const headers = { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' };

export async function getMe() {
  const res = await fetch('/api/auth/me', { headers });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error('Server error');
  return res.json();
}

export async function login(email, password) {
  const res = await fetch('/api/public/login', {
    method: 'POST',
    headers,
    body: JSON.stringify({ email, password }),
  });
  if (res.status === 401) throw new Error('Invalid email or password');
  if (!res.ok) throw new Error('Could not sign in. Please try again.');
  return res.json();
}

export async function logout() {
  await fetch('/api/auth/logout', { method: 'POST', headers });
}