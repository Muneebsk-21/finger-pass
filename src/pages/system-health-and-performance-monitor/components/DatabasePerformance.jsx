import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const DatabasePerformance = ({ data, title = "Database Performance" }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: entry?.color }}
                />
                <span className="text-sm text-muted-foreground">
                  {entry?.name}:
                </span>
              </div>
              <span className="text-sm font-medium text-foreground">
                {entry?.value}ms
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
        {title}
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="time" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              label={{ value: 'Response Time (ms)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line
              type="monotone"
              dataKey="queryTime"
              stroke="#F97316"
              strokeWidth={2}
              dot={{ fill: '#F97316', strokeWidth: 2, r: 4 }}
              name="Query Time"
            />
            <Line
              type="monotone"
              dataKey="connectionTime"
              stroke="#1E3A8A"
              strokeWidth={2}
              dot={{ fill: '#1E3A8A', strokeWidth: 2, r: 4 }}
              name="Connection Time"
            />
            <Line
              type="monotone"
              dataKey="indexTime"
              stroke="#16A34A"
              strokeWidth={2}
              dot={{ fill: '#16A34A', strokeWidth: 2, r: 4 }}
              name="Index Time"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DatabasePerformance;