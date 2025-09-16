import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, ScatterChart, Scatter, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnalyticsChartTabs = () => {
  const [activeTab, setActiveTab] = useState('trends');

  const tabs = [
    {
      id: 'trends',
      label: 'Trend Analysis',
      icon: 'TrendingUp',
      description: 'Historical ridership patterns and growth trends'
    },
    {
      id: 'predictive',
      label: 'Predictive Modeling',
      icon: 'Zap',
      description: 'Forecasted ridership with confidence intervals'
    },
    {
      id: 'correlation',
      label: 'Correlation Analysis',
      icon: 'GitBranch',
      description: 'Weather and event impact analysis'
    },
    {
      id: 'comparative',
      label: 'City Comparison',
      icon: 'BarChart3',
      description: 'Multi-city performance benchmarking'
    }
  ];

  // Mock data for trend analysis
  const trendData = [
    { month: 'Jan', delhi: 45.2, mumbai: 38.7, bangalore: 28.4, kolkata: 22.1 },
    { month: 'Feb', delhi: 47.8, mumbai: 41.2, bangalore: 30.1, kolkata: 23.8 },
    { month: 'Mar', delhi: 52.3, mumbai: 44.6, bangalore: 33.7, kolkata: 25.9 },
    { month: 'Apr', delhi: 48.9, mumbai: 42.1, bangalore: 31.8, kolkata: 24.2 },
    { month: 'May', delhi: 44.6, mumbai: 39.3, bangalore: 29.5, kolkata: 22.7 },
    { month: 'Jun', delhi: 41.2, mumbai: 36.8, bangalore: 27.3, kolkata: 21.4 },
    { month: 'Jul', delhi: 43.7, mumbai: 38.9, bangalore: 28.9, kolkata: 22.8 },
    { month: 'Aug', delhi: 46.8, mumbai: 41.7, bangalore: 31.2, kolkata: 24.1 },
    { month: 'Sep', delhi: 49.2, mumbai: 43.4, bangalore: 32.8, kolkata: 25.3 },
    { month: 'Oct', delhi: 53.7, mumbai: 46.2, bangalore: 35.1, kolkata: 27.2 },
    { month: 'Nov', delhi: 51.4, mumbai: 44.8, bangalore: 33.9, kolkata: 26.1 },
    { month: 'Dec', delhi: 48.9, mumbai: 42.6, bangalore: 32.2, kolkata: 24.8 }
  ];

  // Mock data for predictive modeling
  const predictiveData = [
    { month: 'Jan 24', actual: 45.2, predicted: 44.8, upper: 47.1, lower: 42.5 },
    { month: 'Feb 24', actual: 47.8, predicted: 47.2, upper: 49.8, lower: 44.6 },
    { month: 'Mar 24', actual: 52.3, predicted: 51.7, upper: 54.6, lower: 48.8 },
    { month: 'Apr 24', actual: null, predicted: 53.2, upper: 56.4, lower: 50.0 },
    { month: 'May 24', actual: null, predicted: 49.8, upper: 52.7, lower: 46.9 },
    { month: 'Jun 24', actual: null, predicted: 46.4, upper: 49.1, lower: 43.7 },
    { month: 'Jul 24', actual: null, predicted: 48.9, upper: 51.8, lower: 46.0 },
    { month: 'Aug 24', actual: null, predicted: 52.1, upper: 55.3, lower: 48.9 }
  ];

  // Mock data for correlation analysis
  const correlationData = [
    { temperature: 15, ridership: 42.3, rainfall: 0, event: 'Normal' },
    { temperature: 18, ridership: 45.7, rainfall: 2, event: 'Normal' },
    { temperature: 22, ridership: 48.9, rainfall: 0, event: 'Normal' },
    { temperature: 28, ridership: 44.2, rainfall: 15, event: 'Normal' },
    { temperature: 32, ridership: 38.6, rainfall: 45, event: 'Normal' },
    { temperature: 25, ridership: 62.4, rainfall: 0, event: 'Festival' },
    { temperature: 20, ridership: 58.9, rainfall: 5, event: 'Festival' },
    { temperature: 30, ridership: 35.2, rainfall: 80, event: 'Heavy Rain' },
    { temperature: 27, ridership: 39.8, rainfall: 25, event: 'Light Rain' }
  ];

  // Mock data for city comparison radar
  const radarData = [
    { metric: 'Ridership Growth', delhi: 85, mumbai: 78, bangalore: 92, kolkata: 65 },
    { metric: 'Capacity Utilization', delhi: 88, mumbai: 95, bangalore: 72, kolkata: 68 },
    { metric: 'Revenue per Passenger', delhi: 76, mumbai: 82, bangalore: 88, kolkata: 58 },
    { metric: 'System Reliability', delhi: 94, mumbai: 89, bangalore: 91, kolkata: 87 },
    { metric: 'Customer Satisfaction', delhi: 81, mumbai: 77, bangalore: 86, kolkata: 79 },
    { metric: 'Operational Efficiency', delhi: 87, mumbai: 84, bangalore: 89, kolkata: 73 }
  ];

  const renderTrendChart = () => (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={trendData}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
        <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
        <YAxis stroke="#6B7280" fontSize={12} />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: '#FFFFFF', 
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            fontSize: '12px'
          }}
          formatter={(value) => [`${value}L`, 'Ridership']}
        />
        <Legend />
        <Line type="monotone" dataKey="delhi" stroke="#F97316" strokeWidth={2} name="Delhi Metro" />
        <Line type="monotone" dataKey="mumbai" stroke="#1E3A8A" strokeWidth={2} name="Mumbai Metro" />
        <Line type="monotone" dataKey="bangalore" stroke="#16A34A" strokeWidth={2} name="Bangalore Metro" />
        <Line type="monotone" dataKey="kolkata" stroke="#DC2626" strokeWidth={2} name="Kolkata Metro" />
      </LineChart>
    </ResponsiveContainer>
  );

  const renderPredictiveChart = () => (
    <ResponsiveContainer width="100%" height={400}>
      <AreaChart data={predictiveData}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
        <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
        <YAxis stroke="#6B7280" fontSize={12} />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: '#FFFFFF', 
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            fontSize: '12px'
          }}
          formatter={(value) => [`${value}L`, 'Ridership']}
        />
        <Legend />
        <Area type="monotone" dataKey="upper" stackId="1" stroke="none" fill="#F97316" fillOpacity={0.1} name="Upper Bound" />
        <Area type="monotone" dataKey="lower" stackId="1" stroke="none" fill="#FFFFFF" name="Lower Bound" />
        <Line type="monotone" dataKey="actual" stroke="#16A34A" strokeWidth={2} name="Actual" />
        <Line type="monotone" dataKey="predicted" stroke="#F97316" strokeWidth={2} strokeDasharray="5 5" name="Predicted" />
      </AreaChart>
    </ResponsiveContainer>
  );

  const renderCorrelationChart = () => (
    <ResponsiveContainer width="100%" height={400}>
      <ScatterChart data={correlationData}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
        <XAxis dataKey="temperature" stroke="#6B7280" fontSize={12} name="Temperature (°C)" />
        <YAxis dataKey="ridership" stroke="#6B7280" fontSize={12} name="Ridership (Lakhs)" />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: '#FFFFFF', 
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            fontSize: '12px'
          }}
          formatter={(value, name) => {
            if (name === 'ridership') return [`${value}L`, 'Ridership'];
            if (name === 'temperature') return [`${value}°C`, 'Temperature'];
            return [value, name];
          }}
        />
        <Scatter dataKey="ridership" fill="#F97316" />
      </ScatterChart>
    </ResponsiveContainer>
  );

  const renderRadarChart = () => (
    <ResponsiveContainer width="100%" height={400}>
      <RadarChart data={radarData}>
        <PolarGrid stroke="rgba(0,0,0,0.1)" />
        <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: '#6B7280' }} />
        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: '#6B7280' }} />
        <Radar name="Delhi" dataKey="delhi" stroke="#F97316" fill="#F97316" fillOpacity={0.1} strokeWidth={2} />
        <Radar name="Mumbai" dataKey="mumbai" stroke="#1E3A8A" fill="#1E3A8A" fillOpacity={0.1} strokeWidth={2} />
        <Radar name="Bangalore" dataKey="bangalore" stroke="#16A34A" fill="#16A34A" fillOpacity={0.1} strokeWidth={2} />
        <Radar name="Kolkata" dataKey="kolkata" stroke="#DC2626" fill="#DC2626" fillOpacity={0.1} strokeWidth={2} />
        <Legend />
      </RadarChart>
    </ResponsiveContainer>
  );

  const renderChart = () => {
    switch (activeTab) {
      case 'trends':
        return renderTrendChart();
      case 'predictive':
        return renderPredictiveChart();
      case 'correlation':
        return renderCorrelationChart();
      case 'comparative':
        return renderRadarChart();
      default:
        return renderTrendChart();
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <div className="flex flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium transition-colors duration-200 border-b-2 ${
                activeTab === tab.id
                  ? 'border-primary text-primary bg-primary/5'
                  : 'border-transparent text-muted-foreground hover:text-card-foreground hover:bg-muted/50'
              }`}
            >
              <Icon name={tab.icon} size={16} />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chart Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-heading font-semibold text-card-foreground">
              {tabs.find(tab => tab.id === activeTab)?.label}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {tabs.find(tab => tab.id === activeTab)?.description}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
            <Button variant="outline" size="sm" iconName="Maximize2">
              Fullscreen
            </Button>
          </div>
        </div>
      </div>

      {/* Chart Content */}
      <div className="p-4">
        {renderChart()}
      </div>

      {/* Chart Controls */}
      <div className="p-4 border-t border-border bg-muted/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="ZoomIn" size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Brush & Zoom enabled</span>
            </div>
            {activeTab === 'predictive' && (
              <div className="flex items-center space-x-2">
                <Icon name="Target" size={16} className="text-success" />
                <span className="text-sm text-success">Model Accuracy: 91.2%</span>
              </div>
            )}
          </div>
          <div className="text-xs text-muted-foreground">
            Last updated: {new Date().toLocaleString('en-IN')}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsChartTabs;