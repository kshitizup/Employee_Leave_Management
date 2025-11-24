import { isTokenExpired, logout } from './auth';

export const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  const token = localStorage.getItem('token');

  if (!token || isTokenExpired(token)) {
    logout();
    throw new Error('Session expired. Please log in again.');
  }

  const headers: HeadersInit = {
    ...(options.headers || {}),
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401 || response.status === 403) {
    // Logout for both Unauthorized and Forbidden
    logout();
    throw new Error('Unauthorized or forbidden. Please log in again.');
  }

  return response;
};
