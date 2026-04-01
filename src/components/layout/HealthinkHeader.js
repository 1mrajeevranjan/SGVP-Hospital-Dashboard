import React, { useState } from 'react';
import './HealthinkHeader.css';
import { 
  NotificationsNone, SettingsOutlined, KeyboardArrowDown, Search, 
  Logout, Person, AccountTree, Security 
} from '@mui/icons-material';
import { Menu, MenuItem, ListItemIcon, Divider, Badge } from '@mui/material';
import { NavLink } from 'react-router-dom';

const HealthinkHeader = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Menu anchors
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const [notifAnchorEl, setNotifAnchorEl] = useState(null);
  const [settingsAnchorEl, setSettingsAnchorEl] = useState(null);

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter') {
      console.log('Searching for:', searchQuery);
      // Implement actual search logic here
    }
  };

  const navItems = [
    { id: 'dashboard', path: '/', label: 'Dashboard', icon: '⌂' },
    { id: 'schedule', path: '/schedule', label: 'Schedule', icon: '' },
    { id: 'history', path: '/history', label: 'History', icon: '' },
    { id: 'activity', path: '/activity', label: 'Activity', icon: '' }
  ];

  return (
    <header className="healthink-header">
      <div className="header-left">
        <nav className="header-nav">
          {navItems.map((item) => (
            <NavLink 
              key={item.id}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              {item.icon && <span className="icon">{item.icon}</span>} {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="header-right">
        <div className={`search-bar ${searchQuery ? 'has-text' : ''}`}>
          <Search className="search-icon" />
          <input 
            type="text" 
            placeholder="Search patient, doctor, or keyword..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchSubmit}
          />
        </div>
        
        <div className="icon-group">
          <button 
            className="icon-btn" 
            onClick={(e) => setNotifAnchorEl(e.currentTarget)}
          >
            <Badge color="error" variant="dot">
              <NotificationsNone />
            </Badge>
          </button>
          
          <button 
            className="icon-btn"
            onClick={(e) => setSettingsAnchorEl(e.currentTarget)}
          >
            <SettingsOutlined />
          </button>
        </div>

        <div className="profile-section" onClick={(e) => setProfileAnchorEl(e.currentTarget)}>
          <img 
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=64&h=64&q=80" 
            alt="Abraham Smith" 
            className="profile-pic"
          />
          <div className="profile-info">
            <span className="profile-name">Abraham Smith</span>
            <span className="profile-role">Therapist</span>
          </div>
          <KeyboardArrowDown className="profile-arrow" />
        </div>

        {/* Profile Menu */}
        <Menu
          anchorEl={profileAnchorEl}
          open={Boolean(profileAnchorEl)}
          onClose={() => setProfileAnchorEl(null)}
          PaperProps={{
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.1))',
              mt: 1.5,
              minWidth: 200,
              borderRadius: '12px',
              fontFamily: 'Inter, sans-serif'
            },
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <MenuItem onClick={() => setProfileAnchorEl(null)}>
            <ListItemIcon><Person fontSize="small" /></ListItemIcon> My Profile
          </MenuItem>
          <MenuItem onClick={() => setProfileAnchorEl(null)}>
            <ListItemIcon><AccountTree fontSize="small" /></ListItemIcon> Departments
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => setProfileAnchorEl(null)}>
            <ListItemIcon><Logout fontSize="small" color="error" /></ListItemIcon> 
            <span style={{ color: '#d32f2f' }}>Logout</span>
          </MenuItem>
        </Menu>

        {/* Notifications Menu */}
        <Menu
          anchorEl={notifAnchorEl}
          open={Boolean(notifAnchorEl)}
          onClose={() => setNotifAnchorEl(null)}
          PaperProps={{
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.1))',
              mt: 1.5,
              minWidth: 280,
              borderRadius: '12px',
              fontFamily: 'Inter, sans-serif'
            },
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <MenuItem onClick={() => setNotifAnchorEl(null)}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <strong>New Patient Assigned</strong>
              <span style={{ fontSize: '12px', color: '#8E95A0' }}>Dr. Gomez transferred a case.</span>
            </div>
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => setNotifAnchorEl(null)}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <strong>ICU Alert</strong>
              <span style={{ fontSize: '12px', color: '#8E95A0' }}>Bed 4 needs immediate attention.</span>
            </div>
          </MenuItem>
        </Menu>

        {/* Settings Menu */}
        <Menu
          anchorEl={settingsAnchorEl}
          open={Boolean(settingsAnchorEl)}
          onClose={() => setSettingsAnchorEl(null)}
          PaperProps={{
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.1))',
              mt: 1.5,
              minWidth: 200,
              borderRadius: '12px',
              fontFamily: 'Inter, sans-serif'
            },
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <MenuItem onClick={() => setSettingsAnchorEl(null)}>
            <ListItemIcon><SettingsOutlined fontSize="small" /></ListItemIcon> App Preferences
          </MenuItem>
          <MenuItem onClick={() => setSettingsAnchorEl(null)}>
            <ListItemIcon><Security fontSize="small" /></ListItemIcon> Security
          </MenuItem>
        </Menu>

      </div>
    </header>
  );
};

export default HealthinkHeader;

