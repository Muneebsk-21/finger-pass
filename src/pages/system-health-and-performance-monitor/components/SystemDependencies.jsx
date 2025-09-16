import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemDependencies = ({ dependencies }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'text-success';
      case 'degraded': return 'text-warning';
      case 'down': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'operational': return 'bg-success/10';
      case 'degraded': return 'bg-warning/10';
      case 'down': return 'bg-error/10';
      default: return 'bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational': return 'CheckCircle';
      case 'degraded': return 'AlertTriangle';
      case 'down': return 'XCircle';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
        System Dependencies
      </h3>
      <div className="space-y-3">
        {dependencies?.map((dep) => (
          <div
            key={dep?.id}
            className={`p-3 rounded-lg border border-border ${getStatusBg(dep?.status)} nav-transition hover:shadow-sm`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Icon 
                  name={dep?.icon} 
                  size={18} 
                  className="text-muted-foreground" 
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {dep?.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {dep?.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Icon 
                  name={getStatusIcon(dep?.status)} 
                  size={16} 
                  className={getStatusColor(dep?.status)} 
                />
                <span className={`text-xs font-medium ${getStatusColor(dep?.status)}`}>
                  {dep?.status?.charAt(0)?.toUpperCase() + dep?.status?.slice(1)}
                </span>
              </div>
            </div>

            {dep?.metrics && (
              <div className="mt-3 pt-3 border-t border-border">
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(dep?.metrics)?.map(([key, value]) => (
                    <div key={key} className="text-center">
                      <p className="text-xs text-muted-foreground capitalize">
                        {key?.replace('_', ' ')}
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemDependencies;