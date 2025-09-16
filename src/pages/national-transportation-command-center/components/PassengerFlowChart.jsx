import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Icon from '../../../components/AppIcon';

const PassengerFlowChart = () => {
  const [chartData, setChartData] = useState([]);
  const [timeRange, setTimeRange] = useState('24h');

  useEffect(() => {
    // Generate mock real-time data
    const generateData = () => {
      const hours = [];
      const now = new Date();
      
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        const hour = time?.getHours();
        
        // Simulate peak hours (7-9 AM, 6-8 PM)
        const isPeakMorning = hour >= 7 && hour <= 9;
        const isPeakEvening = hour >= 18 && hour <= 20;
        const baseMultiplier = isPeakMorning || isPeakEvening ? 2.5 : 1;
        
        hours?.push({
          time: time?.toLocaleTimeString('en-IN', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
          }),
          metro: Math.floor((Math.random() * 50000 + 20000) * baseMultiplier),
          bus: Math.floor((Math.random() * 80000 + 30000) * baseMultiplier),
          timestamp: time?.getTime()
        });
      }
      
      return hours;
    };

    setChartData(generateData());

    // Update data every 5 minutes
    const interval = setInterval(() => {
      setChartData(generateData());
    }, 300000);

    return () => clearInterval(interval);
  }, []);

  const formatTooltipValue = (value, name) => {
    const formatted = value >= 100000 
      ? `${(value / 100000)?.toFixed(2)}L` 
      : `${(value / 1000)?.toFixed(1)}K`;
    return [formatted, name === 'metro' ? 'Metro' : 'Bus'];
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const total = payload?.reduce((sum, entry) => sum + entry?.value, 0);
      const totalFormatted = total >= 100000 
        ? `${(total / 100000)?.toFixed(2)}L` 
        : `${(total / 1000)?.toFixed(1)}K`;

      return (
        <div className="bg-popover border border-border rounded-lg shadow-modal p-3">
          <p className="font-heading font-semibold text-sm text-foreground mb-2">
            {label}
          </p>
          {payload?.map((entry) => (
            <p key={entry?.dataKey} className="font-body text-sm" style={{ color: entry?.color }}>
              {`${entry?.name}: ${formatTooltipValue(entry?.value, entry?.dataKey)?.[0]}`}
            </p>
          ))}
          <div className="border-t border-border mt-2 pt-2">
            <p className="font-data text-sm font-medium text-foreground">
              Total: {totalFormatted}
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg p-6 shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Activity" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Real-time Passenger Flow
            </h3>
            <p className="font-body text-sm text-muted-foreground">
              Live ridership patterns across transport modes
            </p>
          </div>
        </div>
        
        {/* Time Range Selector */}
        <div className="flex items-center space-x-2">
          {['24h', '7d', '30d']?.map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`
                px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200
                ${timeRange === range
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
              `}
            >
              {range}
            </button>
          ))}
        </div>
      </div>
      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="metroGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="busGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#20B2AA" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#20B2AA" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="time" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => value >= 100000 ? `${(value / 100000)?.toFixed(1)}L` : `${(value / 1000)?.toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            <Area
              type="monotone"
              dataKey="bus"
              stackId="1"
              stroke="#20B2AA"
              strokeWidth={2}
              fill="url(#busGradient)"
              name="Bus"
            />
            <Area
              type="monotone"
              dataKey="metro"
              stackId="1"
              stroke="#FF6B6B"
              strokeWidth={2}
              fill="url(#metroGradient)"
              name="Metro"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PassengerFlowChart;