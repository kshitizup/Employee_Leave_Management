import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import '../styles/ViewPendingRequests.css';

interface LeaveRequest {
  remoteId: number;
  employee: {
    firstName: string;
    lastName: string;
    email: string;
  };
  leavePolicy: {
    name: string;
  };
  fromDate: [number, number, number];
  toDate: [number, number, number];
  reason: string;
  status: string;
}

const ViewPendingRequests: React.FC = () => {
  const { managerId } = useParams();
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [comments, setComments] = useState<{ [key: number]: string }>({});
  const [actions, setActions] = useState<{ [key: number]: string }>({});

  useEffect(() => {
    fetch(`http://localhost:9000/manager/${managerId}/pending`)
      .then((res) => res.json())
      .then((data) => {
        setRequests(data);
      });
  }, [managerId]);

  const formatDate = (dateArr: [number, number, number]): string => {
    return `${dateArr[2]}/${dateArr[1]}/${dateArr[0]}`;
  };

  const handleActionChange = (id: number, value: string) => {
    setActions((prev) => ({ ...prev, [id]: value }));
  };

  const handleCommentChange = (id: number, value: string) => {
    setComments((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (remoteId: number) => {
    const action = actions[remoteId];
    const comment = comments[remoteId] || '';
  
    if (!action) {
      alert('Please select an action.');
      return;
    }
  
    const approve = action === 'APPROVED';
  
    fetch(`http://localhost:9000/manager/leave/${remoteId}/decision`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        managerId: Number(managerId),  // Convert to number
        approve,
        comment,
      }),
    })
      .then((res) => {
        if (res.ok) {
          setRequests((prev) => prev.filter((req) => req.remoteId !== remoteId));
        } else {
          res.text().then(msg => alert(`Failed to handle request: ${msg}`));
        }
      })
      .catch((err) => {
        alert('Error submitting decision: ' + err.message);
      });
  };
  

  return (
    <div className="pending-requests">
      <div className="pending-requests-card">
        <h2>Pending Leave Requests</h2>
        {requests.length === 0 ? (
          <p>No pending requests</p>
        ) : (
          requests.map((req) => (
            <div key={req.remoteId} className="request-card">
              <p><strong>Request ID:</strong> {req.remoteId}</p>
              <p><strong>Leave Type:</strong> {req.leavePolicy.name}</p>
              <p><strong>Employee Name:</strong> {req.employee.firstName} {req.employee.lastName}</p>
              <p><strong>Employee Email:</strong> {req.employee.email}</p>
              <p><strong>From:</strong> {formatDate(req.fromDate)}</p>
              <p><strong>To:</strong> {formatDate(req.toDate)}</p>
              <p><strong>Reason:</strong> {req.reason}</p>
              <label>
                Action:
                <select value={actions[req.remoteId] || ''} onChange={(e) => handleActionChange(req.remoteId, e.target.value)}>
                  <option value="">Select</option>
                  <option value="APPROVED">Approve</option>
                  <option value="REJECTED">Reject</option>
                </select>
              </label>
              <label>
                Comment:
                <textarea value={comments[req.remoteId] || ''} onChange={(e) => handleCommentChange(req.remoteId, e.target.value)} />
              </label>
              <button onClick={() => handleSubmit(req.remoteId)}>Submit</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ViewPendingRequests;
