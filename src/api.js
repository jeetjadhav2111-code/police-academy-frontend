const baseHeaders = { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' };

// The server puts a secret token in a cookie. We send it back on every change.
function csrfHeaders() {
  const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/);
  return match ? { 'X-XSRF-TOKEN': decodeURIComponent(match[1]) } : {};
}

async function request(url, options = {}) {
  const method = options.method || 'GET';
  const headers = method === 'GET' ? baseHeaders : { ...baseHeaders, ...csrfHeaders() };
  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    const error = new Error('Request failed');
    error.status = res.status;
    throw error;
  }
  if (res.status === 204) return null;
  const responseText = await res.text();
  if (!responseText) return null;
  try {
    return JSON.parse(responseText);
  } catch {
    return responseText;
  }
}

export function apiGet(url) {
  return request(url);
}

export function apiPost(url, body) {
  return request(url, { method: 'POST', body: JSON.stringify(body) });
}

export function apiPatch(url, body) {
  return request(url, { method: 'PATCH', body: JSON.stringify(body) });
}

export function apiPut(url, body) {
  return request(url, { method: 'PUT', body: JSON.stringify(body) });
}

export function apiDelete(url) {
  return request(url, { method: 'DELETE' });
}

export async function getMe() {
  const res = await fetch('/api/auth/me', { headers: baseHeaders });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error('Server error');
  return res.json();
}

export async function login(email, password) {
  const res = await fetch('/api/public/login', {
    method: 'POST',
    headers: baseHeaders,
    body: JSON.stringify({ email, password }),
  });
  if (res.status === 401) throw new Error('Invalid email or password');
  if (res.status === 429) throw new Error('Too many attempts. Please wait a few minutes and try again.');
  if (!res.ok) throw new Error('Could not sign in. Please try again.');
  return res.json();
}

export async function logout() {
  await fetch('/api/auth/logout', {
    method: 'POST',
    headers: { ...baseHeaders, ...csrfHeaders() },
  });
}

export function apiUpload(url, formData, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url);
    xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    Object.entries(csrfHeaders()).forEach(([name, value]) => xhr.setRequestHeader(name, value));

    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable && typeof onProgress === 'function') {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    });

    xhr.addEventListener('load', () => {
      if (xhr.status < 200 || xhr.status >= 300) {
        const error = new Error('Request failed');
        error.status = xhr.status;
        reject(error);
        return;
      }

      if (!xhr.responseText) {
        resolve(null);
        return;
      }

      try {
        resolve(JSON.parse(xhr.responseText));
      } catch {
        resolve(xhr.responseText);
      }
    });
    xhr.addEventListener('error', () => reject(new Error('Network error')));
    xhr.addEventListener('abort', () => reject(new Error('Upload cancelled')));
    xhr.send(formData);
  });
}