// In the provided implementation, there is no need to manually set a currentEmployees state variable every time you click "Next" or "Previous". Instead, the displayed employees are calculated dynamically based on the current page number.

// Why setCurrentEmployees Is Not Needed
// The code keeps all employees in a single array (employees) via state.

// It keeps only the current page number (currentPage) via state.

// When "Next" or "Previous" is clicked, it updates only the page (using setCurrentPage).

// The displayed rows (currentEmployees) are always freshly sliced from the main array according to the page, using:

// js
// const startIndex = (currentPage - 1) * rowsPerPage;
// const endIndex = startIndex + rowsPerPage;
// const currentEmployees = employees.slice(startIndex, endIndex);
// When you change the page, the component re-runs and currentEmployees recalculates automatically for the new page, showing the correct employee list.

// Why This Is Better
// Less state to manage: Only the actual needed data stays in state; derived data is computed every render.​

// Avoids bugs: No risk of stale data if both main employee list and page change at once.

// Declarative React approach: React's best practices recommend computing display data as needed, rather than holding redundant state for slices.

// What Would Happen If You Used setCurrentEmployees
// You'd need to track two states and ensure both are always kept in sync (main data and slice).

// Data might sometimes get out of date if you forget to recalculate the slice after every relevant change.

// No, the fetch API call does not get called again when the page changes and the component re-renders in the provided code.​

// How It Works
// In React, the useEffect hook is used to perform side effects like data fetching.

// In the sample code, the fetch is inside a useEffect with an empty dependency array [].

// This means the fetch is executed only once, on the initial mount of the component—not on every re-render.

// Why Page Changes Don’t Trigger Fetch
// Changing the page number (setCurrentPage) triggers a re-render, but does not re-run the fetch because the dependencies for useEffect have not changed.

// useEffect(() => { ... }, []) will only run again if the component unmounts and mounts again, or if its dependency array changes (which is empty here).

// Best Practice
// Always use the empty dependency array when you want to fetch data only once upon initial load.​

// Triggering fetch on every render (e.g., without a dependency array) can lead to excessive and unnecessary API calls and poor performance.​

// Summary:
// The fetch call runs only once when the component mounts, even if the page changes and the component re-renders. The re-render only updates which employees are displayed, using data already loaded in state.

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
