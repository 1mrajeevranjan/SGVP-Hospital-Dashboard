import React from 'react';
import { Card, Typography, Box } from '@mui/material';

const MetricCard = ({
  value,
  label,
  icon,
  color = 'primary',
  trend = null,
  sx = {},
  children
}) => {
  const colorMap = {
    primary: '#2563EB',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  };

  const cardColor = colorMap[color] || colorMap.primary;

  const getTrendStyle = () => {
    if (!trend) return {};
    const isUp = trend.includes('+') || trend.includes('up');
    return {
      color: isUp ? '#10B981' : '#64748B',
      display: 'flex',
      alignItems: 'center',
      gap: 0.5,
    };
  };

  return (
    <Card 
      sx={{ 
        p: { xs: 2.5, sm: 3 }, 
        borderRadius: 3, 
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
        backgroundColor: '#FFFFFF',
        transition: 'all 0.2s ease',
        position: 'relative',
        overflow: 'visible',
        '&:hover': {
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          transform: 'translateY(-2px)'
        },
        ...sx
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
        <Box
          sx={{
            bgcolor: `${cardColor}15`,
            color: cardColor,
            borderRadius: 2,
            p: 1.25,
            mr: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {icon}
        </Box>
        <Typography 
          variant="body1" 
          fontWeight={500} 
          color="#64748B"
          sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' } }}
        >
          {label}
        </Typography>
        {children}
      </Box>
      <Typography
        variant="h4"
        fontWeight={700}
        color="#0F172A"
        sx={{ 
          mb: trend ? 0.5 : 0,
          fontSize: { xs: '1.75rem', sm: '2rem' }
        }}
      >
        {value}
      </Typography>
      {trend && (
        <Box sx={getTrendStyle()}>
          <Typography 
            variant="caption" 
            fontWeight={500}
            sx={{ fontSize: '0.75rem' }}
          >
            {trend}
          </Typography>
        </Box>
      )}
    </Card>
  );
};

export default MetricCard;