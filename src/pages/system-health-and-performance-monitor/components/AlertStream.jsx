import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const AlertStream = ({ alerts }) => {
  const [expandedAlert, setExpandedAlert] = useState(null);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-error';
      case 'warning': return 'text-warning';
      case 'info': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getSeverityBg = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-error/10';
      case 'warning': return 'bg-warning/10';
      case 'info': return 'bg-primary/10';
      default: return 'bg-muted';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return 'AlertTriangle';
      case 'warning': return 'AlertCircle';
      case 'info': return 'Info';
      default: return 'Bell';
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'Asia/Kolkata'
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Live Alerts
        </h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-success connection-pulse" />
          <span className="text-xs text-muted-foreground">Live</span>
        </div>
      </div>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {alerts?.map((alert) => (
          <div
            key={alert?.id}
            className={`p-3 rounded-lg border border-border ${getSeverityBg(alert?.severity)} nav-transition hover:shadow-sm cursor-pointer`}
            onClick={() => setExpandedAlert(expandedAlert === alert?.id ? null : alert?.id)}
          >
            <div className="flex items-start space-x-3">
              <Icon 
                name={getSeverityIcon(alert?.severity)} 
                size={16} 
                className={getSeverityColor(alert?.severity)} 
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground truncate">
                    {alert?.title}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {formatTime(alert?.timestamp)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {alert?.source} • {alert?.severity?.toUpperCase()}
                </p>
                
                {expandedAlert === alert?.id && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-sm text-foreground mb-2">
                      {alert?.description}
                    </p>
                    {alert?.details && (
                      <div className="space-y-1">
                        {Object.entries(alert?.details)?.map(([key, value]) => (
                          <div key={key} className="flex justify-between text-xs">
                            <span className="text-muted-foreground capitalize">
                              {key?.replace('_', ' ')}:
                            </span>
                            <span className="text-foreground font-medium">
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                    {alert?.actions && (
                      <div className="flex space-x-2 mt-3">
                        {alert?.actions?.map((action, index) => (
                          <button
                            key={index}
                            className="px-3 py-1 text-xs bg-primary text-primary-foreground rounded hover:bg-primary/90 nav-transition"
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
              <Icon 
                name={expandedAlert === alert?.id ? "ChevronUp" : "ChevronDown"} 
                size={14} 
                className="text-muted-foreground" 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertStream;