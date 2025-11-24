import React from 'react';
import '../styles/ManagerDashboard.css';
import { useNavigate } from 'react-router-dom';

const ManagerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const managerId = localStorage.getItem('userId');
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };
  return (
    <div className="manager-dashboard">
      <div className="manager-card">
        <h2>Manager Dashboard</h2>
        <div className="dashboard-section">
          <button onClick={() => navigate(`/manager/${managerId}/pending`)}>View Pending Requests</button>
          <button onClick={() => navigate(`/manager/${managerId}/history`)}>View Handled Requests</button>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
