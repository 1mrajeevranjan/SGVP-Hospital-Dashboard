import React, { useState } from 'react';
import './HistoryPage.css';
import { 
  Search, 
  MoreHoriz, 
  FilterList, 
  FileDownload,
  TrendingUp,
  ShowChart
} from '@mui/icons-material';

const HistoryPage = () => {
  const [selectedRecord, setSelectedRecord] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const records = [
    { id: 1, patientId: 'P-1024', name: 'Lucas Scott', date: 'Oct 24, 2024', diagnosis: 'Arrythmia Follow-up', status: 'Stable', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=64&h=64&q=80' },
    { id: 2, patientId: 'P-1025', name: 'Sophie Adams', date: 'Oct 22, 2024', diagnosis: 'Neural Sensitivity', status: 'Critical', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=64&h=64&q=80' },
    { id: 3, patientId: 'P-1026', name: 'Jordan Miller', date: 'Oct 20, 2024', diagnosis: 'Lung Capacity Test', status: 'Stable', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64&q=80' },
    { id: 4, patientId: 'P-1027', name: 'Emma Watson', date: 'Oct 18, 2024', diagnosis: 'Hypertension', status: 'Normal', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=64&h=64&q=80' },
    { id: 5, patientId: 'P-1028', name: 'Chris Evans', date: 'Oct 15, 2024', diagnosis: 'Post-Op Recovery', status: 'Stable', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=64&h=64&q=80' }
  ];

  const selectedPatient = records.find(r => r.id === selectedRecord);

  const stats = [
    { label: 'Glucose Stability', value: '82%', color: '#2B52FF' },
    { label: 'Cholesterol Trend', value: '64%', color: '#FF3B30' },
    { label: 'Neural Activity', value: '94%', color: '#34C759' }
  ];

  return (
    <div className="history-page">
      <div className="history-header">
        <div className="welcome-text">
          <h1>Case History</h1>
          <p>Review and manage historical patient consultations.</p>
        </div>
        <div className="header-actions">
          <div className="search-bar">
            <Search fontSize="small" />
            <input 
              type="text" 
              placeholder="Search by name or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-icon"><FilterList /></button>
          <button className="btn-primary">
            <FileDownload fontSize="small" /> Export Data
          </button>
        </div>
      </div>

      <div className="history-grid">
        <div className="records-container">
          <div className="table-header">
            <div>Patient ID</div>
            <div>Full Name</div>
            <div>Last Session</div>
            <div>Diagnosis</div>
            <div>Status</div>
            <div></div>
          </div>
          
          <div className="records-list">
            {records.map(record => (
              <div 
                key={record.id} 
                className={`record-row ${selectedRecord === record.id ? 'active' : ''}`}
                onClick={() => setSelectedRecord(record.id)}
              >
                <div className="patient-id">{record.patientId}</div>
                <div className="patient-info">
                  <img src={record.avatar} alt={record.name} style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                  <h5>{record.name}</h5>
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{record.date}</div>
                <div className="diagnosis-tag">{record.diagnosis}</div>
                <div className="status-indicator">
                  <span className={`dot ${record.status.toLowerCase()}`}></span>
                  {record.status}
                </div>
                <div style={{ color: 'var(--text-muted)' }}><MoreHoriz /></div>
              </div>
            ))}
          </div>
        </div>

        <div className="history-detail">
          {selectedPatient && (
            <>
              <div className="patient-profile-brief">
                <img src={selectedPatient.avatar} alt={selectedPatient.name} />
                <h3>{selectedPatient.name}</h3>
                <p>ID: {selectedPatient.patientId} • Male • 32 Years</p>
              </div>

              <div className="snapshot-card">
                <div className="snapshot-header">
                  <h4>Diagnostic Snapshot</h4>
                  <TrendingUp fontSize="small" style={{ color: 'var(--primary)' }} />
                </div>
                
                {stats.map((stat, idx) => (
                  <div key={idx} className="mini-chart-item">
                    <div className="mini-chart-label">
                      <span>{stat.label}</span>
                      <span style={{ color: stat.color }}>{stat.value}</span>
                    </div>
                    <div className="mini-progress-bar">
                      <div 
                        className="mini-progress-fill" 
                        style={{ width: stat.value, background: stat.color }}
                      ></div>
                    </div>
                  </div>
                ))}

                <div style={{ 
                  marginTop: '24px', 
                  padding: '16px', 
                  background: '#f0f3ff', 
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <ShowChart style={{ color: 'var(--primary)' }} />
                  <div style={{ fontSize: '13px', lineHeight: '1.4' }}>
                    <strong>AI Prognosis:</strong> Patient shows 12% improvement in neural recovery.
                  </div>
                </div>
              </div>

              <div className="snapshot-card">
                <h4 style={{ margin: '0 0 16px 0', fontSize: '16px' }}>Recent Notes</h4>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                  "Patient reported mild fatigue after physical therapy sessions. Glucose levels remained stable. No immediate changes to medication plan recommended."
                </div>
                <button style={{ 
                  marginTop: '16px', 
                  background: 'none', 
                  border: 'none', 
                  color: 'var(--primary)', 
                  fontWeight: 600, 
                  cursor: 'pointer',
                  fontSize: '13px',
                  padding: 0
                }}>
                  Read Full History
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
