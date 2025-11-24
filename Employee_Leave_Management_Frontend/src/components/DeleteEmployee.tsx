import React, { useState } from 'react';
import '../styles/DeleteEmployee.css';

const DeleteEmployee: React.FC = () => {
  const [id, setId] = useState('');

  const handleDelete = async () => {
    const response = await fetch(`http://localhost:9000/admin/employees/${id}`, {
      method: 'DELETE',
    });
    alert(await response.text());
  };

  return (
    <div className="delete-employee-container">
      <div className="delete-employee-card">
        <h2>Delete Employee</h2>
        <div className="form-section">
          <input
            type="text"
            placeholder="Enter Employee ID"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
          <button onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default DeleteEmployee;
