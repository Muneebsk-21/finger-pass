import React from 'react';
import Icon from '../../../components/AppIcon';

const KPICard = ({ title, value, unit, trend, trendValue, icon, color = 'primary' }) => {
  const formatValue = (val) => {
    if (val >= 10000000) { // 1 Crore
      return `${(val / 10000000)?.toFixed(2)} Cr`;
    } else if (val >= 100000) { // 1 Lakh
      return `${(val / 100000)?.toFixed(2)} L`;
    } else if (val >= 1000) {
      return `${(val / 1000)?.toFixed(1)}K`;
    }
    return val?.toLocaleString('en-IN');
  };

  const getTrendConfig = () => {
    if (trend === 'up') {
      return {
        icon: 'TrendingUp',
        color: 'text-success',
        bgColor: 'bg-success/10'
      };
    } else if (trend === 'down') {
      return {
        icon: 'TrendingDown',
        color: 'text-error',
        bgColor: 'bg-error/10'
      };
    } else {
      return {
        icon: 'Minus',
        color: 'text-muted-foreground',
        bgColor: 'bg-muted/50'
      };
    }
  };

  const trendConfig = getTrendConfig();
  const colorClass = color === 'primary' ? 'text-primary' : `text-${color}`;

  return (
    <div className="bg-card rounded-lg p-6 shadow-card hover-lift transition-all duration-200">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className={`flex items-center justify-center w-12 h-12 bg-${color}/10 rounded-lg`}>
          <Icon name={icon} size={24} className={colorClass} />
        </div>
        {trendValue && (
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${trendConfig?.bgColor}`}>
            <Icon name={trendConfig?.icon} size={14} className={trendConfig?.color} />
            <span className={`font-data text-xs font-medium ${trendConfig?.color}`}>
              {trendValue}%
            </span>
          </div>
        )}
      </div>
      {/* Content */}
      <div className="space-y-2">
        <h3 className="font-heading text-sm font-medium text-muted-foreground uppercase tracking-wide">
          {title}
        </h3>
        <div className="flex items-baseline space-x-2">
          <span className="font-data text-3xl font-bold text-foreground">
            {formatValue(value)}
          </span>
          {unit && (
            <span className="font-body text-sm text-muted-foreground">
              {unit}
            </span>
          )}
        </div>
      </div>
      {/* Sparkline placeholder */}
      <div className="mt-4 h-8 bg-muted/30 rounded flex items-end justify-between px-1">
        {[...Array(12)]?.map((_, i) => (
          <div
            key={i}
            className={`w-1 bg-${color}/60 rounded-t`}
            style={{ height: `${Math.random() * 100}%` }}
          />
        ))}
      </div>
    </div>
  );
};

export default KPICard;