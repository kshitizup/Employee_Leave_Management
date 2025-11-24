import React from 'react';
import '../styles/EmployeeDashboard.css';
import { useNavigate } from 'react-router-dom';

const EmployeeDashboard: React.FC = () => {
  const navigate = useNavigate();
  const employeeId = localStorage.getItem('userId');
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };
  return (
    <div className="employee-dashboard">
      <div className="employee-card">
        <h2>Employee Dashboard</h2>
        <div className="dashboard-section">
          <button onClick={() => navigate(`/employee/profile/${employeeId}`)}>
            View Profile
          </button>

          <button onClick={() => navigate(`/employee/assigned/${employeeId}`)}>
            View Assigned Office & Manager
          </button>
          <button onClick={() => navigate(`/leave/apply/${employeeId}`)}>
            Apply for Leave
          </button>

          <button onClick={() => navigate(`/employee/leavehistory/${employeeId}`)}>
            View Leave History & Status
          </button>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
