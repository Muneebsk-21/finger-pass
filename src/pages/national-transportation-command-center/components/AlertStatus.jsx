import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const AlertStatus = () => {
  const [alertLevel, setAlertLevel] = useState('normal');
  const [activeAlerts, setActiveAlerts] = useState(0);

  useEffect(() => {
    // Simulate real-time alert monitoring
    const updateAlerts = () => {
      const alertCount = Math.floor(Math.random() * 5);
      setActiveAlerts(alertCount);
      
      if (alertCount === 0) {
        setAlertLevel('normal');
      } else if (alertCount <= 2) {
        setAlertLevel('warning');
      } else {
        setAlertLevel('critical');
      }
    };

    updateAlerts();
    const interval = setInterval(updateAlerts, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getAlertConfig = () => {
    switch (alertLevel) {
      case 'normal':
        return {
          icon: 'Shield',
          color: 'text-success',
          bgColor: 'bg-success/10',
          label: 'All Systems Normal',
          pulse: false
        };
      case 'warning':
        return {
          icon: 'AlertTriangle',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          label: 'Minor Issues Detected',
          pulse: true
        };
      case 'critical':
        return {
          icon: 'AlertCircle',
          color: 'text-error',
          bgColor: 'bg-error/10',
          label: 'Critical Alerts Active',
          pulse: true
        };
      default:
        return {
          icon: 'Shield',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          label: 'Status Unknown',
          pulse: false
        };
    }
  };

  const alertConfig = getAlertConfig();

  return (
    <div className="flex items-center space-x-3 bg-card rounded-lg px-4 py-3 shadow-card">
      <div className={`
        flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300
        ${alertConfig?.bgColor} ${alertConfig?.pulse ? 'animate-pulse' : ''}
      `}>
        <Icon 
          name={alertConfig?.icon} 
          size={20} 
          className={alertConfig?.color}
        />
      </div>
      <div className="flex flex-col">
        <div className={`font-heading text-sm font-semibold ${alertConfig?.color}`}>
          {alertConfig?.label}
        </div>
        <div className="font-body text-xs text-muted-foreground">
          {activeAlerts > 0 ? `${activeAlerts} active alerts` : 'No active alerts'}
        </div>
      </div>
    </div>
  );
};

export default AlertStatus;