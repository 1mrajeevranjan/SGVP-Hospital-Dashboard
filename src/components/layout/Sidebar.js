import React from 'react';
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
} from '@mui/material';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LocalHospitalOutlined, 
  BedOutlined, 
  MedicationOutlined, 
  ScienceOutlined 
} from '@mui/icons-material';

const Sidebar = () => {

  const navItems = [
    { name: 'Emergency Room', icon: <LocalHospitalOutlined fontSize="small" />, link: '/er' },
    { name: 'Intensive Care', icon: <BedOutlined fontSize="small" />, link: '/icu' },
    { name: 'Pharmacy', icon: <MedicationOutlined fontSize="small" />, link: '/pharmacy' },
    { name: 'Laboratories', icon: <ScienceOutlined fontSize="small" />, link: '/labs' },
  ];

  const location = useLocation();
  const isActiveLink = (link) => location.pathname === link;

  return (
    <Box sx={{ 
      width: '100%', 
      height: '100vh', 
      pt: 4, 
      display: 'flex', 
      flexDirection: 'column',
      backgroundColor: 'transparent'
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 4, mb: 4 }}>
        <img src="/images/hospital_logo.jpg" alt="Logo" style={{ width: 32, height: 32, objectFit: 'contain' }} />
        <Typography 
          variant="h5" 
          sx={{ 
            color: '#1C1E23', 
            fontWeight: 800,
            letterSpacing: '-1px'
          }}
        >
          RR Clinic
        </Typography>
      </Box>

      <List sx={{ px: 3 }}>
        {navItems.map((item) => {
          const active = isActiveLink(item.link);
          return (
            <ListItem 
              button 
              key={item.link}
              component={NavLink}
              to={item.link}
              sx={{
                borderRadius: '30px', /* Matches the pill style of top nav */
                mb: 1.5,
                py: 1.2,
                px: 2.5,
                backgroundColor: active ? '#FFFFFF' : 'transparent',
                color: active ? '#1C1E23' : '#8E95A0',
                boxShadow: active ? '0px 2px 8px rgba(0, 0, 0, 0.04)' : 'none',
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: active ? '#FFFFFF' : 'rgba(0,0,0,0.03)',
                  color: '#1C1E23'
                },
              }}
            >
              <ListItemIcon sx={{ 
                minWidth: 36, 
                color: active ? '#2B52FF' : 'inherit' /* Highlight icon in primary color if active */
              }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.name}
                primaryTypographyProps={{ 
                  sx: { 
                    fontWeight: active ? 600 : 500,
                    fontSize: '0.9rem',
                    fontFamily: 'Inter, sans-serif'
                  } 
                }}
              />
            </ListItem>
          );
        })}
      </List>

      <Box sx={{ mt: 'auto', p: 4 }}>
        <Box sx={{ 
          p: 2.5, 
          backgroundColor: '#FFFFFF', 
          borderRadius: '20px',
          textAlign: 'center',
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.03)',
          border: '1px solid #F0F2F5'
        }}>
          <Typography variant="body2" sx={{ color: '#1C1E23', fontWeight: 600, mb: 0.5 }}>
            Upgrade to Pro
          </Typography>
          <Typography variant="caption" sx={{ color: '#8E95A0', display: 'block', mb: 2 }}>
            Unlock advanced analytics and real-time alerts.
          </Typography>
          <button style={{ 
            width: '100%', 
            padding: '10px', 
            borderRadius: '12px', 
            border: 'none', 
            backgroundColor: '#2B52FF',
            color: 'white',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'Inter, sans-serif'
          }}>
            Upgrade Now
          </button>
        </Box>
      </Box>
    </Box>
  );
};

export default Sidebar;