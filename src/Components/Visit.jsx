import React, { useState, useEffect } from 'react';
import API from '../Components/api';
import { useNavigate } from 'react-router-dom';

const VisitForm = () => {
  const [patientId, setPatientId] = useState('');
  const [hospitalId, setHospitalId] = useState('');
  const [patients, setPatients] = useState([]);
  const [hospitals, setHospitals] = useState([]); // 🔁 New state for hospitals
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch patients from backend
    API.get('/auth/getAll')
      .then(res => setPatients(res.data))
      .catch(err => console.error('Error fetching patients:', err));

    // 🔁 Fetch hospitals from backend
    API.get('/auth/getAllHospital') // ⚠️ Replace with your actual endpoint
      .then(res => setHospitals(res.data))
      .catch(err => console.error('Error fetching hospitals:', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/createVisit', { patientId, hospitalId });
      alert('Visit registered!');
      setPatientId('');
      setHospitalId('');
       navigate('/assign-doctor'); 
    } catch (error) {
      alert('Failed to register visit');
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="person-form">
      <h2>Register Visit</h2>

      <div className="form-group">
        <label>Patient:</label>
        <select value={patientId} onChange={e => setPatientId(e.target.value)} required>
          <option value="">Select Patient</option>
          {patients.map(p => (
            <option key={p.id} value={p.id}>
              {p.firstName} {p.lastName}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Hospital:</label>
        <select value={hospitalId} onChange={e => setHospitalId(e.target.value)} required>
          <option value="">Select Hospital</option>
          {hospitals.map(h => (
            <option key={h.id} value={h.id}>{h.name}</option>
          ))}
        </select>
      </div>

      <div className="form-buttons">
        <button type="submit" id="btn" className="submit-btn">Register Visit</button>
        <button type="button" className="clear-btn" onClick={() => {
          setPatientId('');
          setHospitalId('');
        }}>Clear</button>
      </div>
    </form>
  );
};

export default VisitForm;
