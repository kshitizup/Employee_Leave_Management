import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ManageEmployee.css';

const ManageEmployees: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="manage-employees-container">
      <div className="manage-employees-wrapper">
        <h2>Manage Employees</h2>
        <div className="dashboard-section">
          <button onClick={() => navigate('/admin/manage-employees/create')}>Create Employee</button>
          <button onClick={() => navigate('/admin/manage-employees/list')}>List Employees</button>
          <button onClick={() => navigate('/admin/manage-employees/delete')}>Delete Employee</button>
          <button onClick={() => navigate('/admin/manage-employees/assign-office')}>Assign to Office</button>
          <button onClick={() => navigate('/admin/manage-employees/assign-manager')}>Assign Manager</button>
        </div>
      </div>
    </div>
  );
};

export default ManageEmployees;
