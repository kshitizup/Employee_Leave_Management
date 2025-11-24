import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import '../styles/LeaveHistory.css';

interface LeaveHistoryItem {
  leavePolicy: string;
  fromDate: string;
  toDate: string;
  reason: string;
  status: string;
  managerComment: string;
}

const LeaveHistory: React.FC = () => {
  const { employeeId } = useParams<{ employeeId: string }>();
  const [history, setHistory] = useState<LeaveHistoryItem[]>([]);

  useEffect(() => {
    fetch(`http://localhost:9000/leave/status/${employeeId}`)
      .then((res) => res.json())
      .then((data) => setHistory(data))
      .catch((err) => console.error('Error fetching leave history:', err));
  }, [employeeId]);

  return (
    <div className="leave-history-container">
      <div className="leave-history-card">
        <h2>Leave History & Status</h2>
        {history.length ? (
          <div className="table-wrapper">
            <table className="leave-history-table">
              <thead>
                <tr>
                  <th>Leave Type</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Manager Comment</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item, index) => (
                  <tr key={index}>
                    <td>{item.leavePolicy}</td>
                    <td>{item.fromDate}</td>
                    <td>{item.toDate}</td>
                    <td>{item.reason}</td>
                    <td>{item.status}</td>
                    <td>{item.managerComment || 'No comment'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>Not applied for any leave yet.</p>
        )}
      </div>
    </div>
  );
};

export default LeaveHistory;
