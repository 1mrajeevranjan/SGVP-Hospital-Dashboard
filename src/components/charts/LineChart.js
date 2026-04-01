import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const LineChartComponent = ({
  data,
  xAxisKey,
  yAxisKey,
  chartTitle,
  secondDataKey,
  secondChartTitle,
  height = 250,
}) => {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart
        data={data}
        margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xAxisKey} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey={yAxisKey}
          stroke="#3B82F6"
          activeDot={{ r: 8 }}
        >
        </Line>
        {secondDataKey && (
          <Line
            type="monotone"
            dataKey={secondDataKey}
            stroke="#EF4444"
            activeDot={{ r: 8 }}
          >
          </Line>
        )}
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LineChartComponent;