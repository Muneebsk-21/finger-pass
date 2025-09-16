import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricCard = ({ title, value, unit, status, trend, icon, description }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'healthy': return 'text-success';
      case 'warning': return 'text-warning';
      case 'critical': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBg = () => {
    switch (status) {
      case 'healthy': return 'bg-success/10';
      case 'warning': return 'bg-warning/10';
      case 'critical': return 'bg-error/10';
      default: return 'bg-muted';
    }
  };

  const getTrendIcon = () => {
    if (trend > 0) return 'TrendingUp';
    if (trend < 0) return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = () => {
    if (trend > 0) return 'text-success';
    if (trend < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  return (
    <div className={`p-4 rounded-lg border border-border ${getStatusBg()} nav-transition hover:shadow-md`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2 rounded-lg ${getStatusBg()}`}>
          <Icon name={icon} size={20} className={getStatusColor()} />
        </div>
        <div className="flex items-center space-x-1">
          <Icon name={getTrendIcon()} size={14} className={getTrendColor()} />
          <span className={`text-xs font-medium ${getTrendColor()}`}>
            {Math.abs(trend)}%
          </span>
        </div>
      </div>
      
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className="flex items-baseline space-x-1">
          <span className="text-2xl font-heading font-semibold text-foreground">
            {value}
          </span>
          {unit && (
            <span className="text-sm text-muted-foreground">{unit}</span>
          )}
        </div>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
};

export default MetricCard;