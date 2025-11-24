import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import '../styles/ViewHandledRequests.css';

interface LeaveRequestResponse {
  employee: {
    firstName: string;
    lastName: string;
    email: string;
  };
  fromDate: [number, number, number];
  toDate: [number, number, number];
  status: string;
  managerComment?: string;
  remoteId: number;
}

interface HandledRequest {
  id: number;
  employeeName: string;
  startDate: string;
  endDate: string;
  status: string;
  comment?: string;
}

const ViewHandledRequests: React.FC = () => {
  const { managerId } = useParams();
  const [requests, setRequests] = useState<HandledRequest[]>([]);

  useEffect(() => {
    fetch(`http://localhost:9000/manager/${managerId}/history`)
      .then(res => res.json())
      .then((data: LeaveRequestResponse[]) => {
        const formatted: HandledRequest[] = data.map(req => ({
          id: req.remoteId,
          employeeName: `${req.employee.firstName} ${req.employee.lastName}`,
          startDate: formatDate(req.fromDate),
          endDate: formatDate(req.toDate),
          status: req.status,
          comment: req.managerComment,
        }));
        setRequests(formatted);
      });
  }, [managerId]);

  const formatDate = (dateArr: [number, number, number]): string => {
    return `${dateArr[2]}/${dateArr[1]}/${dateArr[0]}`;
  };

  return (
    <div className="handled-requests">
      <div className="handled-requests-card">
        <h2>Handled Leave Requests</h2>
        {requests.length === 0 ? (
          <p>No requests found</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Start</th>
                <th>End</th>
                <th>Status</th>
                <th>Comment</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req.id}>
                  <td>{req.employeeName}</td>
                  <td>{req.startDate}</td>
                  <td>{req.endDate}</td>
                  <td>{req.status}</td>
                  <td>{req.comment || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ViewHandledRequests;
