import React, { useEffect, useState } from 'react';
import API from '../Components/api';
import '../Components/styles.css';

const UsersPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get('/auth/hello')
      .then(res => setUsers(res.data))
      .catch(err => {
        alert('Session expired or unauthorized');
        localStorage.removeItem('token');
        window.location.href = '/';
      });
  }, []);

  return (
    <div className="users-container">
        <h5>Welcome</h5>
      <h2>All Users</h2>
      <table>
        <thead>
          <tr>
            <th>Username</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.username}>
              <td>{u.username}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersPage;
