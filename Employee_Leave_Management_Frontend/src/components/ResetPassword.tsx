import React, { useState } from 'react';
import '../styles/ResetPassword.css';
import { useNavigate } from 'react-router-dom';

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const email = localStorage.getItem('email') || '';
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleReset = async () => {
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch('http://localhost:9000/users/resetPassword', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword }),
      });

      if (response.ok) {
        alert('Password reset successful. Please log in again.');
        localStorage.removeItem('token');
        navigate('/login');
      } else {
        alert('Password reset failed');
      }
    } catch (error) {
      console.error('Reset password error:', error);
      alert('Server error during password reset');
    }
  };

  return (
    <div className="reset-wrapper">
      <div className="reset-container">
        <h2>Reset Password</h2>
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button onClick={handleReset}>Reset Password</button>
      </div>
    </div>
  );
};

export default ResetPassword;
