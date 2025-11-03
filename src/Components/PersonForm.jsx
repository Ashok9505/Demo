import React, { useState } from 'react';
import './PersonForm.css';
import API from '../Components/api';
//sohaib 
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


// Static dropdown options
const titles = ['Mr', 'Mrs', 'Other'];
const telanganaCities = ['Hyderabad', 'Warangal', 'Karimnagar', 'Khammam', 'Nizamabad'];
const hyderabadLocations = ['Madhapur', 'Banjara Hills', 'Gachibowli', 'Begumpet', 'Secunderabad'];

const Person = () => {
  const [person, setPerson] = useState(initialState);

  const handleChange = (e) => {
    let  { name, value } = e.target;
 if (['firstName', 'lastName', 'fatherName', 'perStreet'].includes(name)) {
  value = value.replace(/[^a-zA-Z\s]/g, ''); // Allow letters and spaces
  value = value.charAt(0).toUpperCase() + value.slice(1);
}

  if (['age', 'height', 'weight'].includes(name)) {
    value = value.replace(/\D/g, '').slice(0, 3);
  }

  if (name === 'perPincode') {
    value = value.replace(/\D/g, '').slice(0, 6);
  }
    if (['emergencyNo', 'relPhone'].includes(name)) {
    value = value.replace(/\D/g, '').slice(0, 10);
  }
  if (name === 'panNumber') {
  value = value.replace(/[^a-zA-Z0-9]/g, ''); // Remove non-alphanumeric characters
  value = value.toUpperCase();                // Convert all letters to uppercase
  value = value.slice(0, 10);                 // Limit to 10 characters
}
    setPerson((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submitting person:', person);
    try {
      const response = await API.post('/auth/savePerson', person, {
        headers: { 'Content-Type': 'application/json' }
      });
      alert('Person saved successfully!');
      setPerson(initialState);
    } catch (error) {
      console.error('Error saving person:', error);
      alert('Error saving person');
    }
  };

    const handleClear = () => {
    setPerson(initialState);
   // setPerson(inputTypes);
  };

  return (
    <form className="person-form" onSubmit={handleSubmit}>
      <center><h1>Welcome</h1></center>
      <h2>Register Person</h2>

      <div className="form-grid">

        {/* Title Dropdown */}
        <div className="form-group">
          <label>Title</label>
          <select name="title" value={person.title} onChange={handleChange} required>
            <option value="">Select Title</option>
            {titles.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        {/* Other fields */}
        {Object.keys(initialState).map((field) => {
          if (['title', 'perCity', 'state', 'country', 'currentLocation'].includes(field)) return null;

          return (
            <div className="form-group" key={field}>
              <label>
                {field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
              </label>
              <input
                type={'text'}
                name={field}
                value={person[field]}
                onChange={handleChange}
                required
              />
            </div>
          );
        })}

        {/* perCity Dropdown */}
        <div className="form-group">
          <label>City</label>
          <select name="perCity" value={person.perCity} onChange={handleChange} required>
            <option value="">Select City</option>
            {telanganaCities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* State Dropdown */}
        <div className="form-group">
          <label>State</label>
          <select name="state" value={person.state} onChange={handleChange} required>
            <option value="">Select State</option>
            <option value="Telangana">Telangana</option>
          </select>
        </div>

        {/* Country Dropdown */}
        <div className="form-group">
          <label>Country</label>
          <select name="country" value={person.country} onChange={handleChange} required>
            <option value="">Select Country</option>
            <option value="India">India</option>
          </select>
        </div>

        {/* Current Location Dropdown */}
        <div className="form-group">
          <label>Current Location</label>
          <select name="currentLocation" value={person.currentLocation} onChange={handleChange} required>
            <option value="">Select Location</option>
            {hyderabadLocations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

      </div>

     <center><div className="form-buttons">
      <button type="submit" id="btn" className="submit-btn">Save</button>
      <button type="button" className="clear-btn" onClick={handleClear}>Clear</button>
    </div></center>
    </form>
  );
};

export default Person;
