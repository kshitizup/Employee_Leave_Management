import React, { useState, useEffect } from 'react';
import '../styles/AssignOffice.css';

interface Employee {
  remoteId: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  office: any | null;
}
interface Office {
  remoteId: number;
  name: string;
  location: string;
}
const AssignOffice: React.FC = () => {
  const [employeeId, setEmployeeId] = useState('');
  const [officeId, setOfficeId] = useState('');
  const [unassignedEmployees, setUnassignedEmployees] = useState<Employee[]>([]);
  const [offices, setOffices] = useState<Office[]>([]);

  const fetchUnassignedEmployees = async () => {
    try {
      const response = await fetch('http://localhost:9000/admin/employees');
      const data: Employee[] = await response.json();
      const filtered = data.filter(emp => emp.office === null && emp.role === 'EMPLOYEE');
      setUnassignedEmployees(filtered);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };
  const fetchOffices = async () => {
    try {
      const response = await fetch('http://localhost:9000/admin/offices');
      const data: Office[] = await response.json();
      setOffices(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  useEffect(() => {
    fetchUnassignedEmployees();
    fetchOffices();
  }, []);

  const assign = async () => {
    const response = await fetch(
      `http://localhost:9000/admin/assignoffice?employeeId=${employeeId}&officeId=${officeId}`,
      { method: 'PUT' }
    );
    alert(await response.text());
    setEmployeeId('');
    setOfficeId('');
    fetchUnassignedEmployees(); // Refresh the list
  };

  return (
    <div className="assign-office-container">
      <div className="assign-office-card">
        <h2>Assign Office</h2>
        <div className="form-section">
          <input
            type="text"
            placeholder="Employee ID"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
          />
          <input
            type="text"
            placeholder="Office ID"
            value={officeId}
            onChange={(e) => setOfficeId(e.target.value)}
          />
          <button onClick={assign}>Assign</button>
        </div>
      </div>
      
      <div className="offices-section">
        <h3>Offices</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Office ID</th>
                <th>Name</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              {offices.map((office) => (
                <tr key={office.remoteId}>
                  <td>{office.remoteId}</td>
                  <td>{office.name}</td>
                  <td>{office.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <br></br>
      <div className="unassigned-employees-section">
        <h3>Unassigned Employees</h3>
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
              {unassignedEmployees.map((emp) => (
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

export default AssignOffice;
