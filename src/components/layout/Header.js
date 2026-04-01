import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Badge, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Header = ({ title }) => {
  const navigate = useNavigate();
   
  const handleLogout = () => {
    navigate('/');
  };

  return (
    <AppBar 
      position="sticky" 
      sx={{ 
        backgroundColor: '#0F172A',  // Dark blue-black for professional look
        boxShadow: 0,
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      <Toolbar sx={{ 
        px: { xs: 2, sm: 4 },
        minHeight: { xs: 56, sm: 64 },
        justifyContent: 'space-between'
      }}>
        {/* Hospital Branding */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography 
            variant="h6"
            sx={{ 
              color: '#FFFFFF', 
              fontWeight: 700,
              letterSpacing: '0.5px'
            }}
          >
            SGVP Hospital
          </Typography>
        </Box>
        
        {/* Dashboard Title */}
        <Typography 
          variant={{ xs: 'body1', sm: 'h6' }} 
          sx={{ 
            color: '#E2E8F0',  // Light gray for better contrast
            flexGrow: 1, 
            textAlign: 'center',
            display: { xs: 'none', sm: 'block' },
            fontWeight: 500
          }}
        >
          {title} Dashboard
        </Typography>
        
        {/* Mobile dashboard title */}
        <Typography 
          variant="body2" 
          sx={{ 
            color: '#E2E8F0', 
            display: { xs: 'block', sm: 'none' },
            textAlign: 'center',
            fontWeight: 500,
            fontSize: '0.875rem'
          }}
        >
          {title}
        </Typography>
        
        {/* User Profile with Notification Badge */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Badge 
            badgeContent={3} 
            color="error"
            sx={{ 
              '& .MuiBadge-badge': {
                backgroundColor: '#EF4444',
                boxShadow: '0 0 0 2px #F8FAFC',
                fontSize: '0.75rem'
              }
            }}
          >
            <IconButton 
              sx={{ 
                color: '#E2E8F0', 
                padding: 1,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '50%'
                }
              }}
            >
              <span style={{ fontSize: '1.25rem' }}>🔔</span>
            </IconButton>
          </Badge>
          
          <IconButton 
            onClick={handleLogout} 
            sx={{ 
              color: '#E2E8F0', 
              padding: 1,
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '50%'
              }
            }}
          >
            <span style={{ fontSize: '1.25rem' }}>👤</span>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;