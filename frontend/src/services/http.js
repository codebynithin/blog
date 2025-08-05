import authService from './auth.service';

const noAuthUrls = [
  { url: 'auth/login', method: 'POST' },
  { url: 'auth/register', method: 'POST' },
  { url: 'auth/forgot-password', method: 'POST' },
  { url: 'blog', method: 'GET' },
];

export function apiFetch(input, init) {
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

  const isNoAuthUrl = noAuthUrls.some(
    (noAuthUrl) => noAuthUrl.url === url && noAuthUrl.method === init.method,
  );

  if (!isNoAuthUrl) {
    init.headers = {
      ...init.headers,
      Authorization: `Bearer ${authService.getUserToken()}`,
    };
  }

  return fetch(url, init);
}
