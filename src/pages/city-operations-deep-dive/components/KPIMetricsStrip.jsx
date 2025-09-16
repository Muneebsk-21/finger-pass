import React from 'react';
import Icon from '../../../components/AppIcon';

const KPIMetricsStrip = ({ selectedCity }) => {
  const getCityMetrics = (city) => {
    const baseMetrics = {
      delhi: {
        ridership: { current: 2847563, previous: 2756432, unit: 'passengers' },
        gateStatus: { operational: 2278, total: 2285, percentage: 99.7 },
        capacity: { current: 78.4, peak: 89.2, unit: '%' },
        alerts: { critical: 2, warning: 8, total: 10 },
        revenue: { current: 4.2, previous: 3.9, unit: '₹ Cr' },
        satisfaction: { score: 4.3, previous: 4.1, unit: '/5' }
      },
      mumbai: {
        ridership: { current: 1245678, previous: 1198765, unit: 'passengers' },
        gateStatus: { operational: 368, total: 372, percentage: 98.9 },
        capacity: { current: 82.1, peak: 91.5, unit: '%' },
        alerts: { critical: 1, warning: 5, total: 6 },
        revenue: { current: 1.8, previous: 1.7, unit: '₹ Cr' },
        satisfaction: { score: 4.2, previous: 4.0, unit: '/5' }
      },
      bangalore: {
        ridership: { current: 987432, previous: 945621, unit: 'passengers' },
        gateStatus: { operational: 318, total: 320, percentage: 99.4 },
        capacity: { current: 75.6, peak: 86.3, unit: '%' },
        alerts: { critical: 0, warning: 3, total: 3 },
        revenue: { current: 1.4, previous: 1.3, unit: '₹ Cr' },
        satisfaction: { score: 4.4, previous: 4.2, unit: '/5' }
      }
    };
    
    return baseMetrics?.[city] || baseMetrics?.delhi;
  };

  const metrics = getCityMetrics(selectedCity);

  const formatNumber = (num) => {
    if (num >= 10000000) return `${(num / 10000000)?.toFixed(1)} Cr`;
    if (num >= 100000) return `${(num / 100000)?.toFixed(1)} L`;
    if (num >= 1000) return `${(num / 1000)?.toFixed(1)}K`;
    return num?.toString();
  };

  const getChangeIndicator = (current, previous) => {
    const change = ((current - previous) / previous) * 100;
    const isPositive = change > 0;
    return {
      value: Math.abs(change)?.toFixed(1),
      isPositive,
      icon: isPositive ? 'TrendingUp' : 'TrendingDown',
      color: isPositive ? 'text-success' : 'text-error'
    };
  };

  const kpiCards = [
    {
      title: 'Daily Ridership',
      value: formatNumber(metrics?.ridership?.current),
      unit: 'passengers',
      icon: 'Users',
      change: getChangeIndicator(metrics?.ridership?.current, metrics?.ridership?.previous),
      color: 'bg-primary/10 text-primary'
    },
    {
      title: 'Gate Operations',
      value: `${metrics?.gateStatus?.operational}/${metrics?.gateStatus?.total}`,
      unit: `${metrics?.gateStatus?.percentage}% operational`,
      icon: 'DoorOpen',
      change: { value: '0.2', isPositive: true, icon: 'TrendingUp', color: 'text-success' },
      color: 'bg-success/10 text-success'
    },
    {
      title: 'Peak Capacity',
      value: `${metrics?.capacity?.current}%`,
      unit: `Peak: ${metrics?.capacity?.peak}%`,
      icon: 'BarChart3',
      change: { value: '2.1', isPositive: false, icon: 'TrendingDown', color: 'text-warning' },
      color: 'bg-warning/10 text-warning'
    },
    {
      title: 'Active Alerts',
      value: metrics?.alerts?.total,
      unit: `${metrics?.alerts?.critical} critical, ${metrics?.alerts?.warning} warning`,
      icon: 'AlertTriangle',
      change: { value: '1', isPositive: false, icon: 'TrendingDown', color: 'text-success' },
      color: metrics?.alerts?.critical > 0 ? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'
    },
    {
      title: 'Revenue Today',
      value: `₹${metrics?.revenue?.current} Cr`,
      unit: 'daily collection',
      icon: 'IndianRupee',
      change: getChangeIndicator(metrics?.revenue?.current, metrics?.revenue?.previous),
      color: 'bg-accent/10 text-accent'
    },
    {
      title: 'Satisfaction',
      value: metrics?.satisfaction?.score,
      unit: `${metrics?.satisfaction?.unit} rating`,
      icon: 'Star',
      change: getChangeIndicator(metrics?.satisfaction?.score, metrics?.satisfaction?.previous),
      color: 'bg-secondary/10 text-secondary'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {kpiCards?.map((card, index) => (
        <div key={index} className="bg-card rounded-lg border border-border p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className={`p-2 rounded-lg ${card?.color}`}>
              <Icon name={card?.icon} size={20} />
            </div>
            <div className={`flex items-center space-x-1 text-xs ${card?.change?.color}`}>
              <Icon name={card?.change?.icon} size={12} />
              <span>{card?.change?.value}%</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <h3 className="text-sm font-medium text-muted-foreground">{card?.title}</h3>
            <p className="text-2xl font-heading font-semibold text-foreground">{card?.value}</p>
            <p className="text-xs text-muted-foreground">{card?.unit}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPIMetricsStrip;