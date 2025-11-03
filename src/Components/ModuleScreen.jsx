import { useNavigate } from 'react-router-dom';
import '../Components/ModuleScreen.css';
import { useState } from 'react';

const ModuleScreen = () => {
  const navigate = useNavigate();
  const [selectedDoctorOption, setSelectedDoctorOption] = useState('');

  const goToPatientRegistration = () => {
    navigate('/users');
  };

  const goToSearchPatient = () => {
    navigate('/search-patients');
  };

  const goToImageUpload = () => {
    navigate('/image-upload');
  };

  const goToGetImageById = () => {
    navigate('/get-image-by-id');
  };

  const handleDoctorOptionChange = (e) => {
      navigate('/doctor-registration');

  };

  // 👉 New handlers for Visit modules
  const goToVisitRequest = () => {
    navigate('/visit-request');
  };

  const goToDiagnostic = () => {
    navigate('/diagnostic');
  };

  const goToPayment = () => {
    navigate('/payment');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <h2>Welcome to the System</h2>
      <p>Choose a module:</p>
      <ul>
        <li onClick={goToPatientRegistration} style={linkStyle}>
          Patient Registration
        </li>
        <li onClick={goToSearchPatient} style={linkStyle}>
          Search Patient
       </li>
         <li onClick={handleDoctorOptionChange} style={linkStyle}>
          Register Doctor
        </li>
        {/* <li onClick={goToImageUpload} style={linkStyle}>
          Image Upload
        </li>
        <li onClick={goToGetImageById} style={linkStyle}>
          Get Image by ID
        </li> */}
        <li onClick={goToVisitRequest} style={linkStyle}>
          Visit Request
        </li>

        {/* <li onClick={() => navigate('/assign-doctor')} style={linkStyle}>
          Assign Doctor
        </li>
        <li onClick={goToDiagnostic} style={linkStyle}>
          Diagnostic
        </li> */}
        <li onClick={goToPayment} style={linkStyle}>
          Payment
        </li>
      </ul>

      {/* Doctor Dropdown */}
      {/* <div style={{ marginTop: '20px' }}>
        <label htmlFor="doctorModule">Doctor Module: </label>
        <select
          id="doctorModule"
          value={selectedDoctorOption}
          onChange={handleDoctorOptionChange}
        >
          <option value="">Select Option</option>
          <option value="register">Register Doctor</option>
        </select>
      </div> */}

      <button onClick={handleLogout} style={{ marginTop: '30px' }}>
        Logout
      </button>
    </div>
  );
};

const linkStyle = {
  color: 'blue',
  cursor: 'pointer',
  textDecoration: 'underline',
  marginTop: '10px',
};

export default ModuleScreen;
