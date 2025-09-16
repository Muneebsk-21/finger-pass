import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const ConnectionStatus = () => {
  const [connectionState, setConnectionState] = useState({
    status: 'connected', // 'connected', 'connecting', 'disconnected'
    lastUpdate: new Date(),
    latency: 45
  });

  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Simulate real-time connection monitoring
    const interval = setInterval(() => {
      // Simulate occasional connection fluctuations for realism
      const random = Math.random();
      let newStatus = 'connected';
      let newLatency = 30 + Math.floor(Math.random() * 40);

      if (random < 0.05) {
        newStatus = 'connecting';
        newLatency = 0;
      } else if (random < 0.02) {
        newStatus = 'disconnected';
        newLatency = 0;
      }

      setConnectionState(prev => ({
        ...prev,
        status: newStatus,
        lastUpdate: new Date(),
        latency: newLatency
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusConfig = () => {
    switch (connectionState?.status) {
      case 'connected':
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          icon: 'Wifi',
          label: 'Connected',
          pulse: false
        };
      case 'connecting':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          icon: 'Loader2',
          label: 'Connecting',
          pulse: true
        };
      case 'disconnected':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          icon: 'WifiOff',
          label: 'Disconnected',
          pulse: true
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          icon: 'Wifi',
          label: 'Unknown',
          pulse: false
        };
    }
  };

  const statusConfig = getStatusConfig();
  const formatTime = (date) => {
    return date?.toLocaleTimeString('en-IN', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowDetails(!showDetails)}
        className={`
          flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200
          hover:bg-muted focus-ring ${statusConfig?.bgColor}
        `}
        title={`System Status: ${statusConfig?.label}`}
      >
        <div className="relative">
          <Icon
            name={statusConfig?.icon}
            size={16}
            className={`${statusConfig?.color} ${statusConfig?.icon === 'Loader2' ? 'animate-spin' : ''}`}
          />
          {statusConfig?.pulse && (
            <div className={`absolute inset-0 rounded-full ${statusConfig?.color?.replace('text-', 'bg-')} opacity-20 animate-ping`} />
          )}
        </div>
        
        <div className="hidden lg:block">
          <div className={`text-xs font-medium font-body ${statusConfig?.color}`}>
            {statusConfig?.label}
          </div>
          {connectionState?.status === 'connected' && (
            <div className="text-xs text-muted-foreground font-data">
              {connectionState?.latency}ms
            </div>
          )}
        </div>
      </button>
      {/* Connection Details Dropdown */}
      {showDetails && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-popover border border-border rounded-lg shadow-modal z-dropdown">
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium font-body text-popover-foreground">
                System Status
              </span>
              <div className={`flex items-center space-x-1 ${statusConfig?.color}`}>
                <Icon name={statusConfig?.icon} size={14} />
                <span className="text-sm font-medium">{statusConfig?.label}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs font-body">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Update:</span>
                <span className="font-data text-popover-foreground">
                  {formatTime(connectionState?.lastUpdate)}
                </span>
              </div>
              
              {connectionState?.status === 'connected' && (
                <>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Latency:</span>
                    <span className="font-data text-popover-foreground">
                      {connectionState?.latency}ms
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Data Stream:</span>
                    <span className="text-success font-medium">Active</span>
                  </div>
                </>
              )}
              
              <div className="flex justify-between">
                <span className="text-muted-foreground">Server:</span>
                <span className="font-data text-popover-foreground">IN-GOV-01</span>
              </div>
            </div>

            {connectionState?.status === 'disconnected' && (
              <div className="pt-2 border-t border-border">
                <button className="w-full px-3 py-2 bg-primary text-primary-foreground rounded-md text-xs font-medium hover:bg-primary/90 transition-colors">
                  Reconnect
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ConnectionStatus;