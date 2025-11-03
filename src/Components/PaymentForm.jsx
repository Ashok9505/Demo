import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import API from '../Components/api';
import './Payement.css';

const PaymentForm = () => {
  const location = useLocation();
  const [visits, setVisits] = useState([]);
  const [visitId, setVisitId] = useState(location.state?.visit?.id || '');
  const [visit, setVisit] = useState(location.state?.visit || null);
  const [amount, setAmount] = useState(location.state?.amount || '');
  const [loading, setLoading] = useState(false);

  // Fetch all visits for dropdown
  useEffect(() => {
    API.get('/auth/getAllVisits')
      .then(res => setVisits(res.data))
      .catch(err => console.error('Error fetching visits:', err));
  }, []);

  // Fetch selected visit details when visitId changes
  useEffect(() => {
    if (visitId) {
      setLoading(true);
      API.get(`/auth/visit/${visitId}`)
        .then(res => {
          setVisit(res.data);
          setAmount(res.data.estimatedCost || '');
        })
        .catch(err => {
          console.error('Error fetching visit data:', err);
          alert('Failed to fetch visit data');
        })
        .finally(() => setLoading(false));
    }
  }, [visitId]);

  const handlePayment = async (e) => {
  e.preventDefault();

  if (!visit || !visit.id) {
    alert('Please select a valid visit.');
    return;
  }

  try {
    const res = await API.post('/auth/makePayment', {
      visitId: visit.id,
      amount: parseFloat(amount),
    });

    console.log('Payment response:', res.data);
    alert('Payment successful!');
    handleClear();
  } catch (err) {
    console.error('Payment error:', err.response?.data || err.message);
    alert(`Payment failed: ${err.response?.data?.message || err.message}`);
  }
};


  const handleClear = () => {
    setVisitId('');
    setVisit(null);
    setAmount('');
  };

  return (
    <form onSubmit={handlePayment} className="person-form">
      <h2>Make Payment</h2>

      {/* Dropdown to select visit */}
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

      {/* Display patient details if visit is selected */}
      {visit && (
        <div className="form-group">
          <label>Patient:</label>
          <input
            type="text"
            value={`ID: ${visit.patient.id} - ${visit.patient.firstName} ${visit.patient.lastName}`}
            readOnly
            className="readonly-input"
          />
        </div>
      )}

      {/* Payment amount input */}
      <div className="form-group">
        <label>Amount:</label>
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <div className="form-buttons">
        <button type="submit" className="submit-btn">Pay</button>
        <button type="button" className="clear-btn" onClick={handleClear}>
          Clear
        </button>
      </div>
    </form>
  );
};

export default PaymentForm;
