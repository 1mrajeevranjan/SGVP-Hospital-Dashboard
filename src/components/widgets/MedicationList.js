import React from 'react';
import './MedicationList.css';
import { InfoOutlined, CalendarToday, MoreVert } from '@mui/icons-material';

const medications = [
  { id: 1, name: 'Hydration Therapy', desc: 'Revitalize, Rehydrate, and Refresh Your Body', icon: '💊', color: '#FFB84D' },
  { id: 2, name: 'Heart Wellness', desc: 'Strengthen Your Cardiovascular Health', icon: '🫀', color: '#FF4D4D' },
  { id: 3, name: 'Neuro Vitality', desc: 'Optimize Your Cognitive Performance', icon: '🧠', color: '#2B52FF', active: true },
  { id: 4, name: 'Vital Energy Pack', desc: 'Boost Your Energy Levels to Power the Day', icon: '⚡', color: '#FFD700' },
  { id: 5, name: 'Total Health Essentials', desc: 'Balance for Your Entire Body', icon: '🌿', color: '#4CAF50' }
];

const MedicationList = () => {
  return (
    <div className="medication-list">
      <div className="section-header">
        <div className="title-group">
          <div className="icon-blue-small">💊</div>
          <h3>Medication List <InfoOutlined fontSize="small" className="info-icon" /></h3>
        </div>
        <div className="actions-group">
          <button className="icon-btn-small"><CalendarToday fontSize="small" /></button>
          <button className="icon-btn-small"><MoreVert fontSize="small" /></button>
        </div>
      </div>

      <div className="meds-container">
        {medications.map(med => (
          <div key={med.id} className={`med-item ${med.active ? 'active' : ''}`}>
            <div className="med-icon" style={{ background: med.active ? 'rgba(255,255,255,0.2)' : `${med.color}20` }}>
              <span role="img" aria-label={med.name}>{med.icon}</span>
            </div>
            <div className="med-info">
              <h4>{med.name}</h4>
              <p>{med.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicationList;
