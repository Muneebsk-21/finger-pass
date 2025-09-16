import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

const TrendChart = ({ data, title, type = 'line' }) => {
  const trendData = [
    { month: 'Jan', actual: 2.4, predicted: 2.3, confidence_upper: 2.6, confidence_lower: 2.0 },
    { month: 'Feb', actual: 2.8, predicted: 2.7, confidence_upper: 3.1, confidence_lower: 2.4 },
    { month: 'Mar', actual: 3.2, predicted: 3.1, confidence_upper: 3.5, confidence_lower: 2.8 },
    { month: 'Apr', actual: 2.9, predicted: 2.8, confidence_upper: 3.2, confidence_lower: 2.5 },
    { month: 'May', actual: 3.5, predicted: 3.4, confidence_upper: 3.8, confidence_lower: 3.1 },
    { month: 'Jun', actual: 3.8, predicted: 3.7, confidence_upper: 4.1, confidence_lower: 3.4 },
    { month: 'Jul', actual: 4.1, predicted: 4.0, confidence_upper: 4.4, confidence_lower: 3.7 },
    { month: 'Aug', actual: 3.9, predicted: 3.8, confidence_upper: 4.2, confidence_lower: 3.5 },
    { month: 'Sep', actual: null, predicted: 4.2, confidence_upper: 4.6, confidence_lower: 3.9 },
    { month: 'Oct', actual: null, predicted: 4.5, confidence_upper: 4.9, confidence_lower: 4.2 },
    { month: 'Nov', actual: null, predicted: 4.8, confidence_upper: 5.2, confidence_lower: 4.5 },
    { month: 'Dec', actual: null, predicted: 5.1, confidence_upper: 5.5, confidence_lower: 4.8 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground mb-2">{`${label} 2024`}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.name}: ${entry?.value?.toFixed(2)} Cr`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (type === 'area') {
    return (
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
            <XAxis 
              dataKey="month" 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
              label={{ value: 'Ridership (Crores)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area
              type="monotone"
              dataKey="confidence_upper"
              stackId="1"
              stroke="none"
              fill="#F97316"
              fillOpacity={0.1}
              name="Confidence Band"
            />
            <Area
              type="monotone"
              dataKey="confidence_lower"
              stackId="1"
              stroke="none"
              fill="#FFFFFF"
              fillOpacity={1}
            />
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#16A34A"
              strokeWidth={3}
              dot={{ fill: '#16A34A', strokeWidth: 2, r: 4 }}
              name="Actual Ridership"
            />
            <Line
              type="monotone"
              dataKey="predicted"
              stroke="#F97316"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#F97316', strokeWidth: 2, r: 3 }}
              name="Predicted Ridership"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={trendData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 12, fill: '#6B7280' }}
            axisLine={{ stroke: '#E5E7EB' }}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#6B7280' }}
            axisLine={{ stroke: '#E5E7EB' }}
            label={{ value: 'Ridership (Crores)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line
            type="monotone"
            dataKey="actual"
            stroke="#16A34A"
            strokeWidth={3}
            dot={{ fill: '#16A34A', strokeWidth: 2, r: 4 }}
            name="Actual Ridership"
          />
          <Line
            type="monotone"
            dataKey="predicted"
            stroke="#F97316"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: '#F97316', strokeWidth: 2, r: 3 }}
            name="Predicted Ridership"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;