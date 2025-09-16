import React from 'react';
import Icon from '../../../components/AppIcon';

const AlertStatusIndicator = ({ alertLevel = 'normal', alertCount = 0 }) => {
  const getAlertConfig = () => {
    switch (alertLevel) {
      case 'critical':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/20',
          icon: 'AlertTriangle',
          label: 'Critical',
          pulse: true
        };
      case 'warning':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
          icon: 'AlertCircle',
          label: 'Warning',
          pulse: false
        };
      case 'normal':
      default:
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success/20',
          icon: 'CheckCircle',
          label: 'Normal',
          pulse: false
        };
    }
  };

  const config = getAlertConfig();

  return (
    <div className={`flex items-center space-x-3 px-4 py-2 ${config?.bgColor} rounded-lg border ${config?.borderColor}`}>
      <div className="relative">
        <Icon 
          name={config?.icon} 
          size={20} 
          className={`${config?.color} ${config?.pulse ? 'connection-pulse' : ''}`} 
        />
        {alertCount > 0 && (
          <div className="absolute -top-2 -right-2 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center font-semibold">
            {alertCount > 99 ? '99+' : alertCount}
          </div>
        )}
      </div>
      <div>
        <div className={`text-sm font-semibold ${config?.color}`}>
          {config?.label}
        </div>
        <div className="text-xs text-muted-foreground">
          System Status
        </div>
      </div>
    </div>
  );
};

export default AlertStatusIndicator;