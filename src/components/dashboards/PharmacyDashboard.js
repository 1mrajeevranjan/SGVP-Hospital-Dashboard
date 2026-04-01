import React from 'react';
import { getPharmacyData } from '../../mockData';
import MetricCard from '../widgets/MetricCard';
import LineChartComponent from '../charts/LineChart';
import BarChartComponent from '../charts/BarChart';
import PieChartComponent from '../charts/PieChart';
import DataTable from '../widgets/DataTable';
import { Box, Typography, Stack, Paper, Button, Tooltip, Badge, Chip } from '@mui/material';

const PharmacyDashboard = () => {
  const {
    prescriptionsPerHour,
    prescriptionTypes,
    topMedications,
    lowStockItems
  } = getPharmacyData();

  // Calculate metrics
  const prescriptionsToday = prescriptionsPerHour.reduce((sum, val) => sum + val, 0);
  const avgWaitTime = Math.floor(Math.random() * 25) + 5;
  const lowStockAlerts = lowStockItems.length;
  const controlledSubstances = Math.floor(Math.random() * 12) + 3;

  // Format data for prescriptions per hour chart (6AM-10PM)
  const hourlyData = prescriptionsPerHour.map((count, index) => ({
    hour: `${String(index + 6).padStart(2, '0')}:00`,
    count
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
        Pharmacy Dashboard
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
          value={prescriptionsToday}
          label="Prescriptions Filled Today"
          icon={<span style={{ fontSize: '1.5rem', color: '#2563EB' }}>💊</span>}
          color="primary"
          sx={{ minHeight: 120 }}
        />
        <MetricCard
          value={`${avgWaitTime} min`}
          label="Avg. Wait Time"
          icon={<span style={{ fontSize: '1.5rem', color: '#F59E0B' }}>⏱️</span>}
          color={avgWaitTime > 20 ? 'error' : avgWaitTime > 15 ? 'warning' : 'success'}
          sx={{ minHeight: 120 }}
        />
        <MetricCard
          value={lowStockAlerts}
          label="Low Stock Alerts"
          icon={<span style={{ fontSize: '1.5rem', color: lowStockAlerts > 0 ? '#EF4444' : '#10B981' }}>📉</span>}
          color={lowStockAlerts > 0 ? 'error' : 'success'}
          sx={{ minHeight: 120 }}
          children={
            <Tooltip title={lowStockAlerts > 0 ? `${lowStockAlerts} medication(s) need restocking` : 'All medications adequately stocked'}>
              <Badge 
                badgeContent={lowStockAlerts > 0 ? lowStockAlerts : null} 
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
        <MetricCard
          value={controlledSubstances}
          label="Controlled Substances"
          icon={<span style={{ fontSize: '1.5rem', color: '#8B5CF6' }}>🔒</span>}
          color="warning"
          sx={{ minHeight: 120 }}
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
            Prescriptions Processed Per Hour
          </Typography>
          <LineChartComponent
            data={hourlyData}
            xAxisKey="hour"
            yAxisKey="count"
            chartTitle="Hourly Prescription Volume"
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
            Prescription Types Distribution
          </Typography>
          <PieChartComponent
            data={prescriptionTypes}
            nameKey="type"
            valueKey="count"
            chartTitle="Prescription Distribution"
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
            Top Medications Dispensed
          </Typography>
          <BarChartComponent
            data={topMedications}
            xAxisKey="name"
            yAxisKey="quantity"
            chartTitle="Most Dispensed Medications"
            horizontal={true}
            height={{ xs: 200, sm: 250 }}
          />
        </Paper>
      </Stack>

      {/* Expiring/Low Stock Medications Table */}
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
            color: '#0F172A',
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}
        >
          Expiring / Low Stock Medications
          {lowStockAlerts > 0 && (
            <Chip 
              label={`${lowStockAlerts} Alert${lowStockAlerts > 1 ? 's' : ''}`}
              size="small"
              color="error"
              sx={{ fontWeight: 600 }}
            />
          )}
        </Typography>
        {lowStockItems.length === 0 ? (
          <Typography sx={{ p: 3, textAlign: 'center', color: '#6B7280' }}>
            All medications are adequately stocked
          </Typography>
        ) : (
          <DataTable
            columns={[
              { field: 'name', header: 'Medication Name' },
              { field: 'currentStock', header: 'Current Stock', numeric: true },
              { field: 'minRequired', header: 'Min Required', numeric: true },
              { field: 'expiryDate', header: 'Expiry Date' },
              { field: 'action', header: 'Action', sortable: false }
            ]}
            data={lowStockItems.map(item => ({
              ...item,
              action: (
                <Button 
                  size="small" 
                  variant="outlined"
                  color="error"
                  sx={{ 
                    fontSize: '0.875rem',
                    padding: '6px 12px',
                    borderColor: '#EF4444',
                    color: '#EF4444',
                    '&:hover': {
                      borderColor: '#DC2626',
                      backgroundColor: '#FEF2F2'
                    }
                  }}
                >
                  Reorder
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
        )}
      </Paper>
    </Box>
  );
};

export default PharmacyDashboard;