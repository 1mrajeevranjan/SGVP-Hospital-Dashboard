import React from 'react';
import { getICUData } from '../../mockData';
import MetricCard from '../widgets/MetricCard';
import LineChartComponent from '../charts/LineChart';
import BarChartComponent from '../charts/BarChart';
import GaugeChartComponent from '../charts/GaugeChart';
import DataTable from '../widgets/DataTable';
import { Box, Typography, Stack, Paper, Tooltip, Badge } from '@mui/material';

const ICUDashboard = () => {
  const {
    bedStatus,
    vitalSigns,
    patientConditions,
    criticalAlerts
  } = getICUData();

  // Calculate metrics
  const totalBeds = bedStatus.total;
  const occupiedBeds = bedStatus.occupied;
  const availableBeds = bedStatus.available;
  const occupancyRate = (occupiedBeds / totalBeds) * 100;
   
  // Calculate average ventilator usage (mock)
  const avgVentilatorUsage = Math.floor(Math.random() * 60) + 30;
    
  // Patients with sepsis (mock from alerts)
  const sepsisPatients = criticalAlerts.filter(alert => alert.type === 'Sepsis Alert').length;
   
  // Format vital signs data for chart
  const vitalSignsData = vitalSigns.timestamps.map((time, index) => ({
    time,
    spo2: vitalSigns.spo2[index],
    heartRate: vitalSigns.heartRate[index]
  }));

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
        Intensive Care Unit Dashboard
      </Typography>

      {/* Metrics Row */}
      <Stack 
        direction={{ xs: 'column', sm: 'row', md: 'row' }} 
        spacing={{ xs: 2, sm: 3 }}
        mb={4}
        sx={{
          '& > *': {
            flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(33.33% - 16px)' }
          }
        }}
      >
        <MetricCard
          value={totalBeds}
          label="Total ICU Beds"
          icon={<span style={{ fontSize: '1.5rem', color: '#2563EB' }}>🏥</span>}
          color="primary"
          sx={{ minHeight: 120 }}
        />
        <Box sx={{ 
          minHeight: 120,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <Typography 
            variant="subtitle1"
            fontWeight={600}
            color="#0F172A"
          >
            Occupied Beds
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography 
              variant="h3"
              fontWeight={700}
              color="#111827"
            >
              {occupiedBeds} / {totalBeds}
            </Typography>
            <Box sx={{ 
              width: 120,
              height: 6,
              borderRadius: 3,
              backgroundColor: '#E2E8F0'
            }}>
              <div 
                sx={{ 
                  width: `${occupancyRate}%`, 
                  height: '100%', 
                  borderRadius: 3,
                  backgroundColor: occupancyRate > 90 ? '#EF4444' : occupancyRate > 75 ? '#F59E0B' : '#10B981'
                }}
              />
            </Box>
          </Box>
          <Tooltip title={`${occupiedBeds} of ${totalBeds} beds occupied (${Math.round(occupancyRate)}%)`}>
            <Badge 
              badgeContent={occupancyRate >= 90 ? 'HIGH' : occupancyRate >= 75 ? 'MED' : 'OK'}
              color={occupancyRate >= 90 ? 'error' : occupancyRate >= 75 ? 'warning' : 'success'}
              sx={{ 
                fontSize: '0.75rem',
                px: 1,
                height: 'auto'
              }}
            />
          </Tooltip>
        </Box>
        <MetricCard
          value={availableBeds}
          label="Available Beds"
          icon={<span style={{ fontSize: '1.5rem', color: '#10B981' }}>➕</span>}
          color={availableBeds > 5 ? 'success' : availableBeds > 2 ? 'warning' : 'error'}
          sx={{ minHeight: 120 }}
        />
        <MetricCard
          value={`${avgVentilatorUsage}%`}
          label="Avg Ventilator Usage"
          icon={<span style={{ fontSize: '1.5rem', color: '#F59E0B' }}>💨</span>}
          color={avgVentilatorUsage > 80 ? 'error' : avgVentilatorUsage > 60 ? 'warning' : 'success'}
          sx={{ minHeight: 120 }}
        />
        <MetricCard
          value={sepsisPatients}
          label="Sepsis Alerts"
          icon={<span style={{ fontSize: '1.5rem', color: '#EF4444' }}>🦠</span>}
          color={sepsisPatients > 0 ? 'error' : 'success'}
          sx={{ minHeight: 120 }}
          children={
            <Tooltip title={sepsisPatients > 0 ? `${sepsisPatients} sepsis alert(s) - Immediate attention required` : 'No sepsis alerts'}>
              <Badge 
                badgeContent={sepsisPatients > 0 ? sepsisPatients : null} 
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
        direction={{ xs: 'column', lg: 'row' }} 
        spacing={{ xs: 2, sm: 3 }}
        mb={4}
      >
        <Paper sx={{ 
          p: { xs: 3, sm: 4 }, 
          flexGrow: 1,
          minWidth: { xs: '100%', lg: '33%' },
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
            Vital Signs Trends (Last 24 Hours)
          </Typography>
          <LineChartComponent
            data={vitalSignsData}
            xAxisKey="time"
            yAxisKey="spo2"
            secondDataKey="heartRate"
            secondChartTitle="Heart Rate"
            chartTitle="SpO2 (%) & Heart Rate (bpm)"
            height={{ xs: 200, sm: 250 }}
          />
        </Paper>

        <Paper sx={{ 
          p: { xs: 3, sm: 4 }, 
          flexGrow: 1,
          minWidth: { xs: '100%', lg: '33%' },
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
            ICU Patients by Condition
          </Typography>
          <BarChartComponent
            data={patientConditions}
            xAxisKey="condition"
            yAxisKey="count"
            chartTitle="Patient Condition Distribution"
            height={{ xs: 200, sm: 250 }}
          />
        </Paper>

        <Paper sx={{ 
          p: { xs: 3, sm: 4 }, 
          flexGrow: 1,
          minWidth: { xs: '100%', lg: '33%' },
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
            ICU Bed Occupancy Rate
          </Typography>
          <GaugeChartComponent
            value={occupancyRate}
            maxValue={100}
            chartTitle="Occupancy Rate"
            height={{ xs: 200, sm: 220 }}
            zones={[
              { from: 0, to: 60, color: '#10B981' },
              { from: 60, to: 85, color: '#F59E0B' },
              { from: 85, to: 100, color: '#EF4444' }
            ]}
          />
        </Paper>
      </Stack>

      {/* Critical Alerts Table */}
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
          Critical ICU Alerts
        </Typography>
        <DataTable
          columns={[
            { field: 'id', header: 'Alert ID' },
            { field: 'patientId', header: 'Patient ID' },
            { field: 'type', header: 'Alert Type' },
            { field: 'time', header: 'Time' },
            { field: 'assigned', header: 'Assigned To', sortable: false }
          ]}
          data={criticalAlerts.map(alert => ({
            ...alert,
            assigned: alert.assigned || `Nurse-${String(Math.floor(Math.random() * 15) + 1).padStart(2, '0')}`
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

export default ICUDashboard;