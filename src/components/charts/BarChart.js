import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const BarChartComponent = ({
  data,
  xAxisKey,
  yAxisKey,
  chartTitle,
  horizontal = false,
  height = 250,
}) => {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        {horizontal ? (
          <YAxis dataKey={xAxisKey} />
        ) : (
          <XAxis dataKey={xAxisKey} />
        )}
        {horizontal ? (
          <XAxis />
        ) : (
          <YAxis />
        )}
        <Tooltip />
        <Legend />
        <Bar
          dataKey={yAxisKey}
          fill="#10B981"
          radius={[4, 4, 0, 0]}
        >
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartComponent;