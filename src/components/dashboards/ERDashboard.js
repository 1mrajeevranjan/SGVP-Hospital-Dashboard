import React from 'react';
import { getERData } from '../../mockData';
import MetricCard from '../widgets/MetricCard';
import LineChartComponent from '../charts/LineChart';
import BarChartComponent from '../charts/BarChart';
import DataTable from '../widgets/DataTable';
import { Box, Typography, Stack, Paper, Button, Tooltip, Badge } from '@mui/material';

const ERDashboard = () => {
  const {
    patientArrivalData,
    triageDistribution,
    currentPatients
  } = getERData();

  // Calculate metrics
  const totalPatientsToday = patientArrivalData.reduce((sum, val) => sum + val, 0);
  const patientsWaiting = currentPatients.filter(p => p.waitTime > 0).length;
  const avgWaitTime = currentPatients.reduce((sum, p) => sum + p.waitTime, 0) / currentPatients.length || 0;
  const criticalPatients = currentPatients.filter(p => p.triage === 'Critical').length;

  // Format data for charts
  const hourlyData = patientArrivalData.map((count, hour) => ({
    hour: String(hour).padStart(2, '0'),
    count
  }));

  // Determine wait time status for Patients Waiting metric
  const getWaitStatus = (waitTime) => {
    if (waitTime < 15) return 'success';
    if (waitTime < 30) return 'warning';
    return 'error';
  };

  // Calculate average wait time for trend (comparing to yesterday - mock)
  const waitTimeTrend = avgWaitTime > 25 ? 'up' : 'down';
  const waitTimeChange = Math.abs(Math.round(avgWaitTime - 22));

  return (
    <Box sx={{ 
      p: { xs: 2, sm: 3 },
      backgroundColor: '#F8FAFC',
      minHeight: '100vh'
    }}>
      <Typography 
        variant={{ xs: 'h5', sm: 'h4' }} 
        gutterBottom 
        sx={{ 
          fontWeight: 600,
          color: '#0F172A',
          mb: { xs: 2, sm: 3 }
        }}
      >
        Emergency Room Dashboard
      </Typography>

      {/* Metrics Row */}
      <Stack 
        direction={{ xs: 'column', sm: 'row', md: 'row' }} 
        spacing={{ xs: 2, sm: 3 }}
        mb={4}
        sx={{
          '& > *': {
            flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(25% - 18px)' }
          }
        }}
      >
        <MetricCard
          value={totalPatientsToday}
          label="Total Patients Today"
          icon={<span style={{ fontSize: '1.5rem', color: '#2563EB' }}>🏥</span>}
          color="primary"
          sx={{ minHeight: 120 }}
        />
        <MetricCard
          value={patientsWaiting}
          label="Patients Waiting"
          icon={<span style={{ fontSize: '1.5rem', color: '#F97316' }}>⚠️</span>}
          color={getWaitStatus(patientsWaiting * 5)}
          trend={`${patientsWaiting > 0 ? '+' : ''}${patientsWaiting} vs yesterday`}
          sx={{ minHeight: 120 }}
        />
        <MetricCard
          value={`${Math.round(avgWaitTime)} min`}
          label="Avg Wait Time"
          icon={<span style={{ fontSize: '1.5rem', color: '#10B981' }}>📈</span>}
          color={avgWaitTime > 30 ? 'error' : avgWaitTime > 15 ? 'warning' : 'success'}
          trend={`${waitTimeTrend === 'up' ? '+' : '-'}${waitTimeChange} min`}
          sx={{ minHeight: 120 }}
        />
        <MetricCard
          value={criticalPatients}
          label="Critical Patients"
          icon={<span style={{ fontSize: '1.5rem', color: '#EF4444' }}>🚑</span>}
          color={criticalPatients > 0 ? 'error' : 'success'}
          trend={criticalPatients > 0 ? 'requires attention' : 'stable'}
          sx={{ minHeight: 120 }}
          children={
            <Tooltip title={criticalPatients > 0 ? `${criticalPatients} patient(s) require immediate attention` : 'All critical patients stable'}>
              <Badge 
                badgeContent={criticalPatients > 0 ? criticalPatients : null} 
                color="error"
                sx={{ 
                  position: 'absolute',
                  top: -4,
                  right: -4,
                  '& .MuiBadge-badge': {
                    height: '1.5rem',
                    width: '1.5rem',
                    fontSize: '0.75rem'
                  }
                }}
              >
                <span style={{ fontSize: 0 }} />
              </Badge>
            </Tooltip>
          }
        />
      </Stack>

      {/* Charts Section */}
      <Stack 
        direction={{ xs: 'column', md: 'row' }} 
        spacing={{ xs: 2, sm: 3 }}
        mb={4}
      >
        <Paper sx={{ 
          p: { xs: 3, sm: 4 }, 
          flexGrow: 1,
          minWidth: { xs: '100%', md: '50%' },
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
          borderRadius: 8,
          backgroundColor: '#FFFFFF'
        }}>
          <Typography 
            variant={{ xs: 'subtitle1', sm: 'h6' }} 
            gutterBottom 
            sx={{ 
              mb: 2.5, 
              fontWeight: 600,
              color: '#0F172A'
            }}
          >
            Patient Arrivals Last 24 Hours
          </Typography>
          <LineChartComponent
            data={hourlyData}
            xAxisKey="hour"
            yAxisKey="count"
            chartTitle="Hourly Patient Arrivals"
            height={{ xs: 200, sm: 250 }}
          />
        </Paper>

        <Paper sx={{ 
          p: { xs: 3, sm: 4 }, 
          flexGrow: 1,
          minWidth: { xs: '100%', md: '50%' },
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
          borderRadius: 8,
          backgroundColor: '#FFFFFF'
        }}>
          <Typography 
            variant={{ xs: 'subtitle1', sm: 'h6' }} 
            gutterBottom 
            sx={{ 
              mb: 2.5, 
              fontWeight: 600,
              color: '#0F172A'
            }}
          >
            Patients by Triage Level
          </Typography>
          <BarChartComponent
            data={triageDistribution}
            xAxisKey="level"
            yAxisKey="count"
            chartTitle="Triage Distribution"
            height={{ xs: 200, sm: 250 }}
          />
        </Paper>
      </Stack>

      {/* Current ER Patients Table */}
      <Paper sx={{ 
        p: { xs: 3, sm: 4 },
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
        borderRadius: 8,
        backgroundColor: '#FFFFFF'
      }}>
        <Typography 
          variant={{ xs: 'subtitle1', sm: 'h6' }} 
          gutterBottom 
          sx={{ 
            mb: 2.5, 
            fontWeight: 600,
            color: '#0F172A'
          }}
        >
          Current ER Patients
        </Typography>
        <DataTable
          columns={[
            { field: 'id', header: 'Patient ID' },
            { field: 'age', header: 'Age', numeric: true },
            { field: 'triage', header: 'Triage' },
            { field: 'waitTime', header: 'Wait Time (min)', numeric: true },
            { field: 'condition', header: 'Condition' },
            { field: 'action', header: 'Action', sortable: false }
          ]}
          data={currentPatients.map(patient => ({
            ...patient,
            action: (
              <Button 
                size="small" 
                variant="outlined"
                sx={{ 
                  fontSize: '0.875rem',
                  padding: '6px 12px',
                  borderColor: '#D1D5DB',
                  color: '#6B7280',
                  '&:hover': {
                    borderColor: '#9CA3AF',
                    backgroundColor: '#F9FAFB'
                  }
                }}
              >
                View Details
              </Button>
            )
          }))}
          sx={{ 
            '& .MuiTableCell-root': {
              borderBottom: '1px solid #F1F5F9',
              padding: '12px 16px'
            },
            '& .MuiTableHead-root': {
              backgroundColor: '#F8FAFC',
              '& .MuiTableCell-root': {
                fontWeight: 600,
                color: '#0F172A',
                fontSize: '0.875rem'
              }
            },
            '& .MuiTableRow-root:hover': {
              backgroundColor: '#F0F9FF'
            }
          }}
        />
      </Paper>
    </Box>
  );
};

export default ERDashboard;