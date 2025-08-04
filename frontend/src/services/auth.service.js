import { apiFetch } from './http';

const headers = {
  'Content-Type': 'application/json',
  accept: 'application/json',
};

async function auth(email, password) {
  const response = await apiFetch('auth/login', {
    method: 'POST',
    headers,
    body: JSON.stringify({ email, password }),
  });
  const res = await response.json();

  if (!response.ok) {
    throw new Error(res.message || 'Something went wrong');
  }

  return res;
}

async function forgotPassword(email) {
  const response = await apiFetch('auth/forgot-password', {
    method: 'POST',
    headers,
    body: JSON.stringify({ email }),
  });
  const res = await response.json();

  if (!response.ok) {
    throw new Error(res.message || 'Something went wrong');
  }

  return res;
}

const authService = { auth, forgotPassword };

export default authService;
