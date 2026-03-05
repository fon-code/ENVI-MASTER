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

const data = [
  { name: 'Jan', sustainability: 85, carbon: 40 },
  { name: 'Feb', sustainability: 88, carbon: 35 },
  { name: 'Mar', sustainability: 92, carbon: 30 },
  { name: 'Apr', sustainability: 90, carbon: 28 },
  { name: 'May', sustainability: 95, carbon: 25 },
  { name: 'Jun', sustainability: 98, carbon: 20 },
];

export function TrendChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{
          top: 10,
          right: 10,
          left: -20,
          bottom: 0,
        }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="rgba(128, 145, 125, 0.2)"
        />
        <XAxis
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#5C7962', fontSize: 12 }}
          dy={10}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#5C7962', fontSize: 12 }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            borderRadius: '8px',
            border: 'none',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          }}
        />
        <Line
          type="monotone"
          dataKey="sustainability"
          name="Sustainability Score"
          stroke="#728C14"
          strokeWidth={2}
          dot={{ fill: '#E89528', r: 4, strokeWidth: 0 }}
          activeDot={{ r: 6 }}
        />
        <Line
          type="monotone"
          dataKey="carbon"
          name="Carbon Footprint"
          stroke="#CA763B"
          strokeWidth={2}
          strokeDasharray="5 5"
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
