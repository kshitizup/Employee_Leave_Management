import React, { useEffect, useState } from 'react';
import '../styles/ListEmployees.css';   

interface Office {
  remoteId: number;
  name: string;
  location: string;
}

interface Employee {
  remoteId: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  office?: Office | null;
  manager?: Manager | null; // optional because it can be null
}
interface Manager {
  remoteId: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}
const ListEmployee: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch('http://localhost:9000/admin/employees');
        const data = await response.json();
        setEmployees(data);
      } catch (error) {
        console.error('Failed to fetch employees:', error);
      }
    };
    fetchEmployees();
  }, []);

  return (
    <div className="employee-list-container">
      <div className="employee-list-card">
        <h2>Employee List</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Office ID</th>
                <th>Office Name</th>
                <th>Manager ID</th>
                <th>Manager Name</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.remoteId}>
                  <td>{emp.remoteId}</td>
                  <td>{emp.firstName}</td>
                  <td>{emp.lastName}</td>
                  <td>{emp.email}</td>
                  <td>{emp.role}</td>
                  <td>{emp.office ? emp.office.remoteId : 'N/A'}</td>
                  <td>{emp.office ? emp.office.name : 'N/A'}</td>
                  <td>{emp.manager ? emp.manager.remoteId : 'N/A'}</td>
                  <td>{emp.manager ? `${emp.manager.firstName} ${emp.manager.lastName}` : 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ListEmployee;
