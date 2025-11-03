import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../Components/api';
import '../Components/PersonForm.css';

const initialState = {
  title: '',
  firstName: '',
  lastName: '',
  age: '',
  fatherName: '',
  height: '',
  weight: '',
  emergencyNo: '',
  perStreet: '',
  perCity: '',
  state: '',
  country: '',
  perPincode: '',
  currentLocation: '',
  relPhone: '',
  panNumber: '',
  email: ''
};

const inputTypes = {
  age: 'number',
  height: 'number',
  weight: 'number',
  emergencyNo: 'number',
  relPhone: 'number',
  perPincode: 'number',
  email: 'email'
};

const PerformForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [person, setPerson] = useState(initialState);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPerson = async () => {
      try {
        const res = await API.get(`/auth/getPerson/${id}`);
        setPerson(res.data);
      } catch (err) {
        setError('Failed to load person data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPerson();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPerson((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/auth/updatePerson?oldid=${id}`, person);
      alert('Record updated successfully.');
      navigate('/users');
    } catch (err) {
      alert('Error updating record');
      console.error(err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <form className="person-form" onSubmit={handleUpdate}>
      <h2>Edit Person Details</h2>

      <div className="form-grid">
        {Object.keys(initialState).map((field) => (
          <div className="form-group" key={field}>
            <label>
              {field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            </label>
            <input
              type={inputTypes[field] || 'text'}
              name={field}
              value={person[field] || ''}
              onChange={handleChange}
              required
            />
          </div>
        ))}
      </div>

      <button type="submit" className="submit-btn">Update</button>
    </form>
  );
};

export default PerformForm;
