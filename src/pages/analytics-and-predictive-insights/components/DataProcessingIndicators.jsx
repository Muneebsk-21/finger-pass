import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const DataProcessingIndicators = () => {
  const [refreshStatus, setRefreshStatus] = useState('idle');
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [processingQueue, setProcessingQueue] = useState([]);

  // Mock processing queue data
  const mockProcessingTasks = [
    {
      id: 'model_refresh',
      name: 'Predictive Model Refresh',
      status: 'processing',
      progress: 67,
      eta: '2 min',
      priority: 'high'
    },
    {
      id: 'data_validation',
      name: 'Data Quality Validation',
      status: 'queued',
      progress: 0,
      eta: '5 min',
      priority: 'medium'
    },
    {
      id: 'correlation_analysis',
      name: 'Correlation Matrix Update',
      status: 'completed',
      progress: 100,
      eta: 'Done',
      priority: 'low'
    }
  ];

  const dataQualityMetrics = [
    {
      source: 'Delhi Metro API',
      status: 'healthy',
      latency: '120ms',
      accuracy: '99.2%',
      lastUpdate: '30s ago',
      records: '2.4M'
    },
    {
      source: 'Mumbai Metro API',
      status: 'healthy',
      latency: '95ms',
      accuracy: '98.8%',
      lastUpdate: '45s ago',
      records: '1.8M'
    },
    {
      source: 'Bangalore Metro API',
      status: 'warning',
      latency: '340ms',
      accuracy: '97.1%',
      lastUpdate: '2m ago',
      records: '1.2M'
    },
    {
      source: 'Weather Data API',
      status: 'healthy',
      latency: '78ms',
      accuracy: '99.9%',
      lastUpdate: '15m ago',
      records: '48K'
    }
  ];

  useEffect(() => {
    // Simulate processing updates
    const interval = setInterval(() => {
      setProcessingQueue(mockProcessingTasks?.map(task => {
        if (task?.status === 'processing') {
          const newProgress = Math.min(task?.progress + Math.random() * 10, 100);
          return {
            ...task,
            progress: newProgress,
            status: newProgress >= 100 ? 'completed' : 'processing',
            eta: newProgress >= 100 ? 'Done' : `${Math.ceil((100 - newProgress) / 10)}m`
          };
        }
        return task;
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      case 'processing': return 'text-primary';
      case 'completed': return 'text-success';
      case 'queued': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      case 'processing': return 'Loader2';
      case 'completed': return 'CheckCircle2';
      case 'queued': return 'Clock';
      default: return 'Circle';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-error/10 text-error border-error/20';
      case 'medium': return 'bg-warning/10 text-warning border-warning/20';
      case 'low': return 'bg-muted text-muted-foreground border-border';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const handleRefreshModels = () => {
    setRefreshStatus('processing');
    setTimeout(() => {
      setRefreshStatus('completed');
      setLastRefresh(new Date());
      setTimeout(() => setRefreshStatus('idle'), 2000);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Model Refresh Status */}
      <div className="bg-card border border-border rounded-lg shadow-card">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-semibold text-lg text-foreground">
              Model Refresh Status
            </h3>
            <button
              onClick={handleRefreshModels}
              disabled={refreshStatus === 'processing'}
              className={`
                flex items-center space-x-2 px-3 py-2 rounded-lg font-body font-medium text-sm
                transition-all duration-200 hover-lift press-feedback focus-ring
                ${refreshStatus === 'processing' ?'bg-muted text-muted-foreground cursor-not-allowed' :'bg-primary text-primary-foreground hover:bg-primary/90'
                }
              `}
            >
              <Icon 
                name={refreshStatus === 'processing' ? 'Loader2' : 'RefreshCw'} 
                size={16}
                className={refreshStatus === 'processing' ? 'animate-spin' : ''}
              />
              <span>
                {refreshStatus === 'processing' ? 'Refreshing...' : 'Refresh Models'}
              </span>
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Icon 
                name={getStatusIcon(refreshStatus)} 
                size={20} 
                className={`${getStatusColor(refreshStatus)} ${refreshStatus === 'processing' ? 'animate-spin' : ''}`}
              />
              <div>
                <div className="font-body font-medium text-foreground">
                  {refreshStatus === 'idle' && 'Models Up to Date'}
                  {refreshStatus === 'processing' && 'Refreshing Predictive Models'}
                  {refreshStatus === 'completed' && 'Refresh Completed'}
                </div>
                <div className="text-sm text-muted-foreground">
                  Last updated: {lastRefresh?.toLocaleTimeString('en-IN')}
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-sm font-data font-medium text-foreground">
                Next auto-refresh in 47m
              </div>
              <div className="text-xs text-muted-foreground">
                Every hour at :00
              </div>
            </div>
          </div>

          {refreshStatus === 'processing' && (
            <div className="w-full bg-muted rounded-full h-2 mb-4">
              <div 
                className="bg-primary rounded-full h-2 transition-all duration-300"
                style={{ width: '67%' }}
              />
            </div>
          )}
        </div>
      </div>
      {/* Processing Queue */}
      <div className="bg-card border border-border rounded-lg shadow-card">
        <div className="p-4 border-b border-border">
          <h3 className="font-heading font-semibold text-lg text-foreground">
            Processing Queue
          </h3>
        </div>

        <div className="p-4 space-y-3">
          {processingQueue?.map((task) => (
            <div
              key={task?.id}
              className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <Icon 
                  name={getStatusIcon(task?.status)} 
                  size={16} 
                  className={`${getStatusColor(task?.status)} ${task?.status === 'processing' ? 'animate-spin' : ''}`}
                />
                <div>
                  <div className="font-body font-medium text-sm text-foreground">
                    {task?.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    ETA: {task?.eta}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(task?.priority)}`}>
                  {task?.priority}
                </div>
                
                {task?.status === 'processing' && (
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-muted rounded-full h-1.5">
                      <div 
                        className="bg-primary rounded-full h-1.5 transition-all duration-300"
                        style={{ width: `${task?.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-data text-muted-foreground w-8">
                      {Math.round(task?.progress)}%
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Data Quality Scores */}
      <div className="bg-card border border-border rounded-lg shadow-card">
        <div className="p-4 border-b border-border">
          <h3 className="font-heading font-semibold text-lg text-foreground">
            Data Quality Monitoring
          </h3>
        </div>

        <div className="p-4 space-y-3">
          {dataQualityMetrics?.map((metric, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <Icon 
                  name={getStatusIcon(metric?.status)} 
                  size={16} 
                  className={getStatusColor(metric?.status)}
                />
                <div>
                  <div className="font-body font-medium text-sm text-foreground">
                    {metric?.source}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {metric?.records} records • {metric?.lastUpdate}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-sm">
                <div className="text-center">
                  <div className="font-data font-medium text-foreground">
                    {metric?.latency}
                  </div>
                  <div className="text-xs text-muted-foreground">Latency</div>
                </div>
                <div className="text-center">
                  <div className={`font-data font-medium ${getStatusColor(metric?.status)}`}>
                    {metric?.accuracy}
                  </div>
                  <div className="text-xs text-muted-foreground">Accuracy</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={16} className="text-success" />
              <span className="text-sm text-muted-foreground">
                Overall system health: Excellent
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              Auto-refresh: Every 30 seconds
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataProcessingIndicators;