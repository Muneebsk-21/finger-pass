import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CorrelationChart = ({ title }) => {
  const correlationData = [
    { weather: 25, ridership: 3.2, event: 'Normal', city: 'Delhi' },
    { weather: 18, ridership: 2.8, event: 'Rain', city: 'Mumbai' },
    { weather: 32, ridership: 2.1, event: 'Heat Wave', city: 'Chennai' },
    { weather: 22, ridership: 4.1, event: 'Festival', city: 'Bangalore' },
    { weather: 28, ridership: 3.8, event: 'Normal', city: 'Hyderabad' },
    { weather: 15, ridership: 2.3, event: 'Rain', city: 'Kolkata' },
    { weather: 30, ridership: 2.9, event: 'Holiday', city: 'Pune' },
    { weather: 26, ridership: 3.5, event: 'Normal', city: 'Kochi' },
    { weather: 20, ridership: 3.1, event: 'Strike', city: 'Delhi' },
    { weather: 24, ridership: 4.2, event: 'Cricket Match', city: 'Mumbai' },
    { weather: 29, ridership: 2.7, event: 'Normal', city: 'Bangalore' },
    { weather: 16, ridership: 1.9, event: 'Flood', city: 'Chennai' },
    { weather: 27, ridership: 3.6, event: 'Normal', city: 'Hyderabad' },
    { weather: 21, ridership: 3.3, event: 'Normal', city: 'Kolkata' },
    { weather: 31, ridership: 2.4, event: 'Heat Wave', city: 'Pune' }
  ];

  const getEventColor = (event) => {
    const colors = {
      'Normal': '#16A34A',
      'Rain': '#3B82F6',
      'Heat Wave': '#DC2626',
      'Festival': '#F97316',
      'Holiday': '#8B5CF6',
      'Strike': '#EF4444',
      'Cricket Match': '#10B981',
      'Flood': '#1E40AF'
    };
    return colors?.[event] || '#6B7280';
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground mb-2">{data?.city}</p>
          <p className="text-sm text-muted-foreground">Temperature: {data?.weather}°C</p>
          <p className="text-sm text-muted-foreground">Ridership: {data?.ridership} Cr</p>
          <p className="text-sm text-muted-foreground">Event: {data?.event}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          {title || 'Weather vs Ridership Correlation'}
        </h3>
        <div className="text-sm text-muted-foreground">
          R² = 0.73 (Strong Correlation)
        </div>
      </div>
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart data={correlationData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
            <XAxis 
              type="number"
              dataKey="weather"
              name="Temperature"
              unit="°C"
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
              label={{ value: 'Temperature (°C)', position: 'insideBottom', offset: -10 }}
            />
            <YAxis 
              type="number"
              dataKey="ridership"
              name="Ridership"
              unit=" Cr"
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
              label={{ value: 'Ridership (Crores)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Scatter name="Cities" dataKey="ridership">
              {correlationData?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getEventColor(entry?.event)} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex flex-wrap gap-4 text-xs">
          {Object.entries({
            'Normal': '#16A34A',
            'Rain': '#3B82F6',
            'Heat Wave': '#DC2626',
            'Festival': '#F97316',
            'Holiday': '#8B5CF6',
            'Strike': '#EF4444'
          })?.map(([event, color]) => (
            <div key={event} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-muted-foreground">{event}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CorrelationChart;