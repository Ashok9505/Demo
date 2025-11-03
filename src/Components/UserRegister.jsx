import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../Components/api';
import '../Components/styles.css';

const UserRegister = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false); // Toggle between login and register
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (isRegistering) {
        // Register request
        await API.post('/auth/register', form);
        alert('User registered successfully. Please log in.');
        setIsRegistering(false); // Go back to login
        setForm({ username: '', password: '' });
      } else {
        // Login request
        const res = await API.post('/auth/login', form);
        localStorage.setItem('token', res.data);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(isRegistering ? 'Registration failed' : 'Invalid credentials');
    }
  };

  return (
    <div className="login-container">
      <h2>{isRegistering ? 'Register' : 'Login'}</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">{isRegistering ? 'Register' : 'Login'}</button>
      </form>

      <p className="toggle-link">
        {isRegistering ? 'Already have an account?' : "Don't have an account?"}
        <span onClick={() => {
          setIsRegistering(!isRegistering);
          setError('');
        }} style={{ color: 'blue', cursor: 'pointer', marginLeft: '5px' }}>
          {isRegistering ? 'Login' : 'Register'}
        </span>
      </p>
    </div>
  );
};

export default UserRegister;
