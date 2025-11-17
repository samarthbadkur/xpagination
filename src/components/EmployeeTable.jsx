import React, { useState, useEffect } from 'react';

function EmployeeTable() {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [fetchError, setFetchError] = useState(false);
  const rowsPerPage = 10;

  useEffect(() => {
    fetch('https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('Fetch failed');
        }
        return response.json();
      })
      .then(data => setEmployees(data))
      .catch(() => {
        setFetchError(true);
        alert('failed to fetch data');
      });
  }, []);

  const totalPages = Math.ceil(employees.length / rowsPerPage);

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentEmployees = employees.slice(startIndex, endIndex);

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: '40px auto', background: '#fff', borderRadius: 8, padding: 20 }}>
      <h2 style={{ textAlign: "center" }}>Employee Data Table</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: '#009879', color: '#fff' }}>
          <tr>
            <th style={{ padding: 10 }}>ID</th>
            <th style={{ padding: 10 }}>Name</th>
            <th style={{ padding: 10 }}>Email</th>
            <th style={{ padding: 10 }}>Role</th>
          </tr>
        </thead>
        <tbody>
          {currentEmployees.map(emp => (
            <tr key={emp.id} style={{ borderBottom: '1px solid #ccc' }}>
              <td style={{ padding: 10 }}>{emp.id}</td>
              <td style={{ padding: 10 }}>{emp.name}</td>
              <td style={{ padding: 10 }}>{emp.email}</td>
              <td style={{ padding: 10 }}>{emp.role}</td>
            </tr>
          ))}
          {currentEmployees.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center', padding: 10 }}>
                {fetchError ? 'Failed to load data.' : 'Loading...'}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div style={{ marginTop: 20, textAlign: "center" }}>
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          style={{ padding: '8px 16px', marginRight: 12, cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
        >
          Previous
        </button>
        <span style={{ fontWeight: 'bold', margin: '0 12px' }}>{currentPage}</span>
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          style={{ padding: '8px 16px', marginLeft: 12, cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default EmployeeTable;
