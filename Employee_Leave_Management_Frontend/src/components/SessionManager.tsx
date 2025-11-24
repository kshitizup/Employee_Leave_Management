import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../utils/auth';
import '../styles/SessionManager.css';

const SessionManager: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        logout();
        navigate('/login');
        return;
      }

      try {
        const res = await fetch('http://localhost:9000/api/auth/home', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (res.status === 401) {
          alert('Your session has expired. Please login again.');
          logout();
          navigate('/login');
        } else if (res.ok) {
          const data = await res.json();
          localStorage.setItem('token', data.token); // update with new token
        }
      } catch (error) {
        console.error("Session validation error", error);
        logout();
        navigate('/login');
      }
    }, 10000); // every 10 seconds

    return () => clearInterval(interval);
  }, [navigate]);

  return <div className="session-wrapper">{children}</div>;
};

export default SessionManager;
