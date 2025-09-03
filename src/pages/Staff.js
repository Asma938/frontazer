import React from 'react';
import staff from './StaffData'; 
import '../Staff.css';

const Staff = () => {
  return (
    <div className="staff-container">
      <h1 className="staff-title">Notre équipe</h1>
      <div className="staff-grid">
        {staff.map((person, index) => (
          <div key={index} className="staff-card">
            <img
              src={`/images/${person.image}`}
              alt={person.name}
              className="staff-image"
            />
            <h3>
              {person.name} ({person.alias})
            </h3>
            <p>{person.role}</p>
            <p>{person.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Staff;