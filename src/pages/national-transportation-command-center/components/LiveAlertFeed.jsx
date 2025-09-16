import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const LiveAlertFeed = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    // Mock alert data
    const mockAlerts = [
      {
        id: 1,
        type: 'critical',
        title: 'Gate Malfunction - Delhi Metro',
        message: 'Gate #45 at Rajiv Chowk station is experiencing technical issues',
        timestamp: new Date(Date.now() - 300000), // 5 minutes ago
        city: 'Delhi NCR',
        resolved: false
      },
      {
        id: 2,
        type: 'warning',
        title: 'High Passenger Volume',
        message: 'Unusual crowd detected at Mumbai Central Bus Terminal',
        timestamp: new Date(Date.now() - 600000), // 10 minutes ago
        city: 'Mumbai',
        resolved: false
      },
      {
        id: 3,
        type: 'info',
        title: 'Maintenance Scheduled',
        message: 'Routine maintenance on Bangalore Metro Line 2 starting at 11:00 PM',
        timestamp: new Date(Date.now() - 900000), // 15 minutes ago
        city: 'Bangalore',
        resolved: false
      },
      {
        id: 4,
        type: 'success',
        title: 'Issue Resolved',
        message: 'Network connectivity restored at Chennai Bus Depot',
        timestamp: new Date(Date.now() - 1200000), // 20 minutes ago
        city: 'Chennai',
        resolved: true
      },
      {
        id: 5,
        type: 'warning',
        title: 'Delayed Service',
        message: 'Metro services delayed by 5 minutes due to signal issues',
        timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
        city: 'Kolkata',
        resolved: false
      }
    ];

    setAlerts(mockAlerts);

    // Simulate new alerts
    const interval = setInterval(() => {
      const newAlert = {
        id: Date.now(),
        type: ['info', 'warning', 'critical']?.[Math.floor(Math.random() * 3)],
        title: 'System Update',
        message: 'New alert generated for testing purposes',
        timestamp: new Date(),
        city: ['Delhi NCR', 'Mumbai', 'Bangalore']?.[Math.floor(Math.random() * 3)],
        resolved: false
      };

      setAlerts(prev => [newAlert, ...prev?.slice(0, 9)]); // Keep only 10 alerts
    }, 60000); // New alert every minute

    return () => clearInterval(interval);
  }, []);

  const getAlertConfig = (type) => {
    switch (type) {
      case 'critical':
        return {
          icon: 'AlertCircle',
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/20'
        };
      case 'warning':
        return {
          icon: 'AlertTriangle',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20'
        };
      case 'info':
        return {
          icon: 'Info',
          color: 'text-primary',
          bgColor: 'bg-primary/10',
          borderColor: 'border-primary/20'
        };
      case 'success':
        return {
          icon: 'CheckCircle',
          color: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success/20'
        };
      default:
        return {
          icon: 'Bell',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/10',
          borderColor: 'border-muted/20'
        };
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="bg-card rounded-lg p-6 shadow-card h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Bell" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Live Alert Feed
            </h3>
            <p className="font-body text-sm text-muted-foreground">
              Real-time system notifications
            </p>
          </div>
        </div>
        
        <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
          <Icon name="Settings" size={16} className="text-muted-foreground" />
        </button>
      </div>
      {/* Alert List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {alerts?.map((alert) => {
          const config = getAlertConfig(alert?.type);
          
          return (
            <div
              key={alert?.id}
              className={`
                p-4 rounded-lg border transition-all duration-200 hover:shadow-card
                ${config?.bgColor} ${config?.borderColor}
                ${alert?.resolved ? 'opacity-60' : ''}
              `}
            >
              <div className="flex items-start space-x-3">
                <div className={`flex-shrink-0 mt-0.5`}>
                  <Icon name={config?.icon} size={16} className={config?.color} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-heading text-sm font-semibold text-foreground truncate">
                      {alert?.title}
                    </h4>
                    <span className="font-body text-xs text-muted-foreground flex-shrink-0 ml-2">
                      {formatTimeAgo(alert?.timestamp)}
                    </span>
                  </div>
                  
                  <p className="font-body text-sm text-muted-foreground mb-2 line-clamp-2">
                    {alert?.message}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-body text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded">
                      {alert?.city}
                    </span>
                    
                    {alert?.resolved && (
                      <span className="font-body text-xs text-success bg-success/10 px-2 py-1 rounded">
                        Resolved
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-border">
        <button className="w-full text-center font-body text-sm text-primary hover:text-primary/80 transition-colors duration-200">
          View All Alerts
        </button>
      </div>
    </div>
  );
};

export default LiveAlertFeed;