import React, { useEffect, useState } from 'react';
import '../styles/ManageLeavePolicies.css';

interface LeavePolicy {
  remoteId: number;
  name: string;
  totalLeaves: number;
  office: {
    name: string;
    location: string;
    remoteId: number;
  };
}

const ManageLeavePolicies: React.FC = () => {
  const [policies, setPolicies] = useState<LeavePolicy[]>([]);
  const [name, setName] = useState('');
  const [totalLeaves, setTotalLeaves] = useState('');
  const [officeId, setOfficeId] = useState('');

  const fetchPolicies = async () => {
    try {
      const response = await fetch('http://localhost:9000/admin/leavepolicies');
      const data = await response.json();
      setPolicies(data);
    } catch (error) {
      console.error('Failed to fetch leave policies:', error);
    }
  };

  const handleCreate = async () => {
    if (!name || !totalLeaves || !officeId) {
      alert('All fields are required');
      return;
    }

    const response = await fetch('http://localhost:9000/admin/leavepolicies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        totalLeaves: parseInt(totalLeaves),
        officeId: parseInt(officeId),
      }),
    });

    if (response.ok) {
      setName('');
      setTotalLeaves('');
      setOfficeId('');
      fetchPolicies();
    } else {
      alert('Failed to create leave policy');
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this policy?');
    if (!confirmDelete) return;

    const response = await fetch(`http://localhost:9000/admin/leavepolicies/${id}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      fetchPolicies();
    } else {
      alert('Failed to delete leave policy');
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, []);

  return (
    <div className="manage-policies-container">
      <div className="manage-policies">
        <h2>Manage Leave Policies</h2>
        <div className="form-section">
          <input
            type="text"
            placeholder="Policy Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Total Leaves"
            value={totalLeaves}
            onChange={(e) => setTotalLeaves(e.target.value)}
          />
          <input
            type="number"
            placeholder="Office ID"
            value={officeId}
            onChange={(e) => setOfficeId(e.target.value)}
          />
          <button onClick={handleCreate}>Create Policy</button>
        </div>

        <div className="policy-list">
          <h3>Existing Leave Policies</h3>
          <ul>
            {policies.map((policy) => (
              <li key={policy.remoteId}>
                <strong>{policy.name}</strong> - {policy.totalLeaves} days<br />
                Office: {policy.office.name} ({policy.office.location}) - ID: {policy.office.remoteId}
                <button onClick={() => handleDelete(policy.remoteId)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ManageLeavePolicies;
