import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import '../styles/ApplyLeave.css';

interface LeaveOption {
  leavePolicyId: number;
  leaveType: string;
  totalLeaves: number;
  usedLeaves: number;
  remainingLeaves: number;
}

const ApplyLeave: React.FC = () => {
  const { employeeId } = useParams<{ employeeId: string }>();
  const [leaveOptions, setLeaveOptions] = useState<LeaveOption[]>([]);
  const [selectedPolicyId, setSelectedPolicyId] = useState<number | null>(null);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch(`http://localhost:9000/employee/leave-options/${employeeId}`)
      .then(res => res.json())
      .then(data => setLeaveOptions(data))
      .catch(err => console.error('Error fetching leave options:', err));
  }, [employeeId]);

  const handleApplyLeave = () => {
    if (!selectedPolicyId || !fromDate || !toDate || !reason) {
      setMessage("Please fill in all fields.");
      return;
    }

    fetch('http://localhost:9000/leave/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        employeeId: Number(employeeId),
        leavePolicyId: selectedPolicyId,
        fromDate,
        toDate,
        reason,
      }),
    })
      .then(res => {
        if (!res.ok) throw new Error("Leave application failed");
        return res.json();
      })
      .then(data => {
        setMessage(`Leave request submitted successfully! Status: ${data.status}`);
        setFromDate('');
        setToDate('');
        setReason('');
        setSelectedPolicyId(null);
      })
      .catch(err => setMessage(err.message));
  };

  return (
    <div className="apply-leave-wrapper">
      <div className="apply-leave-container">
        <h2>Apply for Leave</h2>

        {leaveOptions.length ? (
          <div className="dashboard-section">
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#cde9de' }}>
                  <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Type</th>
                  <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Total</th>
                  <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Used</th>
                  <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Remaining</th>
                  <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Select</th>
                </tr>
              </thead>
              <tbody>
                {leaveOptions.map((option) => (
                  <tr key={option.leavePolicyId}>
                    <td style={{ padding: '10px', textAlign: 'center', color: '#000000', backgroundColor: '#cde9de' }}>{option.leaveType}</td>
                    <td style={{ padding: '10px', textAlign: 'center', color: '#000000', backgroundColor: '#cde9de' }}>{option.totalLeaves}</td>
                    <td style={{ padding: '10px', textAlign: 'center', color: '#000000', backgroundColor: '#cde9de' }}>{option.usedLeaves}</td>
                    <td style={{ padding: '10px', textAlign: 'center', color: '#000000', backgroundColor: '#cde9de' }}>{option.remainingLeaves}</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>
                      <input
                        type="radio"
                        style={{ backgroundColor: '#cde9de' }}
                        name="selectedPolicy"
                        value={option.leavePolicyId}
                        checked={selectedPolicyId === option.leavePolicyId}
                        onChange={() => setSelectedPolicyId(option.leavePolicyId)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              placeholder="From Date"
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', marginBottom: '10px' }}
            />
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              placeholder="To Date"
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', marginBottom: '10px' }}
            />
            <textarea
              placeholder="Reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              style={{
                padding: '10px',
                borderRadius: '8px',
                border: '1px solid #ccc',
                marginBottom: '10px',
                width: '100%',
                height: '80px',
                fontFamily: 'inherit',
                fontSize: '1rem'
              }}
            />

            <button onClick={() => handleApplyLeave()}>Submit Leave Request</button>
            {message && <p style={{ marginTop: '1rem', color: '#2d5f4e' }}>{message}</p>}
          </div>
        ) : (
          <p>Loading leave options...</p>
        )}
      </div>
    </div>
  );
};

export default ApplyLeave;
