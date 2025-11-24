import React, { useState, useEffect } from 'react';
import '../styles/AssignManager.css';

interface Employee {
  remoteId: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  manager?: Employee | null;
}
interface Manager {
  remoteId: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}
const AssignManager: React.FC = () => {
  const [employeeId, setEmployeeId] = useState('');
  const [managerId, setManagerId] = useState('');
  const [unassignedEmployees, setUnassignedEmployees] = useState<Employee[]>([]);
  const [managers, setManagers] = useState<Manager[]>([]);

  const fetchUnassignedEmployees = async () => {
    try {
      const response = await fetch('http://localhost:9000/admin/employees');
      const data: Employee[] = await response.json();
      const filtered = data.filter(
        emp => emp.role === 'EMPLOYEE' && (!emp.manager || emp.manager === null)
      );
      setUnassignedEmployees(filtered);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };
  const fetchManagers = async () => {
    try {
      const response = await fetch('http://localhost:9000/admin/employees');
      const data: Manager[] = await response.json();
      const filtered = data.filter(emp => emp.role === 'MANAGER');
      setManagers(filtered);
    } catch (error) {
      console.error('Error fetching managers:', error);
    }
  };
  useEffect(() => {
    fetchUnassignedEmployees();
    fetchManagers();
  }, []);

  const assign = async () => {
    const response = await fetch(
      `http://localhost:9000/admin/assignmanager?employeeId=${employeeId}&managerId=${managerId}`,
      { method: 'PUT' }
    );
    alert(await response.text());
    setEmployeeId('');
    setManagerId('');
    fetchUnassignedEmployees(); // Refresh the list
  };

  return (
    <div className="assign-manager-container">
      <div className="assign-manager-card">
        <h2>Assign Manager</h2>
        <div className="form-section">
          <input
            type="text"
            placeholder="Employee ID"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
          />
          <input
            type="text"
            placeholder="Manager ID"
            value={managerId}
            onChange={(e) => setManagerId(e.target.value)}
          />
          <button onClick={assign}>Assign</button>
        </div>
      </div>

      <div className="managers-section">
        <h3>Managers</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Manager ID</th>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>     
              {managers.map(manager => (
                <tr key={manager.remoteId}>
                  <td>{manager.remoteId}</td>
                  <td>{manager.firstName} {manager.lastName}</td>
                  <td>{manager.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <br></br>
      <div className="unassigned-employees-section">
        <h3>Employees Without Manager</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {unassignedEmployees.map(emp => (
                <tr key={emp.remoteId}>
                  <td>{emp.remoteId}</td>
                  <td>{emp.firstName} {emp.lastName}</td>
                  <td>{emp.email}</td>
                  <td>{emp.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AssignManager;
