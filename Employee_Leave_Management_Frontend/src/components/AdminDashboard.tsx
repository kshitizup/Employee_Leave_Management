import React from 'react';
import '../styles/AdminDashboard.css';
import { useNavigate } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };
  return (
    <div className="admin-dashboard">
      <div className="dashboard-card">
        <h2>Admin Dashboard</h2>
        <div className="dashboard-section">
          <button onClick={() => navigate('/admin/manage-offices')}>Manage Offices</button>
          <button onClick={() => navigate('/admin/manage-leave-policies')}>Manage Leave Policies</button>
          <button onClick={() => navigate('/admin/manage-employees')}>Manage Employees</button>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
