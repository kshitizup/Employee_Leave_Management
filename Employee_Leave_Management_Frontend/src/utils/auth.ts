import { jwtDecode } from 'jwt-decode';

interface DecodedToken {
  exp: number;
  [key: string]: any;
}

export const isTokenExpired = (token: string): boolean => {
  try {
    const decoded: DecodedToken = jwtDecode(token);
    const now = Date.now() / 1000;
    return decoded.exp < now;
  } catch (err) {
    return true; // Treat errors as expired tokens
  }
};

export const logout = () => {
  localStorage.clear();
  // Redirect to login page
  window.location.href = '/login';
};
