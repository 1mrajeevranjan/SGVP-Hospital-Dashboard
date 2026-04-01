import React from 'react';
import './BodyAnalysis.css';
import { BarChart, Bar, ResponsiveContainer, LineChart, Line, Cell } from 'recharts';
import { MoreVert, CalendarToday, KeyboardArrowDown, InfoOutlined } from '@mui/icons-material';

const organData = {
  heart: [
    { title: 'Glucose Level', unit: 'ml', value: 127, goal: '125ml/day', type: 'bar', color: '#2B52FF', data: [{value: 20}, {value: 30}, {value: 45}, {value: 50}, {value: 65}, {value: 80}, {value: 100}, {value: 120}, {value: 90}, {value: 70}, {value: 55}, {value: 40}, {value: 25}, {value: 20}] },
    { title: 'Cholesterol Level', unit: 'mg', value: 164, goal: '160ml/day', type: 'line', color: '#2B52FF', data: [{value: 100}, {value: 120}, {value: 90}, {value: 140}, {value: 110}, {value: 150}, {value: 130}, {value: 160}, {value: 140}, {value: 164}, {value: 150}, {value: 170}] },
    { title: 'Paracetamol', unit: '%', value: 35, goal: '40%/day', type: 'stacked', color: '#2B52FF', data: [] }
  ],
  brain: [
    { title: 'Cognitive Load', unit: '%', value: 72, goal: '60%/day', type: 'line', color: '#2B52FF', data: [{value: 40}, {value: 45}, {value: 50}, {value: 65}, {value: 75}, {value: 70}, {value: 80}, {value: 85}, {value: 72}, {value: 65}, {value: 60}, {value: 55}] },
    { title: 'Serotonin Level', unit: 'ng', value: 105, goal: '100ng/day', type: 'bar', color: '#2B52FF', data: [{value: 80}, {value: 85}, {value: 90}, {value: 95}, {value: 110}, {value: 120}, {value: 130}, {value: 125}, {value: 110}, {value: 105}, {value: 95}, {value: 90}, {value: 85}, {value: 80}] },
    { title: 'Neural Stress', unit: '%', value: 28, goal: '<20%/day', type: 'stacked', color: '#2B52FF', data: [] }
  ],
  lungs: [
    { title: 'Tidal Volume', unit: 'ml', value: 502, goal: '500ml/br', type: 'line', color: '#2B52FF', data: [{value: 480}, {value: 490}, {value: 500}, {value: 510}, {value: 505}, {value: 495}, {value: 490}, {value: 500}, {value: 515}, {value: 502}, {value: 498}, {value: 490}] },
    { title: 'Oxygen Output', unit: 'L', value: 6.2, goal: '6.0L/min', type: 'bar', color: '#2B52FF', data: [{value: 5.5}, {value: 5.8}, {value: 6.0}, {value: 6.2}, {value: 6.5}, {value: 6.3}, {value: 6.1}, {value: 6.4}, {value: 6.6}, {value: 6.2}, {value: 6.0}, {value: 5.8}, {value: 5.5}, {value: 5.2}] },
    { title: 'Resp. Rate', unit: 'bpm', value: 14, goal: '12-16bpm', type: 'stacked', color: '#2B52FF', data: [] }
  ]
};

const BodyAnalysis = ({ selectedOrgan }) => {
  const cards = organData[selectedOrgan] || organData.heart;

  return (
    <div className="body-analysis">
      <div className="section-header">
        <div className="title-group">
          <div className="icon-blue"><span className="bar-icon">📊</span></div>
          <h2>{selectedOrgan.charAt(0).toUpperCase() + selectedOrgan.slice(1)} Analysis <InfoOutlined fontSize="small" className="info-icon" /></h2>
        </div>
        <div className="actions-group">
          <button className="dropdown-btn">
            <CalendarToday fontSize="small" /> Real Time <KeyboardArrowDown />
          </button>
          <button className="icon-btn-small">
            <MoreVert fontSize="small" />
          </button>
        </div>
      </div>

      <div className="analysis-cards">
        {cards.map((card, idx) => (
          <div key={idx} className="analysis-card">
            <div className="card-top">
              <h4>{card.title}</h4>
              <span className="badge">Detail</span>
            </div>
            <div className="card-middle">
              <span className="goal-text">Your Set Goal</span>
              <span className="goal-value">{card.goal}</span>
            </div>
            <div className="card-bottom">
              <div className="big-value">
                {card.value}<span className="unit">{card.unit}</span>
              </div>
              <div className="chart-container">
                {card.type === 'bar' && (
                  <ResponsiveContainer width="100%" height={40}>
                    <BarChart data={card.data} barSize={4}>
                      <Bar dataKey="value" radius={[2, 2, 2, 2]}>
                        {card.data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === Math.floor(card.data.length / 2) ? '#2B52FF' : '#E0E5F2'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
                {card.type === 'line' && (
                  <ResponsiveContainer width="100%" height={40}>
                    <LineChart data={card.data}>
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#2B52FF" 
                        strokeWidth={3} 
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}
                {card.type === 'stacked' && (
                  <div className="chart-container paracetamol-chart">
                    <span className="trend-text">more than<br/>last week</span>
                    <div className="stacked-bars">
                      <div className="bar-column">
                        <div className="bar-fill pale" style={{ height: '70%' }}></div>
                      </div>
                      <div className="bar-column">
                        <div className="bar-fill solid" style={{ height: '40%' }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BodyAnalysis;
