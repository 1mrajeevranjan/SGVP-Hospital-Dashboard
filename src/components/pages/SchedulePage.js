import React, { useState } from 'react';
import './SchedulePage.css';
import { 
  ChevronLeft, 
  ChevronRight, 
  MoreHoriz, 
  Add,
  PersonOutline, 
  AccessTime
} from '@mui/icons-material';

const SchedulePage = () => {
  const [activeView, setActiveView] = useState('Day');

  const appointments = [
    { id: 1, time: '09:30 AM', patient: 'Lucas Scott', type: 'Heart Checkup', status: 'Confirmed', duration: '45m' },
    { id: 2, time: '11:00 AM', patient: 'Sophie Adams', type: 'Neural Sensitivity', status: 'Pending', duration: '1h' },
    { id: 3, time: '02:30 PM', patient: 'Jordan Miller', type: 'Lung Capacity Test', status: 'Confirmed', duration: '30m' },
    { id: 4, time: '04:00 PM', patient: 'Emma Watson', type: 'General Consultation', status: 'Done', duration: '45m' }
  ];

  const timeSlots = [
    '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const calendarDays = [
    { num: 12, label: 'Mo' }, { num: 13, label: 'Tu' }, { num: 14, label: 'We' }, 
    { num: 15, label: 'Th', active: true }, { num: 16, label: 'Fr' }, { num: 17, label: 'Sa' }, { num: 18, label: 'Su' },
    { num: 19, label: 'Mo' }, { num: 20, label: 'Tu' }, { num: 21, label: 'We' }, { num: 22, label: 'Th' },
    { num: 23, label: 'Fr' }, { num: 24, label: 'Sa' }, { num: 25, label: 'Su' }
  ];

  return (
    <div className="schedule-page">
      <div className="schedule-header">
        <div className="welcome-text">
          <h1>Clinic Schedule</h1>
          <p>You have 8 appointments scheduled for today.</p>
        </div>
        
        <div className="schedule-controls">
          <div className="view-switcher">
            {['Day', 'Week', 'Month'].map(view => (
              <button 
                key={view} 
                className={`view-btn ${activeView === view ? 'active' : ''}`}
                onClick={() => setActiveView(view)}
              >
                {view}
              </button>
            ))}
          </div>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Add fontSize="small" /> New Appointment
          </button>
        </div>
      </div>

      <div className="schedule-grid">
        {/* Timeline Section */}
        <div className="timeline-container">
          <div className="timeline-header">
            <h3>{activeView} View - Nov 25, 2024</h3>
            <div className="timeline-actions">
              <button className="btn-icon">
                <ChevronLeft />
              </button>
              <button className="btn-icon">
                <ChevronRight />
              </button>
            </div>
          </div>

          <div className="time-slots">
            {timeSlots.map(time => (
              <div key={time} className="time-slot">
                <div className="time-label">{time}</div>
                <div className="appointment-area">
                  {appointments
                    .filter(appt => appt.time.split(':')[0] === time.split(':')[0])
                    .map(appt => (
                      <div key={appt.id} className="appt-card">
                        <div className="appt-info">
                          <h4>{appt.patient}</h4>
                          <div className="appt-details">
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <PersonOutline fontSize="inherit" /> {appt.type}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <AccessTime fontSize="inherit" /> {appt.duration}
                            </span>
                          </div>
                        </div>
                        <div className={`status-badge ${appt.status.toLowerCase()}`}>
                          {appt.status}
                        </div>
                        <button className="btn-icon" style={{ width: '32px', height: '32px', border: 'none' }}>
                          <MoreHoriz fontSize="small" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Section */}
        <div className="schedule-sidebar">
          <div className="mini-calendar">
            <div className="calendar-header">
              <span style={{ fontWeight: 700 }}>November 2024</span>
              <div style={{ display: 'flex', gap: '4px' }}>
                <button className="btn-icon" style={{ width: '28px', height: '28px' }}><ChevronLeft fontSize="small" /></button>
                <button className="btn-icon" style={{ width: '28px', height: '28px' }}><ChevronRight fontSize="small" /></button>
              </div>
            </div>
            
            <div className="calendar-days">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => (
                <div key={d} className="day-label">{d}</div>
              ))}
              {calendarDays.map((day, idx) => (
                <div 
                  key={idx} 
                  className={`day-cell ${day.active ? 'active' : ''}`}
                >
                  {day.num}
                </div>
              ))}
            </div>
          </div>

          <div className="stats-card">
            <h4>Quick Statistics</h4>
            <div className="stat-row">
              <span className="stat-label">Total Appointments</span>
              <span className="stat-value">124</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Completed Today</span>
              <span className="stat-value">42</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Critical Cases</span>
              <span className="stat-value">03</span>
            </div>
          </div>

          <div className="next-patient-card" style={{ 
            background: 'white', 
            borderRadius: '24px', 
            padding: '24px', 
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-color)'
          }}>
            <h4 style={{ margin: '0 0 16px 0', fontSize: '15px' }}>Next Patient</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=48&h=48&q=80" 
                alt="Patient" 
                style={{ width: '48px', height: '48px', borderRadius: '12px', objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>Sophie Adams</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Scheduled for 11:00 AM</div>
              </div>
            </div>
            <button className="btn-primary" style={{ width: '100%', marginTop: '20px', padding: '10px' }}>
              View Case Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulePage;
