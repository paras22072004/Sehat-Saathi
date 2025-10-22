import React, { useState, useEffect } from 'react';
import './Doctor.css';

const mockStats = {
  totalPatients: 3,
  referredCases: 3,
  resolvedCases: 2,
  pendingFollowUps: 2
};

const mockCases = [
  { id: 1, name: 'Ram Kumar', symptoms: 'Fever, Cough', severity: 'High', volunteerNote: 'Needs urgent checkup' },
  { id: 2, name: 'Sita Devi', symptoms: 'Headache', severity: 'Medium', volunteerNote: '' },
  { id: 3, name: 'Amit Sharma', symptoms: 'Stomach pain', severity: 'Low', volunteerNote: 'Monitor for 2 days' },

];

const mockFollowUps = [
  { id: 1, patient: 'Ramesh Yadav', date: '2025-10-18', note: 'Check blood pressure' },
  { id: 2, patient: 'Anjali Gupta', date: '2025-10-19', note: 'Follow-up on medication' },
];

const DoctorDashboard = () => {
  const [stats, setStats] = useState({});
  const [cases, setCases] = useState([]);
  const [followUps, setFollowUps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setStats(mockStats);
      setCases(mockCases);
      setFollowUps(mockFollowUps);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <div className="loading-spinner">Loading Dashboard...</div>;
  }

  return (
    <div className="doctor-dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <h1>Doctor Portal</h1>
        <p>Manage your patients, track cases, and monitor health stats efficiently.</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card gradient-blue">
          <span className="stat-icon">👥</span>
          <h2>{stats.totalPatients}</h2>
          <p>Total Patients</p>
        </div>
        <div className="stat-card gradient-blue">
          <span className="stat-icon">🚑</span>
          <h2>{stats.referredCases}</h2>
          <p>Cases Referred</p>
        </div>
        <div className="stat-card gradient-blue">
          <span className="stat-icon">✅</span>
          <h2>{stats.resolvedCases}</h2>
          <p>Cases Resolved</p>
        </div>
        <div className="stat-card gradient-blue">
          <span className="stat-icon">⏳</span>
          <h2>{stats.pendingFollowUps}</h2>
          <p>Pending Follow-ups</p>
        </div>
       
      </div>

      {/* Referred Cases Table */}
      <div className="cases-section">
        <h2>Referred Patient Cases</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Symptoms</th>
                <th>Severity</th>
                <th>Volunteer Note</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cases.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.symptoms}</td>
                  <td>
                    <span className={`severity-badge severity-${c.severity.toLowerCase()}`}>{c.severity}</span>
                  </td>
                  <td>{c.volunteerNote || 'N/A'}</td>
                  <td>
                    <button className="action-btn">Mark Treated</button>
                    <button className="action-btn refer">Refer Further</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upcoming Follow-ups */}
      <div className="followups-section">
        <h2>Upcoming Follow-ups</h2>
        <div className="followup-cards">
          {followUps.map((f) => (
            <div key={f.id} className="followup-card">
              <h3>{f.patient}</h3>
              <p>Date: {f.date}</p>
              <p>Note: {f.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;