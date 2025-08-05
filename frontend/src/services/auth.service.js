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

async function register(email, password) {
  const response = await apiFetch('auth/register', {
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

function getUser() {
  return JSON.parse(localStorage.getItem('user'));
}

function getUserToken() {
  return getUser()?.token;
}

const authService = { auth, forgotPassword, register, getUser, getUserToken };

export default authService;
