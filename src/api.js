const headers = { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' };

async function request(url, options = {}) {
  const res = await fetch(url, { headers, ...options });
  if (!res.ok) {
    const error = new Error('Request failed');
    error.status = res.status;
    throw error;
  }
  return res.json();
}

export function apiGet(url) {
  return request(url);
}

export function apiPost(url, body) {
  return request(url, { method: 'POST', body: JSON.stringify(body) });
}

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
    if (res.status === 429) throw new Error('Too many attempts. Please wait a few minutes and try again.');
  if (!res.ok) throw new Error('Could not sign in. Please try again.');
  return res.json();
}

export async function logout() {
  await fetch('/api/auth/logout', { method: 'POST', headers });
}