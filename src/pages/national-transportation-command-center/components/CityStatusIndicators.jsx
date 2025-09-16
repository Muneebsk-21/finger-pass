import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const CityStatusIndicators = () => {
  const [cityStatuses, setCityStatuses] = useState([]);

  useEffect(() => {
    // Mock city status data
    const mockCityData = [
      {
        id: 'delhi',
        name: 'Delhi NCR',
        status: 'operational',
        uptime: 98.5,
        activeGates: 245,
        totalGates: 250,
        currentRidership: 125000,
        lastUpdate: new Date(Date.now() - 120000) // 2 minutes ago
      },
      {
        id: 'mumbai',
        name: 'Mumbai',
        status: 'operational',
        uptime: 99.2,
        activeGates: 189,
        totalGates: 195,
        currentRidership: 98000,
        lastUpdate: new Date(Date.now() - 180000) // 3 minutes ago
      },
      {
        id: 'bangalore',
        name: 'Bangalore',
        status: 'warning',
        uptime: 96.8,
        activeGates: 142,
        totalGates: 150,
        currentRidership: 67000,
        lastUpdate: new Date(Date.now() - 240000) // 4 minutes ago
      },
      {
        id: 'kolkata',
        name: 'Kolkata',
        status: 'operational',
        uptime: 97.9,
        activeGates: 98,
        totalGates: 100,
        currentRidership: 45000,
        lastUpdate: new Date(Date.now() - 300000) // 5 minutes ago
      },
      {
        id: 'chennai',
        name: 'Chennai',
        status: 'maintenance',
        uptime: 95.2,
        activeGates: 85,
        totalGates: 95,
        currentRidership: 38000,
        lastUpdate: new Date(Date.now() - 360000) // 6 minutes ago
      },
      {
        id: 'hyderabad',
        name: 'Hyderabad',
        status: 'operational',
        uptime: 98.8,
        activeGates: 76,
        totalGates: 80,
        currentRidership: 42000,
        lastUpdate: new Date(Date.now() - 420000) // 7 minutes ago
      }
    ];

    setCityStatuses(mockCityData);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setCityStatuses(prev => prev?.map(city => ({
        ...city,
        currentRidership: city?.currentRidership + Math.floor(Math.random() * 1000 - 500),
        uptime: Math.min(100, city?.uptime + (Math.random() - 0.5) * 0.1),
        lastUpdate: new Date()
      })));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusConfig = (status) => {
    switch (status) {
      case 'operational':
        return {
          icon: 'CheckCircle',
          color: 'text-success',
          bgColor: 'bg-success/10',
          label: 'Operational'
        };
      case 'warning':
        return {
          icon: 'AlertTriangle',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          label: 'Minor Issues'
        };
      case 'maintenance':
        return {
          icon: 'Settings',
          color: 'text-primary',
          bgColor: 'bg-primary/10',
          label: 'Maintenance'
        };
      case 'critical':
        return {
          icon: 'AlertCircle',
          color: 'text-error',
          bgColor: 'bg-error/10',
          label: 'Critical'
        };
      default:
        return {
          icon: 'HelpCircle',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/10',
          label: 'Unknown'
        };
    }
  };

  const formatRidership = (value) => {
    if (value >= 100000) {
      return `${(value / 100000)?.toFixed(1)}L`;
    } else if (value >= 1000) {
      return `${(value / 1000)?.toFixed(1)}K`;
    }
    return value?.toLocaleString('en-IN');
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="bg-card rounded-lg p-6 shadow-card h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="MapPin" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              City Status
            </h3>
            <p className="font-body text-sm text-muted-foreground">
              Live operational overview
            </p>
          </div>
        </div>
      </div>
      {/* City List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {cityStatuses?.map((city) => {
          const statusConfig = getStatusConfig(city?.status);
          const gatePercentage = (city?.activeGates / city?.totalGates) * 100;
          
          return (
            <div
              key={city?.id}
              className="p-4 rounded-lg border border-border hover:shadow-card transition-all duration-200 cursor-pointer"
            >
              {/* City Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`
                    flex items-center justify-center w-8 h-8 rounded-full
                    ${statusConfig?.bgColor}
                  `}>
                    <Icon name={statusConfig?.icon} size={16} className={statusConfig?.color} />
                  </div>
                  <div>
                    <h4 className="font-heading text-sm font-semibold text-foreground">
                      {city?.name}
                    </h4>
                    <span className={`font-body text-xs ${statusConfig?.color}`}>
                      {statusConfig?.label}
                    </span>
                  </div>
                </div>
                
                <span className="font-body text-xs text-muted-foreground">
                  {formatTimeAgo(city?.lastUpdate)}
                </span>
              </div>
              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="font-body text-xs text-muted-foreground">Uptime</div>
                  <div className="font-data text-sm font-semibold text-foreground">
                    {city?.uptime?.toFixed(1)}%
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="font-body text-xs text-muted-foreground">Ridership</div>
                  <div className="font-data text-sm font-semibold text-foreground">
                    {formatRidership(city?.currentRidership)}
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="font-body text-xs text-muted-foreground">Active Gates</div>
                  <div className="font-data text-sm font-semibold text-foreground">
                    {city?.activeGates}/{city?.totalGates}
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="font-body text-xs text-muted-foreground">Gate Health</div>
                  <div className="font-data text-sm font-semibold text-foreground">
                    {gatePercentage?.toFixed(0)}%
                  </div>
                </div>
              </div>
              {/* Progress Bar */}
              <div className="mt-3">
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      gatePercentage >= 95 ? 'bg-success' :
                      gatePercentage >= 85 ? 'bg-warning' : 'bg-error'
                    }`}
                    style={{ width: `${gatePercentage}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-border">
        <button className="w-full text-center font-body text-sm text-primary hover:text-primary/80 transition-colors duration-200">
          View Detailed Reports
        </button>
      </div>
    </div>
  );
};

export default CityStatusIndicators;