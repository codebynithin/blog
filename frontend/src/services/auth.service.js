import { apiFetch } from './http';

const headers = {
  'Content-Type': 'application/json',
  accept: 'application/json',
};

let tokenRefreshInterval = null;

function setupTokenRefresh(ttl) {
  clearTokenRefresh();

  const refreshInterval = Math.floor(ttl * 0.8);

  tokenRefreshInterval = setInterval(async () => {
    try {
      if (getUser()) {
        await refreshToken();
        console.log('Token refreshed automatically');
      } else {
        clearTokenRefresh();
      }
    } catch (error) {
      console.error('Automatic token refresh failed:', error);
      clearTokenRefresh();
    }
  }, refreshInterval);
}

function clearTokenRefresh() {
  if (tokenRefreshInterval) {
    clearInterval(tokenRefreshInterval);

    tokenRefreshInterval = null;
  }
}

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

  if (res.ttl) {
    setupTokenRefresh(res.ttl);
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

function isTokenExpired() {
  const user = getUser();

  if (!user) return true;

  const { createdAt, ttl } = user;
  const expirationTime = new Date(createdAt).getTime() + ttl;

  return Date.now() > expirationTime;
}

async function refreshToken() {
  try {
    const token = getUserToken();

    if (!token) throw new Error('No token available');

    const response = await apiFetch('auth/refresh-token', {
      method: 'POST',
      headers: {
        ...headers,
        Authorization: `Bearer ${token}`,
      },
    });
    const res = await response.json();

    if (!response.ok) {
      throw new Error(res.message || 'Failed to refresh token');
    }

    const user = getUser();

    user.token = res.token;
    user.updatedAt = new Date().toISOString();

    localStorage.setItem('user', JSON.stringify(user));

    return res.token;
  } catch (error) {
    console.error('Token refresh failed:', error);
    localStorage.removeItem('user');

    throw error;
  }
}

async function getAuthToken() {
  if (isTokenExpired()) {
    try {
      return await refreshToken();
    } catch {
      return null;
    }
  }

  return getUserToken();
}

// Logout function to clear user data and stop token refresh
function logout() {
  clearTokenRefresh();
  localStorage.removeItem('user');
}

const authService = {
  auth,
  forgotPassword,
  register,
  getUser,
  getUserToken,
  refreshToken,
  isTokenExpired,
  getAuthToken,
  logout,
  setupTokenRefresh,
  clearTokenRefresh,
};

export default authService;
