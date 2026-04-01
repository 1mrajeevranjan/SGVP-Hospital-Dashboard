import React from 'react';
import './OrganViewer.css';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { ZoomIn, ZoomOut, OpenInFull, Favorite, Psychology, Air } from '@mui/icons-material';

const organConfig = {
  heart: {
    name: 'Heart Rate',
    unit: 'bpm',
    value: 120,
    icon: <Favorite fontSize="small" style={{ color: '#2B52FF' }} />,
    color: '#2B52FF',
    image: '/images/heart_color.png',
    data: [
      { time: '1', value: 65 }, { time: '2', value: 59 }, { time: '3', value: 80 },
      { time: '4', value: 81 }, { time: '5', value: 56 }, { time: '6', value: 55 },
      { time: '7', value: 40 }, { time: '8', value: 70 }, { time: '9', value: 120 },
    ]
  },
  brain: {
    name: 'Neural Activity',
    unit: 'Hz',
    value: 45,
    icon: <Psychology fontSize="small" style={{ color: '#2B52FF' }} />,
    color: '#2B52FF',
    image: '/images/brain_color.png',
    data: [
      { time: '1', value: 30 }, { time: '2', value: 35 }, { time: '3', value: 32 },
      { time: '4', value: 48 }, { time: '5', value: 55 }, { time: '6', value: 42 },
      { time: '7', value: 38 }, { time: '8', value: 50 }, { time: '9', value: 45 },
    ]
  },
  lungs: {
    name: 'Oxygen Sat.',
    unit: '%',
    value: 98,
    icon: <Air fontSize="small" style={{ color: '#2B52FF' }} />,
    color: '#2B52FF',
    image: '/images/lungs_color.png',
    data: [
      { time: '1', value: 96 }, { time: '2', value: 97 }, { time: '3', value: 98 },
      { time: '4', value: 97 }, { time: '5', value: 98 }, { time: '6', value: 96 },
      { time: '7', value: 98 }, { time: '8', value: 99 }, { time: '9', value: 98 },
    ]
  }
};

const OrganViewer = ({ selectedOrgan, onSelectOrgan }) => {
  const config = organConfig[selectedOrgan];

  return (
    <div className="organ-viewer">
      
      {/* Zoom Controls */}
      <div className="zoom-controls">
        <button className="zoom-btn"><ZoomIn fontSize="small" /></button>
        <button className="zoom-btn active"><OpenInFull fontSize="small" /></button>
        <button className="zoom-btn"><ZoomOut fontSize="small" /></button>
      </div>

      {/* Main 3D Display */}
      <div className="main-display">
        <img src={config.image} alt={`3D ${selectedOrgan}`} className="organ-image" />
        
        {/* Hotspots */}
        <div className="hotspot hotspot-1"></div>
        <div className="hotspot hotspot-2"></div>
      </div>

      {/* Floating Widget */}
      <div className="heart-rate-widget">
        <div className="widget-header">
          <div className="widget-title">
            <div className="icon-bg">
              {config.icon}
            </div>
            <span>{config.name}</span>
          </div>
          <span className="dots">⋮</span>
        </div>
        <div className="widget-value">
          <span className="label">STAT</span>
          <span className="value">{config.value}<span className="unit">{config.unit}</span></span>
        </div>
        <div className="widget-chart">
          <ResponsiveContainer width="100%" height={60}>
            <AreaChart data={config.data}>
              <defs>
                <linearGradient id={`gradient-${selectedOrgan}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={config.color} stopOpacity={0.2}/>
                  <stop offset="95%" stopColor={config.color} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke={config.color} 
                strokeWidth={2}
                fillOpacity={1} 
                fill={`url(#gradient-${selectedOrgan})`} 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="thumbnails">
        {Object.keys(organConfig).map(organ => (
          <div 
            key={organ}
            className={`thumbnail ${selectedOrgan === organ ? 'active' : 'inactive'}`}
            onClick={() => onSelectOrgan(organ)}
          >
            <img src={organConfig[organ].image} alt={organ} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrganViewer;
