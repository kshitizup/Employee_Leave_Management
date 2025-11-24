import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import '../styles/EmployeeDashboard.css';

interface AssignmentData {
  officeId: string;
  officeName: string;
  managerId: string;
  managerName: string;
}

const AssignedOfficeManager: React.FC = () => {
  const { employeeId } = useParams<{ employeeId: string }>();
  const [assignment, setAssignment] = useState<AssignmentData | null>(null);

  useEffect(() => {
    fetch(`http://localhost:9000/employee/assignments/${employeeId}`)
      .then(res => res.json())
      .then(data => {
        setAssignment({
          officeId: data.officeId,
          officeName: data.officeName,
          managerId: data.managerId,
          managerName: data.managerName
        });
      })
      .catch(err => {
        console.error('Error fetching assignment:', err);
      });
  }, [employeeId]);

  return (
    <div className="employee-dashboard">
      <div className="employee-card">
        <h2>Assigned Office & Manager</h2>
        {assignment ? (
          <>
            <p><strong>Office ID:</strong> {assignment.officeId}</p>
            <p><strong>Office Name:</strong> {assignment.officeName}</p>
            <p><strong>Manager ID:</strong> {assignment.managerId}</p>
            <p><strong>Manager Name:</strong> {assignment.managerName}</p>
          </>
        ) : (
          <p>Loading assignment info...</p>
        )}
      </div>
    </div>
  );
};

export default AssignedOfficeManager;
