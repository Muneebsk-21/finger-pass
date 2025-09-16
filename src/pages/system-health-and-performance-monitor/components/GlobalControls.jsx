import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const GlobalControls = ({ 
  environment, 
  setEnvironment, 
  alertSeverity, 
  setAlertSeverity, 
  refreshInterval, 
  setRefreshInterval,
  isAutoRefresh,
  setIsAutoRefresh,
  onManualRefresh
}) => {
  const environmentOptions = [
    { value: 'production', label: 'Production' },
    { value: 'staging', label: 'Staging' },
    { value: 'development', label: 'Development' }
  ];

  const severityOptions = [
    { value: 'all', label: 'All Alerts' },
    { value: 'critical', label: 'Critical Only' },
    { value: 'warning', label: 'Warning & Above' },
    { value: 'info', label: 'Info & Above' }
  ];

  const intervalOptions = [
    { value: 30, label: '30 seconds' },
    { value: 60, label: '1 minute' },
    { value: 120, label: '2 minutes' },
    { value: 300, label: '5 minutes' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div className="flex items-center space-x-2">
          <Icon name="Settings" size={20} className="text-primary" />
          <h2 className="text-lg font-heading font-semibold text-foreground">
            System Controls
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          {/* Environment Selector */}
          <div className="w-full sm:w-auto">
            <Select
              options={environmentOptions}
              value={environment}
              onChange={setEnvironment}
              placeholder="Select Environment"
              className="min-w-[140px]"
            />
          </div>

          {/* Alert Severity Filter */}
          <div className="w-full sm:w-auto">
            <Select
              options={severityOptions}
              value={alertSeverity}
              onChange={setAlertSeverity}
              placeholder="Filter Alerts"
              className="min-w-[140px]"
            />
          </div>

          {/* Refresh Controls */}
          <div className="flex items-center space-x-2">
            <div className="w-full sm:w-auto">
              <Select
                options={intervalOptions}
                value={refreshInterval}
                onChange={setRefreshInterval}
                placeholder="Refresh Rate"
                className="min-w-[120px]"
                disabled={!isAutoRefresh}
              />
            </div>

            <Button
              variant={isAutoRefresh ? "default" : "outline"}
              size="icon"
              onClick={() => setIsAutoRefresh(!isAutoRefresh)}
              className="shrink-0"
            >
              <Icon name={isAutoRefresh ? "Pause" : "Play"} size={16} />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={onManualRefresh}
              className="shrink-0"
            >
              <Icon name="RefreshCw" size={16} />
            </Button>
          </div>
        </div>
      </div>
      {/* Status Indicators */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-success connection-pulse" />
            <span className="text-xs text-muted-foreground">
              Connected to {environment}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={12} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              Last updated: {new Date()?.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                timeZone: 'Asia/Kolkata'
              })} IST
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-muted-foreground">
            Auto-refresh: {isAutoRefresh ? 'ON' : 'OFF'}
          </span>
          {isAutoRefresh && (
            <span className="text-xs text-primary">
              Every {refreshInterval}s
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default GlobalControls;