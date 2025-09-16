import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend } from 'recharts';

const ComparisonChart = ({ title }) => {
  const comparisonData = [
    {
      metric: 'Ridership Growth',
      Delhi: 85,
      Mumbai: 92,
      Bangalore: 78,
      Chennai: 71,
      Hyderabad: 88
    },
    {
      metric: 'System Efficiency',
      Delhi: 94,
      Mumbai: 89,
      Bangalore: 91,
      Chennai: 87,
      Hyderabad: 85
    },
    {
      metric: 'Revenue Performance',
      Delhi: 88,
      Mumbai: 95,
      Bangalore: 82,
      Chennai: 76,
      Hyderabad: 84
    },
    {
      metric: 'Customer Satisfaction',
      Delhi: 91,
      Mumbai: 87,
      Bangalore: 93,
      Chennai: 89,
      Hyderabad: 90
    },
    {
      metric: 'Network Coverage',
      Delhi: 96,
      Mumbai: 84,
      Bangalore: 75,
      Chennai: 82,
      Hyderabad: 79
    },
    {
      metric: 'Digital Adoption',
      Delhi: 89,
      Mumbai: 94,
      Bangalore: 97,
      Chennai: 83,
      Hyderabad: 91
    }
  ];

  const cityColors = {
    Delhi: '#F97316',
    Mumbai: '#3B82F6',
    Bangalore: '#16A34A',
    Chennai: '#DC2626',
    Hyderabad: '#8B5CF6'
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          {title || 'City Performance Comparison'}
        </h3>
        <div className="text-sm text-muted-foreground">
          Multi-dimensional Analysis
        </div>
      </div>
      <div className="w-full h-96">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={comparisonData}>
            <PolarGrid stroke="rgba(0,0,0,0.1)" />
            <PolarAngleAxis 
              tick={{ fontSize: 11, fill: '#6B7280' }}
              className="text-xs"
            />
            <PolarRadiusAxis 
              angle={90}
              domain={[0, 100]}
              tick={{ fontSize: 10, fill: '#6B7280' }}
            />
            
            {Object.entries(cityColors)?.map(([city, color]) => (
              <Radar
                key={city}
                name={city}
                dataKey={city}
                stroke={color}
                fill={color}
                fillOpacity={0.1}
                strokeWidth={2}
              />
            ))}
            
            <Legend 
              wrapperStyle={{ fontSize: '12px' }}
              iconType="line"
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          {Object.entries(cityColors)?.map(([city, color]) => {
            const avgScore = comparisonData?.reduce((sum, item) => sum + item?.[city], 0) / comparisonData?.length;
            return (
              <div key={city} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-foreground font-medium">{city}</span>
                </div>
                <span className="text-muted-foreground">
                  {avgScore?.toFixed(1)}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ComparisonChart;