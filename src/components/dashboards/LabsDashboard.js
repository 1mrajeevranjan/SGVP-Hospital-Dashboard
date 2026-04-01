import React from 'react';
import { getLabsData } from '../../mockData';
import MetricCard from '../widgets/MetricCard';
import LineChartComponent from '../charts/LineChart';
import BarChartComponent from '../charts/BarChart';
import DataTable from '../widgets/DataTable';
import { Box, Typography, Stack, Paper, Button, Tooltip, Badge, Chip } from '@mui/material';

const LabsDashboard = () => {
  const {
    testsPerHour,
    testTypeDistribution,
    turnaroundHeatmap,
    criticalResults
  } = getLabsData();

  // Calculate metrics
  const testsToday = testsPerHour.reduce((sum, val) => sum + val, 0);
  const criticalCount = criticalResults.length;
  
  // Calculate average turnaround time (mock)
  let totalTime = 0;
  let count = 0;
  turnaroundHeatmap.forEach(row => {
    row.forEach(time => {
      totalTime += time;
      count++;
    });
  });
  const avgTurnaroundTime = count > 0 ? Math.round(totalTime / count) : 0;
  
  const testsPending = Math.floor(Math.random() * 25) + 10;

  // Format data for tests per hour chart
  const hourlyData = testsPerHour.map((count, hour) => ({
    hour: `${String(hour).padStart(2, '0')}:00`,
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
        Laboratories Dashboard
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
          value={testsToday}
          label="Tests Performed Today"
          icon={<span style={{ fontSize: '1.5rem', color: '#2563EB' }}>🔬</span>}
          color="primary"
          sx={{ minHeight: 120 }}
        />
        <MetricCard
          value={criticalCount}
          label="Critical Results"
          icon={<span style={{ fontSize: '1.5rem', color: '#EF4444' }}>⚠️</span>}
          color={criticalCount > 0 ? 'error' : 'success'}
          sx={{ minHeight: 120 }}
          children={
            <Tooltip title={criticalCount > 0 ? `${criticalCount} critical result(s) require immediate attention` : 'No critical results'}>
              <Badge 
                badgeContent={criticalCount > 0 ? criticalCount : null} 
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
          value={`${avgTurnaroundTime} min`}
          label="Avg. Turnaround Time"
          icon={<span style={{ fontSize: '1.5rem', color: '#10B981' }}>⏱️</span>}
          color={avgTurnaroundTime > 60 ? 'error' : avgTurnaroundTime > 45 ? 'warning' : 'success'}
          sx={{ minHeight: 120 }}
        />
        <MetricCard
          value={testsPending}
          label="Tests Pending"
          icon={<span style={{ fontSize: '1.5rem', color: '#F59E0B' }}>📋</span>}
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
            Test Volume Last 24 Hours
          </Typography>
          <LineChartComponent
            data={hourlyData}
            xAxisKey="hour"
            yAxisKey="count"
            chartTitle="Hourly Test Volume"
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
            Tests by Type
          </Typography>
          <BarChartComponent
            data={testTypeDistribution}
            xAxisKey="type"
            yAxisKey="count"
            chartTitle="Test Type Distribution"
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
            Turnaround Time Heatmap (6AM-8PM)
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', height: { xs: 180, sm: 220 } }}>
            <Box sx={{ display: 'flex', height: 28 }}>
              <Box sx={{ width: 60 }} />
              {['6AM', '9AM', '12PM', '3PM', '6PM'].map((label, index) => (
                <Box
                  key={index}
                  sx={{ 
                    flexGrow: 1, 
                    textAlign: 'center', 
                    fontSize: { xs: '0.65rem', sm: '0.75rem' }, 
                    color: '#64748B',
                    fontWeight: 500
                  }}
                >
                  {label}
                </Box>
              ))}
            </Box>
            {['Blood', 'Urine', 'Culture', 'Imaging', 'Biopsy'].map((testType, rowIndex) => (
              <Box key={rowIndex} sx={{ display: 'flex', height: { xs: 24, sm: 32 }, mb: 0.5 }}>
                <Box sx={{ 
                  width: 60, 
                  display: 'flex', 
                  alignItems: 'center', 
                  fontSize: { xs: '0.65rem', sm: '0.75rem' }, 
                  color: '#374151',
                  fontWeight: 500
                }}>
                  {testType}
                </Box>
                {turnaroundHeatmap[rowIndex].map((time, colIndex) => {
                  let color = '#10B981';
                  if (time > 60) color = '#F59E0B';
                  if (time > 90) color = '#EF4444';
                  
                  return (
                    <Tooltip key={colIndex} title={`${testType} @ ${['6AM','9AM','12PM','3PM','6PM'][colIndex]}: ${time} min`}>
                      <Box sx={{ 
                        flexGrow: 1, 
                        bgcolor: color, 
                        mx: 0.5,
                        borderRadius: 1,
                        cursor: 'pointer',
                        transition: 'opacity 0.2s',
                        '&:hover': {
                          opacity: 0.75
                        }
                      }} />
                    </Tooltip>
                  );
                })}
              </Box>
            ))}
          </Box>
        </Paper>
      </Stack>

      {/* Critical Results Table */}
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
          Critical Results Requiring Attention
          {criticalCount > 0 && (
            <Chip 
              label={`${criticalCount} Alert${criticalCount > 1 ? 's' : ''}`}
              size="small"
              color="error"
              sx={{ fontWeight: 600 }}
            />
          )}
        </Typography>
        {criticalResults.length === 0 ? (
          <Typography sx={{ p: 3, textAlign: 'center', color: '#6B7280' }}>
            No critical results at this time
          </Typography>
        ) : (
          <DataTable
            columns={[
              { field: 'testId', header: 'Test ID' },
              { field: 'patientId', header: 'Patient ID' },
              { field: 'testName', header: 'Test Name' },
              { field: 'result', header: 'Result', numeric: true },
              { field: 'referenceRange', header: 'Reference Range' },
              { field: 'timeFlagged', header: 'Time Flagged' },
              { field: 'action', header: 'Action', sortable: false }
            ]}
            data={criticalResults.map(result => ({
              ...result,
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
                  Review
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

export default LabsDashboard;