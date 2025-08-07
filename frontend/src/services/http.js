import authService from './auth.service';

const noAuthUrls = [
  { url: 'auth/login', method: 'POST' },
  { url: 'auth/register', method: 'POST' },
  { url: 'auth/forgot-password', method: 'POST' },
  { url: 'blog', method: 'GET' },
];

export async function apiFetch(input, init) {
  let url;

  if (typeof input === 'string') {
    url = input;
  } else if (typeof input === 'object' && input !== null && 'url' in input) {
    url = input.url;
  } else {
    throw new TypeError('apiFetch: input must be a string or Request object');
  }

  if (
    typeof url === 'string' &&
    Object.prototype.hasOwnProperty.call(url, '__proto__')
  ) {
    throw new Error('Unsafe URL detected');
  }

  if (!url.startsWith('/api')) {
    url = `/api/v1/${url}`;
  }

  if (
    typeof url === 'string' &&
    !url.startsWith('/') &&
    !url.startsWith('http://') &&
    !url.startsWith('https://')
  ) {
    throw new Error('apiFetch: Only http(s) or relative URLs are allowed');
  }

  if (
    typeof window !== 'undefined' &&
    window.location.hostname === 'localhost' &&
    url.startsWith('/api/v1')
  ) {
    url = `http://localhost:5000${url}`;
  }

  const isNoAuthUrl = noAuthUrls.some((noAuthUrl) => {
    // For string URLs, check if the input matches the noAuthUrl
    if (typeof input === 'string') {
      return (
        input.startsWith(noAuthUrl.url) && init?.method === noAuthUrl.method
      );
    }
    // For Request objects, check the URL and method
    return url === noAuthUrl.url && init?.method === noAuthUrl.method;
  });

  // Skip token refresh for auth-related endpoints to avoid circular dependencies
  if (!isNoAuthUrl && input !== 'auth/refresh-token') {
    const token = await authService.getAuthToken();
    if (token) {
      init.headers = {
        ...init.headers,
        Authorization: `Bearer ${token}`,
      };
    }
  } else if (!isNoAuthUrl) {
    // For refresh-token endpoint, use the current token without checking expiration
    const token = authService.getUserToken();
    if (token) {
      init.headers = {
        ...init.headers,
        Authorization: `Bearer ${token}`,
      };
    }
  }

  return fetch(url, init);
}
