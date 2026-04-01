import React from 'react';
import './ActivityPage.css';
import { 
  Science, 
  AssignmentTurnedIn, 
  Warning, 
  PersonAdd,
  ExitToApp,
  Hotel,
  MedicalInformation
} from '@mui/icons-material';

const ActivityPage = () => {
  const events = [
    { 
      id: 1, 
      time: '10:45 AM', 
      type: 'Admission', 
      title: 'New Patient Admission', 
      desc: 'Patient P-1029 (James Bond) admitted to ICU for monitoring.',
      icon: <PersonAdd fontSize="small" />,
      tag: 'Admission'
    },
    { 
      id: 2, 
      time: '09:15 AM', 
      type: 'Lab', 
      title: 'Lab Report Ready', 
      desc: 'Heart Analysis report for Sophie Adams (P-1025) is now available for review.',
      icon: <Science fontSize="small" />,
      tag: 'Diagnostics'
    },
    { 
      id: 3, 
      time: '08:30 AM', 
      type: 'Surgery', 
      title: 'Surgery Completed', 
      desc: 'Dr. House completed appendectomy on Patient P-0892. Patient moved to recovery room.',
      icon: <MedicalInformation fontSize="small" />,
      tag: 'Critical'
    },
    { 
      id: 4, 
      time: '07:50 AM', 
      type: 'Discharge', 
      title: 'Patient Discharged', 
      desc: 'Patient P-0761 (Sarah Jenkins) was discharged and medication sent to pharmacy.',
      icon: <ExitToApp fontSize="small" />,
      tag: 'Discharge'
    },
    { 
      id: 5, 
      time: 'Yesterday, 06:15 PM', 
      type: 'Alert', 
      title: 'Low Stock Alert', 
      desc: 'Pharmacy reported low level of Paracetamol 500mg. Ordering triggered automatically.',
      icon: <Warning fontSize="small" />,
      tag: 'Inventory'
    }
  ];

  const summaries = [
    { title: 'Total Patients', value: '184', change: '+12%', icon: <Hotel />, color: 'blue' },
    { title: 'Recovered Today', value: '32', change: '+5%', icon: <AssignmentTurnedIn />, color: 'green' },
    { title: 'New Cases', value: '08', change: '-2%', icon: <MedicalInformation />, color: 'orange' },
    { title: 'Critical Alerts', value: '02', change: 'Stable', icon: <Warning />, color: 'red' }
  ];

  return (
    <div className="activity-page">
      <div className="activity-header">
        <div className="welcome-text">
          <h1>Clinical Activity Hub</h1>
          <p>Real-time overview of clinic-wide events and metrics.</p>
        </div>
      </div>

      <div className="activity-summary-row">
        {summaries.map((s, idx) => (
          <div key={idx} className="summary-card">
            <div className={`summary-icon ${s.color}`}>{s.icon}</div>
            <div className="summary-text">
              <p>{s.title}</p>
              <h3>{s.value}</h3>
              <span style={{ fontSize: '12px', color: s.color === 'red' ? '#FF3B30' : '#34C759', fontWeight: 600 }}>
                {s.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="feed-container">
        <div className="feed-header">
          <h2>Recent Activity Feed</h2>
          <button className="view-btn active">Filter All</button>
        </div>

        <div className="timeline">
          {events.map((event, idx) => (
            <div key={idx} className="timeline-event">
              <div className="event-dot"></div>
              <div className="event-time">{event.time}</div>
              <div className="event-card">
                <div className="event-icon">{event.icon}</div>
                <div className="event-content">
                  <h4>{event.title}</h4>
                  <p>{event.desc}</p>
                  <div className="event-meta">
                    <span style={{ 
                      padding: '4px 10px', 
                      background: 'rgba(0,0,0,0.05)', 
                      borderRadius: '12px', 
                      fontWeight: 600
                    }}>
                      {event.tag}
                    </span>
                    <span style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}>
                      View Details
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivityPage;
