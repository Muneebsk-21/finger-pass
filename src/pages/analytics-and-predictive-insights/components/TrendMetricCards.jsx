import React from 'react';
import Icon from '../../../components/AppIcon';

const TrendMetricCards = () => {
  const metrics = [
    {
      id: 'ridership_growth',
      title: 'Ridership Growth',
      value: '+12.4%',
      change: '+2.1%',
      changeType: 'positive',
      period: 'vs Last Quarter',
      confidence: '94%',
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10',
      description: 'Quarterly ridership increase across all metro networks'
    },
    {
      id: 'seasonal_pattern',
      title: 'Seasonal Impact',
      value: 'High',
      change: '+8.7%',
      changeType: 'positive',
      period: 'Festival Season',
      confidence: '89%',
      icon: 'Calendar',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      description: 'Elevated ridership during festival periods'
    },
    {
      id: 'capacity_forecast',
      title: 'Capacity Utilization',
      value: '78.2%',
      change: '+5.3%',
      changeType: 'positive',
      period: 'Peak Hours',
      confidence: '91%',
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      description: 'Average capacity utilization during peak hours'
    },
    {
      id: 'revenue_projection',
      title: 'Revenue Forecast',
      value: '₹2.8Cr',
      change: '+15.2%',
      changeType: 'positive',
      period: 'Next Quarter',
      confidence: '87%',
      icon: 'IndianRupee',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      description: 'Projected quarterly revenue based on current trends'
    }
  ];

  const formatConfidence = (confidence) => {
    const value = parseInt(confidence);
    if (value >= 90) return { text: 'High', color: 'text-success' };
    if (value >= 80) return { text: 'Medium', color: 'text-warning' };
    return { text: 'Low', color: 'text-error' };
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const confidenceLevel = formatConfidence(metric.confidence);
        
        return (
          <div
            key={metric.id}
            className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                <Icon 
                  name={metric.icon} 
                  size={20} 
                  className={metric.color} 
                />
              </div>
              <div className="text-right">
                <div className={`text-xs font-medium ${confidenceLevel.color}`}>
                  {confidenceLevel.text} Confidence
                </div>
                <div className="text-xs text-muted-foreground">
                  {metric.confidence}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </h3>
              
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-heading font-semibold text-card-foreground">
                  {metric.value}
                </span>
                <div className="flex items-center space-x-1">
                  <Icon 
                    name={metric.changeType === 'positive' ? 'ArrowUp' : 'ArrowDown'} 
                    size={14} 
                    className={metric.changeType === 'positive' ? 'text-success' : 'text-error'} 
                  />
                  <span className={`text-sm font-medium ${
                    metric.changeType === 'positive' ? 'text-success' : 'text-error'
                  }`}>
                    {metric.change}
                  </span>
                </div>
              </div>

              <div className="text-xs text-muted-foreground">
                {metric.period}
              </div>

              <div className="pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {metric.description}
                </p>
              </div>
            </div>

            {/* Trend Indicator */}
            <div className="mt-3 pt-2 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Trend</span>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((bar) => (
                    <div
                      key={bar}
                      className={`w-1 h-3 rounded-full ${
                        bar <= (metric.changeType === 'positive' ? 4 : 2)
                          ? metric.color.replace('text-', 'bg-')
                          : 'bg-muted'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TrendMetricCards;