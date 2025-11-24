import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import '../styles/EmployeeDashboard.css';

interface Office {
  name: string;
  location: string;
}

interface Manager {
  firstName: string;
  lastName: string;
}

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  office?: Office;
  manager?: Manager;
}

const ViewProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [profile, setProfile] = useState<ProfileData | null>(null);

  useEffect(() => {
    fetch(`http://localhost:9000/employee/profile/${id}`)
      .then(res => res.json())
      .then(data => {
        setProfile({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          role: data.role,
          office: data.office ? {
            name: data.office.name,
            location: data.office.location
          } : undefined,
          manager: data.manager ? {
            firstName: data.manager.firstName,
            lastName: data.manager.lastName
          } : undefined
        });
      })
      .catch(err => {
        console.error('Error fetching profile:', err);
      });
  }, [id]);

  return (
    <div className="employee-dashboard">
      <div className="employee-card">
        <h2>My Profile</h2>
        {profile ? (
          <>
            <p><strong>Name:</strong> {profile.firstName} {profile.lastName}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Role:</strong> {profile.role}</p>
            {profile.office && (
              <p><strong>Office:</strong> {profile.office.name} ({profile.office.location})</p>
            )}
            {profile.manager && (
              <p><strong>Manager:</strong> {profile.manager.firstName} {profile.manager.lastName}</p>
            )}
          </>
        ) : (
          <p>Loading profile...</p>
        )}
      </div>
    </div>
  );
};

export default ViewProfile;
