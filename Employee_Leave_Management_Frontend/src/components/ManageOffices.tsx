import React, { useEffect, useState } from 'react';
import '../styles/ManageOffices.css';

type Office = {
    remoteId: number;
  name: string;
  location: string;
  
};

const ManageOffices: React.FC = () => {
  const [offices, setOffices] = useState<Office[]>([]);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');

  const fetchOffices = async () => {
    try {
      const res = await fetch('http://localhost:9000/admin/offices');
      if (!res.ok) throw new Error('Failed to fetch offices');
      const data = await res.json();
      console.log('Fetched offices:', data); // Check if ID is present
      setOffices(data);
    } catch (error) {
      console.error('Fetch offices error:', error);
    }
  };
  

  const handleAddOffice = async () => {
    if (!name || !location) {
      alert('Both name and location are required.');
      return;
    }

    const res = await fetch('http://localhost:9000/admin/offices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, location }),
    });

    if (res.ok) {
      await fetchOffices();
      setName('');
      setLocation('');
    } else {
      alert('Failed to create office');
    }
  };

  const handleDeleteOffice = async (officeId: number) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete office ID ${officeId}?`);
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:9000/admin/offices/${officeId}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        await fetchOffices(); // Refresh list
      } else {
        alert('Failed to delete office');
      }
    } catch (error) {
      console.error('Delete office error:', error);
      alert('An error occurred while deleting the office.');
    }
  };

  useEffect(() => {
    fetchOffices();
  }, []);

  return (
    <div className="manage-office-container">
      <div className="manage-office-wrapper">
        <h2>Manage Offices</h2>

        <div className="add-office-form">
          <input
            type="text"
            placeholder="Office Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Office Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button onClick={handleAddOffice}>Add Office</button>
        </div>

        <div className="office-list">
          <h3>All Offices</h3>
          <ul>
            {offices.map((office) => (
              <li key={office.remoteId}>
                <span>
                  <strong>{office.name}</strong> - {office.location}
                </span>
                <button onClick={() => handleDeleteOffice(office.remoteId)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ManageOffices;
