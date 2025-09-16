import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ConnectionStatus = () => {
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    // Simulate connection status monitoring
    const interval = setInterval(() => {
      const statuses = ['connected', 'warning', 'error'];
      const weights = [0.8, 0.15, 0.05]; // 80% connected, 15% warning, 5% error
      const random = Math.random();
      let cumulativeWeight = 0;
      let selectedStatus = 'connected';

      for (let i = 0; i < statuses?.length; i++) {
        cumulativeWeight += weights?.[i];
        if (random <= cumulativeWeight) {
          selectedStatus = statuses?.[i];
          break;
        }
      }

      setConnectionStatus(selectedStatus);
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusConfig = () => {
    switch (connectionStatus) {
      case 'connected':
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success/20',
          icon: 'Wifi',
          label: 'Connected',
          description: 'Real-time data streaming'
        };
      case 'warning':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
          icon: 'WifiOff',
          label: 'Delayed',
          description: 'Data sync delayed'
        };
      case 'error':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/20',
          icon: 'AlertTriangle',
          label: 'Offline',
          description: 'Connection lost'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          borderColor: 'border-border',
          icon: 'Circle',
          label: 'Unknown',
          description: 'Status unknown'
        };
    }
  };

  const config = getStatusConfig();

  const formatLastUpdate = (date) => {
    return date?.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className={`flex items-center space-x-3 px-4 py-2 ${config?.bgColor} rounded-lg border ${config?.borderColor}`}>
      <div className="relative">
        <Icon 
          name={config?.icon} 
          size={20} 
          className={`${config?.color} ${connectionStatus === 'connected' ? 'connection-pulse' : ''}`} 
        />
      </div>
      <div>
        <div className={`text-sm font-semibold ${config?.color}`}>
          {config?.label}
        </div>
        <div className="text-xs text-muted-foreground">
          Updated: {formatLastUpdate(lastUpdate)}
        </div>
      </div>
    </div>
  );
};

export default ConnectionStatus;