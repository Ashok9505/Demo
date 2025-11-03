import React, { useState, useEffect } from 'react';
import API from '../Components/api';
import { useNavigate } from 'react-router-dom';

const AssignDoctor = () => {
  const [visitId, setVisitId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [visits, setVisits] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    API.get('/auth/getAllVisits').then(res => setVisits(res.data));
    API.get('/auth/getAllDoctors').then(res => setDoctors(res.data));
  }, []);

  const handleAssign = async () => {
    try {
      await API.put(`/auth/${visitId}/assign-doctor/${doctorId}`);
      alert('Doctor assigned!');
      setVisitId('');
      setDoctorId('');
       navigate('/diagnostic');
    } catch {
      alert('Error assigning doctor');
    }
  };

  return (
    <form onSubmit={e => { e.preventDefault(); handleAssign(); }} className="person-form">
      <h2>Assign Doctor to Visit</h2>

      <div className="form-group">
        <label>Visit:</label>
        <select value={visitId} onChange={e => setVisitId(e.target.value)} required>
          <option value="">Select Visit</option>
          {visits.map(v => (
            <option key={v.id} value={v.id}>
              {`Visit #${v.id} - Patient: ${v.patient.firstName}`}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Doctor:</label>
        <select value={doctorId} onChange={e => setDoctorId(e.target.value)} required>
          <option value="">Select Doctor</option>
          {doctors.map(d => (
            <option key={d.id} value={d.id}>
              {d.firstName} {d.lastName}
            </option>
          ))}
        </select>
      </div>

      <div className="form-buttons">
        <button type="submit" id="btn" className="submit-btn">Assign Doctor</button>
        <button type="button" className="clear-btn" onClick={() => {
          setVisitId('');
          setDoctorId('');
        }}>Clear</button>
      </div>
    </form>
  );
};

export default AssignDoctor;
