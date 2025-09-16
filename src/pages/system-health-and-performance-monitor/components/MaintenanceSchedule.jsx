import React from 'react';
import Icon from '../../../components/AppIcon';

const MaintenanceSchedule = ({ schedules }) => {
  const getTypeColor = (type) => {
    switch (type) {
      case 'critical': return 'text-error';
      case 'routine': return 'text-primary';
      case 'emergency': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'critical': return 'AlertTriangle';
      case 'routine': return 'Calendar';
      case 'emergency': return 'Zap';
      default: return 'Settings';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'Asia/Kolkata'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString)?.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata'
    });
  };

  const isUpcoming = (dateString) => {
    return new Date(dateString) > new Date();
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Maintenance Schedule
        </h3>
        <button className="text-xs text-primary hover:text-primary/80 nav-transition">
          View All
        </button>
      </div>
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {schedules?.map((schedule) => (
          <div
            key={schedule?.id}
            className={`p-3 rounded-lg border border-border nav-transition hover:shadow-sm ${
              isUpcoming(schedule?.scheduledDate) ? 'bg-primary/5' : 'bg-muted/30'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg ${
                isUpcoming(schedule?.scheduledDate) ? 'bg-primary/10' : 'bg-muted'
              }`}>
                <Icon 
                  name={getTypeIcon(schedule?.type)} 
                  size={16} 
                  className={getTypeColor(schedule?.type)} 
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground">
                    {schedule?.title}
                  </p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    isUpcoming(schedule?.scheduledDate) 
                      ? 'bg-primary/10 text-primary' :'bg-muted text-muted-foreground'
                  }`}>
                    {schedule?.type}
                  </span>
                </div>
                
                <p className="text-xs text-muted-foreground mt-1">
                  {schedule?.system} • {schedule?.location}
                </p>
                
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={12} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {formatDate(schedule?.scheduledDate)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={12} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {formatTime(schedule?.scheduledDate)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Timer" size={12} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {schedule?.duration}
                    </span>
                  </div>
                </div>

                {schedule?.impact && (
                  <div className="mt-2 p-2 bg-warning/10 rounded border border-warning/20">
                    <p className="text-xs text-warning">
                      <Icon name="AlertTriangle" size={12} className="inline mr-1" />
                      Impact: {schedule?.impact}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MaintenanceSchedule;