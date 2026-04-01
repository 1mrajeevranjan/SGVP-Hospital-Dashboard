import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts';

const GaugeChartComponent = ({
  value,
  maxValue = 100,
  chartTitle,
  height = 200,
  // Define color zones: array of { from, to, color }
  zones = [
    { from: 0, to: 50, color: '#10B981' }, // green
    { from: 50, to: 80, color: '#F59E0B' }, // yellow
    { from: 80, to: 100, color: '#EF4444' }, // red
  ],
}) => {
  // Normalize value to 0-100 range
  const normalizedValue = Math.max(0, Math.min(value, maxValue));
  const percent = (normalizedValue / maxValue) * 100;

  // Determine color based on zones
  let barColor = '#6B7280'; // default gray
  zones.forEach(zone => {
    if (percent >= zone.from && percent < zone.to) {
      barColor = zone.color;
    }
  });
  // Handle edge case for 100%
  if (percent === 100) {
    const lastZone = zones[zones.length - 1];
    if (lastZone) barColor = lastZone.color;
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart
        startAngle={180}
        endAngle={0}
      >
        {/* Background arc */}
        <Pie
          data={{ value: 100 }}
          innerRadius={60}
          outerRadius={80}
          cornerRadius={5}
        >
          <Cell fill="#E5E7EB" />
        </Pie>
        {/* Value arc */}
        <Pie
          data={{ value: percent }}
          innerRadius={60}
          outerRadius={80}
          cornerRadius={5}
        >
          <Cell fill={barColor} />
        </Pie>
        {/* Center text */}
        <Pie
          data={{ value: percent }}
          innerRadius={40}
          outerRadius={60}
          cornerRadius={5}
        >
          <Cell fill="white" />
        </Pie>
      </PieChart>
      <div
        sx={{
          position: 'absolute',
          textAlign: 'center',
          width: '100%',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: '#1F2937',
        }}
      >
        {Math.round(normalizedValue)}/{maxValue}
      </div>
    </ResponsiveContainer>
  );
};

export default GaugeChartComponent;