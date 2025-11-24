import React, { useState } from 'react';
import '../styles/Login.css';
import { Link, useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await fetch('http://localhost:9000/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const result = await response.json();

        // Save token and user info
        localStorage.setItem('token', result.token);
        localStorage.setItem('role', result.role);
        localStorage.setItem('userId', result.userId);
        localStorage.setItem('email', email);

        // Redirect based on first login
        // if (result.firstLogin) {
        //   navigate('/reset-password');
        //   return;
        // }

        // Redirect based on role
        switch (result.role) {
          case 'ADMIN':
            navigate('/admin-dashboard');
            break;
          case 'MANAGER':
            navigate('/manager-dashboard');
            break;
          case 'EMPLOYEE':
            navigate('/employee-dashboard');
            break;
          default:
            alert('Unknown role');
        }
      } else {
        alert('Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed due to server error');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
        <p>Create an account? <Link to="/Signup">Register</Link></p>
      </div>
    </div>
  );
};

export default Login;
