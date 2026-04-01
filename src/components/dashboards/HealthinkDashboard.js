import React, { useState } from 'react';
import OrganViewer from '../widgets/OrganViewer';
import BodyAnalysis from '../widgets/BodyAnalysis';
import MedicationList from '../widgets/MedicationList';
import Schedule from '../widgets/Schedule';

import './HealthinkDashboard.css';

const HealthinkDashboard = () => {
  const [selectedOrgan, setSelectedOrgan] = useState('heart');

  return (
    <div className="healthink-dashboard">
      <div className="dashboard-header">
          <div className="welcome-text">
            <h1>Good Morning, Abraham</h1>
            <p>You have 3 appointment today</p>
          </div>
          <div className="date-filters">
            <div className="filter-pill">
              <span className="icon">📅</span> 25 Nov 2024 <span className="arrow">⌄</span>
            </div>
            <div className="filter-pill">
              <span className="icon">⏱</span> 24H <span className="arrow">⌄</span>
            </div>
            <button className="btn-primary">Weekly</button>
            <button className="btn-icon">➔</button>
          </div>
        </div>

        <div className="dashboard-grid">
          {/* Left Column - 3D Organ Viewer */}
          <div className="grid-left">
            <OrganViewer selectedOrgan={selectedOrgan} onSelectOrgan={setSelectedOrgan} />
          </div>

          {/* Right Column - Stats, Meds, Schedule */}
          <div className="grid-right">
            <div className="top-row">
              <BodyAnalysis selectedOrgan={selectedOrgan} />
            </div>
            <div className="bottom-row">
              <div className="bottom-left">
                <MedicationList />
              </div>
              <div className="bottom-right">
                <Schedule />
              </div>
            </div>
          </div>
      </div>
    </div>
  );
};

export default HealthinkDashboard;
