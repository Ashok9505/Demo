import React, { useEffect, useState } from 'react';
import API from '../Components/api';
import { useNavigate } from 'react-router-dom';
import './SearchPatients.css';

const SearchPatients = () => {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const navigate = useNavigate();

  const fetchPatients = async () => {
    try {
      const response = await API.get('/auth/getAll');
      setPatients(response.data);
      setFilteredPatients(response.data);
    } catch (err) {
      console.error('Failed to fetch patients:', err);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    setCurrentPage(1); // Reset to page 1 when search/filter changes
  }, [filteredPatients, pageSize]);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
    const filtered = patients.filter((p) =>
      Object.values(p).some((val) =>
        val?.toString().toLowerCase().includes(value)
      )
    );
    setFilteredPatients(filtered);
  };

  const handleSort = (field) => {
    const order = field === sortField && sortOrder === 'asc' ? 'desc' : 'asc';
    const sorted = [...filteredPatients].sort((a, b) => {
      if (!a[field]) return 1;
      if (!b[field]) return -1;
      if (a[field] < b[field]) return order === 'asc' ? -1 : 1;
      if (a[field] > b[field]) return order === 'asc' ? 1 : -1;
      return 0;
    });

    setSortField(field);
    setSortOrder(order);
    setFilteredPatients(sorted);
  };

  const handleRowClick = (id) => {
    navigate(`/performform/${id}`);
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this person?')) return;
    try {
      await API.delete(`/auth/deletePerson/${id}`);
      alert('Person deleted successfully');
      fetchPatients();
    } catch (err) {
      alert('Failed to delete person');
      console.error(err);
    }
  };

  const columnMap = {
    id: 'ID',
    title: 'Title',
    firstName: 'First Name',
    lastName: 'Last Name',
    age: 'Age',
    fatherName: 'Father Name',
    height: 'Height',
    weight: 'Weight',
    emergencyNo: 'Emergency No',
    perStreet: 'Street',
    perCity: 'City',
    state: 'State',
    country: 'Country',
    perPincode: 'Pincode',
    currentLocation: 'Current Location',
    relPhone: 'Relative Phone',
    panNumber: 'PAN Number',
    email: 'Email'
  };

  // Pagination Logic
  const totalPages = Math.ceil(filteredPatients.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedPatients = filteredPatients.slice(startIndex, startIndex + pageSize);

  return (
    <div className="search-patients-container">
      <h2>All Persons</h2>

      <input
        type="text"
        placeholder="Search by any field"
        value={searchTerm}
        onChange={handleSearch}
        style={{ marginBottom: '12px', padding: '6px', width: '300px'  }}
      />

      <div style={{ marginBottom: '10px' }}>
        Show{' '}
        <select value={pageSize} onChange={(e) => setPageSize(parseInt(e.target.value))}>
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>{' '}
        entries
      </div>

      {filteredPatients.length === 0 ? (
        <p>No persons found.</p>
      ) : (
        <div className="table-wrapper" style={{ overflowX: 'auto' }}>
          <table border="10" cellPadding="6" cellSpacing="0">
            <thead>
              <tr>
                {Object.keys(columnMap).map((field) => (
                  <th
                    key={field}
                    onClick={() => handleSort(field)}
                    style={{ cursor: 'pointer' }}
                  >
                    {columnMap[field]}
                    {sortField === field ? (sortOrder === 'asc' ? ' 🔼' : ' 🔽') : ''}
                  </th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedPatients.map((p) => (
                <tr
                  key={p.id}
                  onDoubleClick={() => handleRowClick(p.id)}  // Navigate only on double click
                  style={{ cursor: 'pointer' }}
                >
                  {Object.keys(columnMap).map((field) => (
                    <td key={field}>{p[field]}</td>
                  ))}
                  <td>
                    <button
                      onClick={(e) => handleDelete(p.id, e)}
                      style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Controls */}
      <div
        style={{
          marginTop: '12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          Page {currentPage} of {totalPages}
        </div>
        <div>
          <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>
            ⏮ First
          </button>
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            ◀ Prev
          </button>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next ▶
          </button>
          <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages}>
            Last ⏭
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchPatients;
