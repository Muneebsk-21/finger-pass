import React from 'react';
import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const PassengerFlowChart = ({ selectedCity, selectedTimeRange }) => {
  const generateHourlyData = () => {
    const hours = [];
    for (let i = 0; i < 24; i++) {
      const hour = i?.toString()?.padStart(2, '0') + ':00';
      const baseFlow = selectedCity === 'delhi' ? 120000 : selectedCity === 'mumbai' ? 85000 : 65000;
      
      // Peak hours simulation
      let multiplier = 0.3;
      if (i >= 7 && i <= 10) multiplier = 1.0; // Morning peak
      else if (i >= 17 && i <= 20) multiplier = 0.9; // Evening peak
      else if (i >= 11 && i <= 16) multiplier = 0.6; // Afternoon
      else if (i >= 21 && i <= 23) multiplier = 0.4; // Night
      
      const passengerFlow = Math.floor(baseFlow * multiplier + (Math.random() * 10000 - 5000));
      const capacity = baseFlow * 1.2;
      const utilization = (passengerFlow / capacity) * 100;
      
      hours?.push({
        time: hour,
        passengerFlow,
        capacity,
        utilization: Math.min(utilization, 100),
        metroFlow: Math.floor(passengerFlow * 0.7),
        busFlow: Math.floor(passengerFlow * 0.3)
      });
    }
    return hours;
  };

  const generateDailyData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days?.map(day => {
      const baseFlow = selectedCity === 'delhi' ? 2800000 : selectedCity === 'mumbai' ? 1200000 : 950000;
      const weekendMultiplier = ['Sat', 'Sun']?.includes(day) ? 0.7 : 1.0;
      const passengerFlow = Math.floor(baseFlow * weekendMultiplier + (Math.random() * 200000 - 100000));
      const capacity = baseFlow * 1.15;
      
      return {
        time: day,
        passengerFlow,
        capacity,
        utilization: (passengerFlow / capacity) * 100,
        metroFlow: Math.floor(passengerFlow * 0.7),
        busFlow: Math.floor(passengerFlow * 0.3)
      };
    });
  };

  const data = selectedTimeRange === 'hourly' ? generateHourlyData() : generateDailyData();

  const formatNumber = (num) => {
    if (num >= 10000000) return `${(num / 10000000)?.toFixed(1)}Cr`;
    if (num >= 100000) return `${(num / 100000)?.toFixed(1)}L`;
    if (num >= 1000) return `${(num / 1000)?.toFixed(0)}K`;
    return num?.toString();
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-foreground mb-2">{`Time: ${label}`}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.name}: ${entry?.name === 'Utilization' ? `${entry?.value?.toFixed(1)}%` : formatNumber(entry?.value)}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground">
            Passenger Flow Analysis
          </h3>
          <p className="text-sm text-muted-foreground">
            Real-time passenger flow with capacity utilization
          </p>
        </div>
        <div className="flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Passenger Flow</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-warning" />
            <span className="text-muted-foreground">Capacity</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-success" />
            <span className="text-muted-foreground">Utilization %</span>
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
            <XAxis 
              dataKey="time" 
              stroke="#6B7280"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              yAxisId="flow"
              orientation="left"
              stroke="#6B7280"
              fontSize={12}
              tickLine={false}
              tickFormatter={formatNumber}
            />
            <YAxis 
              yAxisId="percent"
              orientation="right"
              stroke="#6B7280"
              fontSize={12}
              tickLine={false}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            <Area
              yAxisId="flow"
              type="monotone"
              dataKey="passengerFlow"
              fill="#F97316"
              fillOpacity={0.3}
              stroke="#F97316"
              strokeWidth={2}
              name="Passenger Flow"
            />
            
            <Line
              yAxisId="flow"
              type="monotone"
              dataKey="capacity"
              stroke="#D97706"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              name="Capacity"
            />
            
            <Line
              yAxisId="percent"
              type="monotone"
              dataKey="utilization"
              stroke="#16A34A"
              strokeWidth={2}
              dot={{ fill: '#16A34A', strokeWidth: 2, r: 3 }}
              name="Utilization"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PassengerFlowChart;