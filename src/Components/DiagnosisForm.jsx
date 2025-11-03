import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../Components/api';

const DiagnosisForm = () => {
  const [visitId, setVisitId] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('');
  const [visits, setVisits] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/auth/getAllVisits')
      .then(res => setVisits(res.data))
      .catch(err => console.error('Error fetching visits:', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/auth/${visitId}/diagnosis`, {
        diagnosis,
        estimatedCost: parseFloat(estimatedCost),
      });

      const selectedVisit = visits.find(v => v.id === parseInt(visitId));

      const confirmProceed = window.confirm('Diagnosis updated! Do you want to proceed to payment?');
      if (confirmProceed) {
        navigate('/payment', {
          state: {
            visit: selectedVisit, // pass entire visit object
            amount: parseFloat(estimatedCost)
          }
        });
      } else {
        setVisitId('');
        setDiagnosis('');
        setEstimatedCost('');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update diagnosis');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="person-form">
      <h2>Add Diagnosis</h2>

      <div className="form-group">
        <label>Visit:</label>
        <select
          value={visitId}
          onChange={(e) => setVisitId(e.target.value)}
          required
        >
          <option value="">Select Visit</option>
          {visits.map((v) => (
            <option key={v.id} value={v.id}>
              {`Visit #${v.id} - Patient: ${v.patient.firstName} ${v.patient.lastName}`}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Diagnosis:</label>
        <input
          type="text"
          placeholder="Enter diagnosis"
          value={diagnosis}
          onChange={(e) => setDiagnosis(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Estimated Cost:</label>
        <input
          type="number"
          placeholder="Enter estimated cost"
          value={estimatedCost}
          onChange={(e) => setEstimatedCost(e.target.value)}
          required
        />
      </div>

      <div className="form-buttons">
        <button type="submit" className="submit-btn">Save Diagnosis</button>
        <button
          type="button"
          className="clear-btn"
          onClick={() => {
            setVisitId('');
            setDiagnosis('');
            setEstimatedCost('');
          }}
        >
          Clear
        </button>
      </div>
    </form>
  );
};

export default DiagnosisForm;
