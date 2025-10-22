import React, { useState, useEffect } from 'react';
import './ImpactDashboard.css'; // Iske liye CSS file banayenge

// Hackathon ke liye dummy data. Asli project me yeh API se aayega.
const mockStats = {
  citizensHelped: 1250,
  sessionsConducted: 85,
  urgentCasesReferred: 78,
  hospitalVisitReduction: 15, // Percentage
};

const mockVillageData = [
  { id: 1, name: 'Rampur', casesResolved: 150, urgentReferrals: 12, healthScore: 85 },
  { id: 2, name: 'Govindpur', casesResolved: 95, urgentReferrals: 8, healthScore: 78 },
  { id: 3, name: 'Sitapur', casesResolved: 210, urgentReferrals: 21, healthScore: 91 },
  { id: 4, name: 'Madhopur', casesResolved: 70, urgentReferrals: 5, healthScore: 72 },
];

const ImpactDashboard = () => {
  const [stats, setStats] = useState({});
  const [villageData, setVillageData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Yeh useEffect data fetch karne ki simulation karega
  useEffect(() => {
    // 1 second ka delay taaki loading state dikhe
    const timer = setTimeout(() => {
      setStats(mockStats);
      setVillageData(mockVillageData);
      setLoading(false);
    }, 1000);

    // Cleanup function
    return () => clearTimeout(timer);
  }, []); // [] ka matlab hai ki yeh effect sirf ek baar chalega

  if (loading) {
    return <div className="loading-spinner">Loading Impact Data...</div>;
  }

  return (
    <div className="impact-dashboard-container">
      <div className="dashboard-header">
        <h1>SehatSaathi - Hamara Prabhav (Our Impact)</h1>
        <p>Real-time data showing our progress in rural healthcare.</p>
      </div>

      {/* Data Widgets Grid */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <span className="stat-icon">👥</span>
          <h2>{stats.citizensHelped.toLocaleString('en-IN')}</h2>
          <p>Citizens Helped</p>
        </div>
        <div className="stat-card green">
          <span className="stat-icon">💉</span>
          <h2>{stats.sessionsConducted}</h2>
          <p>Health Awareness Sessions</p>
        </div>
        <div className="stat-card red">
          <span className="stat-icon">🚑</span>
          <h2>{stats.urgentCasesReferred}</h2>
          <p>Urgent Cases Referred</p>
        </div>
        <div className="stat-card yellow">
          <span className="stat-icon">📈</span>
          <h2>{stats.hospitalVisitReduction}%</h2>
          <p>Reduction in Unnecessary Hospital Visits</p>
        </div>
      </div>

      {/* Village-wise Health Stats Section */}
      <div className="village-stats-section">
        <h2>Village-wise Health Statistics</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Village Name</th>
                <th>Cases Resolved</th>
                <th>Urgent Referrals</th>
                <th>Health Score (out of 100)</th>
              </tr>
            </thead>
            <tbody>
              {villageData.map((village) => (
                <tr key={village.id}>
                  <td>{village.name}</td>
                  <td>{village.casesResolved}</td>
                  <td>{village.urgentReferrals}</td>
                  <td>
                    <div className="health-score-bar-container">
                      <div 
                        className="health-score-bar" 
                        style={{ width: `${village.healthScore}%` }}
                      >
                        {village.healthScore}
                      </div>
                    </div>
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

export default ImpactDashboard;