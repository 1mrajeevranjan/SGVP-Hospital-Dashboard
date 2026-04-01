import React from 'react';
import './Schedule.css';
import { InfoOutlined, CalendarToday, MoreVert, MoreHoriz } from '@mui/icons-material';

const dates = [
  { day: 12, label: 'Mon' },
  { day: 13, label: 'Tue' },
  { day: 14, label: 'Wed' },
  { day: 15, label: 'Thu', active: true },
  { day: 16, label: 'Fri' },
  { day: 17, label: 'Sat' },
  { day: 18, label: 'Sun' },
];

const doctors = [
  { 
    id: 1, 
    name: 'Dr. Selena Gomez', 
    spec: 'Cardiologist', 
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=48&h=48&q=80' 
  },
  { 
    id: 2, 
    name: 'Dr. Steevan Nicholas', 
    spec: 'Neurology Specialist', 
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=48&h=48&q=80' 
  }
];

const Schedule = () => {
  return (
    <div className="schedule-panel">
      <div className="section-header">
        <div className="title-group">
          <div className="icon-blue-small"><CalendarToday fontSize="small" style={{ color: '#2B52FF' }} /></div>
          <h3>Schedule <InfoOutlined fontSize="small" className="info-icon" /></h3>
        </div>
        <div className="actions-group">
          <button className="icon-btn-small"><CalendarToday fontSize="small" /></button>
          <button className="icon-btn-small"><MoreVert fontSize="small" /></button>
        </div>
      </div>

      <div className="dates-row">
        {dates.map(date => (
          <div key={date.day} className={`date-pill ${date.active ? 'active' : ''}`}>
            <span className="dot"></span>
            <span className="day-num">{date.day}</span>
          </div>
        ))}
      </div>

      <div className="doctors-list">
        {doctors.map(doc => (
          <div key={doc.id} className="doctor-card">
            <div className="doc-info-wrapper">
              <img src={doc.img} alt={doc.name} className="doc-avatar" />
              <div className="doc-text">
                <h4>{doc.name}</h4>
                <p>{doc.spec}</p>
              </div>
            </div>
            <MoreHoriz className="doc-more" />
          </div>
        ))}
      </div>

      <div className="issue-found-card">
        <div className="issue-header">
          <h4>Issue Found <InfoOutlined fontSize="small" /></h4>
          <div className="action-circle">➔</div>
        </div>
        <div className="issue-tags">
          <span className="issue-tag">Osteoporosis</span>
          <span className="issue-tag">Bisphosphonate drugs</span>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
