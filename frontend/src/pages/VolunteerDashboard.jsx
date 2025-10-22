import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import './VolunteerDashboard.css'; // Shared styling for dashboards
// Demo data
const demoCases = [
  {
    _id: '1',
    citizen: { name: 'Ramesh Kumar' },
    symptoms: 'Bukhar aur khansi',
    status: 'New',
  },
  {
    _id: '2',
    citizen: { name: 'Sita Devi' },
    symptoms: 'Sar dard aur thakan',
    status: 'Resolved',
  },
  {
    _id: '3',
    citizen: { name: 'Amit Sharma' },
    symptoms: 'Pet dard aur ulti',
    status: 'New',
  },
  {
    _id: '4',
    citizen: { name: 'Pooja Singh' },
    symptoms: 'Tez bukhar',
    status: 'Referred',
  },
];

const VolunteerDashboard = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call delay
    const timer = setTimeout(() => {
      setCases(demoCases);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <div className="loading-spinner">Loading Volunteer Data...</div>;
  }

  const totalCases = cases.length;
  const newCases = cases.filter(c => c.status === 'New').length;
  const resolvedCases = cases.filter(c => c.status === 'Resolved').length;

  return (
    <div className="volunteer-dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <h1>SehatSaathi - Volunteer Panel</h1>
        <p>Manage your assigned patients and track your impact in the community.</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card gradient-blue">
          <h2>{totalCases}</h2>
          <p>Total Assigned Cases</p>
        </div>
        <div className="stat-card gradient-blue">
          <h2>{newCases}</h2>
          <p>New Cases</p>
        </div>
        <div className="stat-card gradient-blue">
          <h2>{resolvedCases}</h2>
          <p>Resolved Cases</p>
        </div>
      </div>

      {/* Assigned Cases Table */}
      <div className="cases-section">
        <h2>Assigned Patient Cases</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Symptoms</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cases.map((caseItem) => (
                <tr key={caseItem._id}>
                  <td>{caseItem.citizen?.name || "N/A"}</td>
                  <td>{caseItem.symptoms}</td>
                  <td>
                    <span className={`status-badge status-${caseItem.status.toLowerCase()}`}>
                      {caseItem.status}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;