import React, { useState } from 'react';
import './DoctorForm.css'; // You'll need to create this or reuse PersonForm.css
import API from '../Components/api';

const initialDoctorState = {
  title: '',
  firstName: '',
  lastName: '',
  department: '',
  specialization: '',
  experience: '',
  phoneNumber: '',
  email: '',
  panNumber: '',
  consultationLocation: '',
  street: '',
  city: '',
  state: '',
  country: '',
  pincode: ''
};

const titles = ['Dr', 'Mr', 'Mrs'];
const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'General Medicine'];
const locations = ['Main Hospital', 'City Branch', 'Rural Clinic'];
const cities = ['Hyderabad', 'Warangal', 'Karimnagar'];
const states = ['Telangana'];
const countries = ['India'];

const DoctorForm = () => {
  const [doctor, setDoctor] = useState(initialDoctorState);

  const handleChange = (e) => {
    let { name, value } = e.target;

    if (['firstName', 'lastName', 'specialization', 'street', 'city'].includes(name)) {
      value = value.replace(/[^a-zA-Z\s]/g, '');
      value = value.charAt(0).toUpperCase() + value.slice(1);
    }

    if (['experience', 'pincode'].includes(name)) {
      value = value.replace(/\D/g, '').slice(0, 6);
    }

    if (name === 'phoneNumber') {
      value = value.replace(/\D/g, '').slice(0, 10);
    }

    if (name === 'panNumber') {
      value = value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 10);
    }

    setDoctor((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submitting doctor:', doctor);
    try {
      const response = await API.post('/auth/saveDoctor', doctor, {
        headers: { 'Content-Type': 'application/json' }
      });
      alert('Doctor saved successfully!');
      setDoctor(initialDoctorState);
    } catch (error) {
      console.error('Error saving doctor:', error);
      alert('Error saving doctor');
    }
  };

  const handleClear = () => {
    setDoctor(initialDoctorState);
  };

  return (
    <form className="doctor-form" onSubmit={handleSubmit}>
      <center><h1>Doctor Registration</h1></center>

      <div className="form-grid">
        {/* Title */}
        <div className="form-group">
          <label>Title</label>
          <select name="title" value={doctor.title} onChange={handleChange} required>
            <option value="">Select Title</option>
            {titles.map((title) => (
              <option key={title} value={title}>{title}</option>
            ))}
          </select>
        </div>

        {/* Text Fields */}
        {['firstName', 'lastName', 'specialization', 'experience', 'phoneNumber', 'email', 'panNumber', 'street'].map((field) => (
          <div className="form-group" key={field}>
            <label>{field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</label>
            <input
              type="text"
              name={field}
              value={doctor[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}

        {/* Department */}
        <div className="form-group">
          <label>Department</label>
          <select name="department" value={doctor.department} onChange={handleChange} required>
            <option value="">Select Department</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div className="form-group">
          <label>Consultation Location</label>
          <select name="consultationLocation" value={doctor.consultationLocation} onChange={handleChange} required>
            <option value="">Select Location</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        {/* City */}
        <div className="form-group">
          <label>City</label>
          <select name="city" value={doctor.city} onChange={handleChange} required>
            <option value="">Select City</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* State */}
        <div className="form-group">
          <label>State</label>
          <select name="state" value={doctor.state} onChange={handleChange} required>
            <option value="">Select State</option>
            {states.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Country */}
        <div className="form-group">
          <label>Country</label>
          <select name="country" value={doctor.country} onChange={handleChange} required>
            <option value="">Select Country</option>
            {countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Pincode */}
        <div className="form-group">
          <label>Pincode</label>
          <input
            type="text"
            name="pincode"
            value={doctor.pincode}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <center>
        <div className="form-buttons">
          <button type="submit" className="submit-btn">Save</button>
          <button type="button" className="clear-btn" onClick={handleClear}>Clear</button>
        </div>
      </center>
    </form>
  );
};

export default DoctorForm;
