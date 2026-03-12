// auth-fetch.js
// Returns an axios-compatible shape: { data: { token, user, message } }
// so callers can use:  const { token, user } = response.data
// ─────────────────────────────────────────────────────────────────────────────

const API_BASE = import.meta.env?.VITE_API_URL ?? 'http://localhost:5000/api';

async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
  });

  const text = await res.text();

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Non-JSON response from server: ${text.slice(0, 500)}`);
  }

  if (!res.ok) {
    // Mirror axios error shape so catch blocks can read err.response.data.error
    const err = new Error(data?.error ?? `Server error: ${res.status}`);
    err.response = { status: res.status, data };
    throw err;
  }

  // ✅ Wrap in { data } so callers can destructure response.data.token
  return { data };
}

// ─── Auth helpers ─────────────────────────────────────────────────────────────

export async function loginWithFetch(credentials) {
  const response = await apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });

  // response.data = { token, user, message }
  const { token, user } = response.data;

  if (!token) {
    throw new Error('No token in response: ' + JSON.stringify(response.data));
  }

  localStorage.setItem('token', token);
  // Persist user info for quick access across tabs
  localStorage.setItem('user', JSON.stringify(user));

  return response; // { data: { token, user, message } }
}

export async function registerWithFetch(credentials) {
  const response = await apiFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });

  const { token, user } = response.data;

  if (!token) {
    throw new Error('No token in response: ' + JSON.stringify(response.data));
  }

  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));

  return response;
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export function getStoredToken() {
  return localStorage.getItem('token');
}

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch {
    return null;
  }
}

// ─── Authenticated API helper (pass this around instead of raw fetch) ─────────

export async function authFetch(path, options = {}) {
  const token = getStoredToken();
  return apiFetch(path, {
    ...options,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });
}