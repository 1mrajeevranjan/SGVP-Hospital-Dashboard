import React from 'react';
import { Box, Typography } from '@mui/material';
import { Construction } from '@mui/icons-material';

const ComingSoon = ({ title }) => {
  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      minHeight: '60vh',
      backgroundColor: '#FFFFFF',
      borderRadius: '24px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
      m: 2
    }}>
      <Construction sx={{ fontSize: 64, color: '#2B52FF', mb: 2, opacity: 0.8 }} />
      <Typography variant="h4" sx={{ fontWeight: 700, color: '#1C1E23', mb: 1 }}>
        {title} Setup
      </Typography>
      <Typography variant="body1" sx={{ color: '#8E95A0', textAlign: 'center', maxWidth: 400 }}>
        The {title} module is currently under development. This page will be available in a future update.
      </Typography>
    </Box>
  );
};

export default ComingSoon;
