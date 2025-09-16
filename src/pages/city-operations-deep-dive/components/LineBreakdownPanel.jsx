import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const LineBreakdownPanel = ({ selectedCity }) => {
  const [expandedLine, setExpandedLine] = useState(null);

  const getCityLines = (city) => {
    const lineData = {
      delhi: [
        {
          id: 'red',
          name: 'Red Line',
          route: 'Rithala - Shaheed Sthal',
          stations: 29,
          ridership: 485632,
          operational: 98.5,
          alerts: 1,
          maintenance: 'Scheduled: 02:00-04:00',
          gates: { operational: 232, total: 234 },
          avgSpeed: 32.5,
          onTimePerformance: 94.2,
          stations_detail: [
            { name: 'Rithala', status: 'operational', traffic: 78 },
            { name: 'Rohini West', status: 'operational', traffic: 65 },
            { name: 'Rohini East', status: 'operational', traffic: 72 },
            { name: 'Pitam Pura', status: 'maintenance', traffic: 0 },
            { name: 'Kohat Enclave', status: 'operational', traffic: 58 }
          ]
        },
        {
          id: 'blue',
          name: 'Blue Line',
          route: 'Dwarka - Noida/Vaishali',
          stations: 50,
          ridership: 892456,
          operational: 99.2,
          alerts: 0,
          maintenance: 'Next: Tomorrow 01:30',
          gates: { operational: 398, total: 400 },
          avgSpeed: 35.2,
          onTimePerformance: 96.8,
          stations_detail: [
            { name: 'Rajiv Chowk', status: 'operational', traffic: 95 },
            { name: 'Connaught Place', status: 'operational', traffic: 82 },
            { name: 'Dwarka Sector 21', status: 'operational', traffic: 71 },
            { name: 'Noida City Centre', status: 'operational', traffic: 68 },
            { name: 'Vaishali', status: 'operational', traffic: 58 }
          ]
        },
        {
          id: 'yellow',
          name: 'Yellow Line',
          route: 'Samaypur Badli - HUDA City Centre',
          stations: 37,
          ridership: 654789,
          operational: 97.8,
          alerts: 2,
          maintenance: 'In Progress: Platform 3',
          gates: { operational: 292, total: 296 },
          avgSpeed: 31.8,
          onTimePerformance: 92.5,
          stations_detail: [
            { name: 'New Delhi', status: 'operational', traffic: 88 },
            { name: 'Kashmere Gate', status: 'operational', traffic: 76 },
            { name: 'Chandni Chowk', status: 'operational', traffic: 69 },
            { name: 'HUDA City Centre', status: 'operational', traffic: 65 },
            { name: 'Guru Dronacharya', status: 'operational', traffic: 52 }
          ]
        }
      ],
      mumbai: [
        {
          id: 'blue',
          name: 'Blue Line',
          route: 'Versova - Andheri - Ghatkopar',
          stations: 12,
          ridership: 756432,
          operational: 99.1,
          alerts: 0,
          maintenance: 'Completed: 03:00',
          gates: { operational: 96, total: 96 },
          avgSpeed: 28.5,
          onTimePerformance: 95.3,
          stations_detail: [
            { name: 'Andheri', status: 'operational', traffic: 92 },
            { name: 'Ghatkopar', status: 'operational', traffic: 85 },
            { name: 'Versova', status: 'operational', traffic: 78 },
            { name: 'Airport T1', status: 'operational', traffic: 72 },
            { name: 'Seepz', status: 'operational', traffic: 65 }
          ]
        },
        {
          id: 'aqua',
          name: 'Aqua Line',
          route: 'Aarey - BKC - Cuffe Parade',
          stations: 10,
          ridership: 489123,
          operational: 98.8,
          alerts: 1,
          maintenance: 'Scheduled: Tonight 01:00',
          gates: { operational: 78, total: 80 },
          avgSpeed: 26.2,
          onTimePerformance: 93.7,
          stations_detail: [
            { name: 'BKC', status: 'operational', traffic: 89 },
            { name: 'Cuffe Parade', status: 'operational', traffic: 76 },
            { name: 'Aarey', status: 'operational', traffic: 68 },
            { name: 'Marol Naka', status: 'maintenance', traffic: 0 },
            { name: 'Santa Cruz', status: 'operational', traffic: 71 }
          ]
        }
      ],
      bangalore: [
        {
          id: 'purple',
          name: 'Purple Line',
          route: 'Mysore Road - Whitefield',
          stations: 23,
          ridership: 567890,
          operational: 99.4,
          alerts: 0,
          maintenance: 'Next: Friday 02:00',
          gates: { operational: 184, total: 184 },
          avgSpeed: 29.8,
          onTimePerformance: 96.1,
          stations_detail: [
            { name: 'Majestic', status: 'operational', traffic: 89 },
            { name: 'Indiranagar', status: 'operational', traffic: 82 },
            { name: 'Whitefield', status: 'operational', traffic: 71 },
            { name: 'Cubbon Park', status: 'operational', traffic: 76 },
            { name: 'Halasuru', status: 'operational', traffic: 64 }
          ]
        },
        {
          id: 'green',
          name: 'Green Line',
          route: 'Nagasandra - Silk Institute',
          stations: 17,
          ridership: 389542,
          operational: 98.2,
          alerts: 1,
          maintenance: 'In Progress: Signal Box',
          gates: { operational: 134, total: 136 },
          avgSpeed: 27.4,
          onTimePerformance: 94.8,
          stations_detail: [
            { name: 'Majestic', status: 'operational', traffic: 89 },
            { name: 'Silk Institute', status: 'operational', traffic: 58 },
            { name: 'Nagasandra', status: 'operational', traffic: 62 },
            { name: 'Sandal Soap Factory', status: 'operational', traffic: 45 },
            { name: 'Yeshwantpur', status: 'operational', traffic: 71 }
          ]
        }
      ]
    };
    
    return lineData?.[city] || lineData?.delhi;
  };

  const lines = getCityLines(selectedCity);

  const getStatusColor = (operational) => {
    if (operational >= 99) return 'text-success';
    if (operational >= 95) return 'text-warning';
    return 'text-error';
  };

  const getStatusBg = (operational) => {
    if (operational >= 99) return 'bg-success/10';
    if (operational >= 95) return 'bg-warning/10';
    return 'bg-error/10';
  };

  const formatNumber = (num) => {
    if (num >= 100000) return `${(num / 100000)?.toFixed(1)}L`;
    if (num >= 1000) return `${(num / 1000)?.toFixed(0)}K`;
    return num?.toString();
  };

  const toggleExpanded = (lineId) => {
    setExpandedLine(expandedLine === lineId ? null : lineId);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground">
            Line-wise Performance
          </h3>
          <p className="text-sm text-muted-foreground">
            Detailed breakdown by metro lines
          </p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Activity" size={16} />
          <span>Live Monitoring</span>
        </div>
      </div>
      <div className="space-y-4">
        {lines?.map((line) => (
          <div key={line?.id} className="border border-border rounded-lg overflow-hidden">
            <div
              className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => toggleExpanded(line?.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-4 h-4 rounded-full bg-${line?.id}-500`} style={{backgroundColor: line?.id === 'red' ? '#DC2626' : line?.id === 'blue' ? '#2563EB' : line?.id === 'yellow' ? '#EAB308' : line?.id === 'purple' ? '#9333EA' : line?.id === 'green' ? '#16A34A' : '#06B6D4'}} />
                  <div>
                    <h4 className="font-medium text-foreground">{line?.name}</h4>
                    <p className="text-sm text-muted-foreground">{line?.route}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-foreground">{formatNumber(line?.ridership)}</p>
                    <p className="text-xs text-muted-foreground">Ridership</p>
                  </div>
                  
                  <div className="text-center">
                    <p className={`text-sm font-medium ${getStatusColor(line?.operational)}`}>
                      {line?.operational}%
                    </p>
                    <p className="text-xs text-muted-foreground">Operational</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm font-medium text-foreground">{line?.alerts}</p>
                    <p className="text-xs text-muted-foreground">Alerts</p>
                  </div>
                  
                  <Icon 
                    name={expandedLine === line?.id ? "ChevronUp" : "ChevronDown"} 
                    size={20} 
                    className="text-muted-foreground"
                  />
                </div>
              </div>
            </div>

            {expandedLine === line?.id && (
              <div className="border-t border-border bg-muted/20 p-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Performance Metrics */}
                  <div>
                    <h5 className="font-medium text-foreground mb-3">Performance Metrics</h5>
                    <div className="grid grid-cols-2 gap-4">
                      <div className={`p-3 rounded-lg ${getStatusBg(line?.operational)}`}>
                        <p className="text-xs text-muted-foreground">Gates Status</p>
                        <p className="text-sm font-medium text-foreground">
                          {line?.gates?.operational}/{line?.gates?.total}
                        </p>
                      </div>
                      
                      <div className="p-3 rounded-lg bg-muted">
                        <p className="text-xs text-muted-foreground">Avg Speed</p>
                        <p className="text-sm font-medium text-foreground">{line?.avgSpeed} km/h</p>
                      </div>
                      
                      <div className="p-3 rounded-lg bg-muted">
                        <p className="text-xs text-muted-foreground">On-Time Performance</p>
                        <p className="text-sm font-medium text-foreground">{line?.onTimePerformance}%</p>
                      </div>
                      
                      <div className="p-3 rounded-lg bg-muted">
                        <p className="text-xs text-muted-foreground">Total Stations</p>
                        <p className="text-sm font-medium text-foreground">{line?.stations}</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-3 rounded-lg bg-warning/10">
                      <div className="flex items-center space-x-2">
                        <Icon name="Wrench" size={16} className="text-warning" />
                        <span className="text-sm font-medium text-foreground">Maintenance</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{line?.maintenance}</p>
                    </div>
                  </div>

                  {/* Station Details */}
                  <div>
                    <h5 className="font-medium text-foreground mb-3">Key Stations</h5>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {line?.stations_detail?.map((station, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-background rounded-lg">
                          <div className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full ${
                              station?.status === 'operational' ? 'bg-success' : 
                              station?.status === 'maintenance' ? 'bg-warning' : 'bg-error'
                            }`} />
                            <span className="text-sm text-foreground">{station?.name}</span>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-foreground">{station?.traffic}%</p>
                            <p className="text-xs text-muted-foreground capitalize">{station?.status}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LineBreakdownPanel;