import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const LineWiseBreakdown = ({ selectedCity }) => {
  const [expandedLine, setExpandedLine] = useState(null);

  const getCityLines = (city) => {
    const lineData = {
      delhi: [
        {
          id: 'red',
          name: 'Red Line',
          color: 'bg-red-500',
          stations: 29,
          ridership: 485000,
          operational: 98.5,
          gates: { active: 232, total: 234 },
          maintenance: { scheduled: 2, active: 0 },
          routes: [
            { name: 'Rithala - Dilshad Garden', status: 'operational', delay: 0 },
            { name: 'Shaheed Sthal - Tis Hazari', status: 'operational', delay: 2 }
          ]
        },
        {
          id: 'blue',
          name: 'Blue Line',
          color: 'bg-blue-500',
          stations: 50,
          ridership: 720000,
          operational: 99.2,
          gates: { active: 398, total: 400 },
          maintenance: { scheduled: 1, active: 0 },
          routes: [
            { name: 'Dwarka Sec 21 - Noida Electronic City', status: 'operational', delay: 0 },
            { name: 'Vaishali - Dwarka Sec 21', status: 'operational', delay: 1 }
          ]
        },
        {
          id: 'yellow',
          name: 'Yellow Line',
          color: 'bg-yellow-500',
          stations: 37,
          ridership: 580000,
          operational: 97.8,
          gates: { active: 294, total: 296 },
          maintenance: { scheduled: 3, active: 1 },
          routes: [
            { name: 'Samaypur Badli - HUDA City Centre', status: 'maintenance', delay: 15 },
            { name: 'Jahangirpuri - Gurgaon', status: 'operational', delay: 3 }
          ]
        }
      ],
      mumbai: [
        {
          id: 'blue',
          name: 'Blue Line',
          color: 'bg-blue-500',
          stations: 12,
          ridership: 320000,
          operational: 99.1,
          gates: { active: 96, total: 96 },
          maintenance: { scheduled: 1, active: 0 },
          routes: [
            { name: 'Versova - Andheri - Ghatkopar', status: 'operational', delay: 0 }
          ]
        },
        {
          id: 'yellow',
          name: 'Yellow Line',
          color: 'bg-yellow-500',
          stations: 17,
          ridership: 280000,
          operational: 98.7,
          gates: { active: 134, total: 136 },
          maintenance: { scheduled: 2, active: 1 },
          routes: [
            { name: 'Colaba - Andheri East', status: 'operational', delay: 2 }
          ]
        }
      ],
      bangalore: [
        {
          id: 'purple',
          name: 'Purple Line',
          color: 'bg-purple-500',
          stations: 23,
          ridership: 245000,
          operational: 98.9,
          gates: { active: 182, total: 184 },
          maintenance: { scheduled: 1, active: 0 },
          routes: [
            { name: 'Mysore Road - Whitefield', status: 'operational', delay: 1 }
          ]
        },
        {
          id: 'green',
          name: 'Green Line',
          color: 'bg-green-500',
          stations: 17,
          ridership: 180000,
          operational: 97.5,
          gates: { active: 134, total: 136 },
          maintenance: { scheduled: 2, active: 1 },
          routes: [
            { name: 'Nagasandra - Yelachenahalli', status: 'maintenance', delay: 8 }
          ]
        }
      ]
    };
    return lineData?.[city] || lineData?.delhi;
  };

  const lines = getCityLines(selectedCity);

  const toggleExpanded = (lineId) => {
    setExpandedLine(expandedLine === lineId ? null : lineId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'text-success';
      case 'maintenance': return 'text-warning';
      case 'delayed': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational': return 'CheckCircle';
      case 'maintenance': return 'Wrench';
      case 'delayed': return 'AlertTriangle';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading font-semibold text-lg text-foreground">
            Line-wise Operations
          </h3>
          <p className="font-body text-sm text-muted-foreground">
            Detailed performance by metro lines
          </p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Activity" size={16} />
          <span>Live Status</span>
        </div>
      </div>
      <div className="space-y-4">
        {lines?.map((line) => (
          <div key={line?.id} className="border border-border rounded-lg overflow-hidden">
            {/* Line Header */}
            <div
              className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => toggleExpanded(line?.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-4 h-4 rounded-full ${line?.color}`} />
                  <div>
                    <h4 className="font-heading font-medium text-foreground">
                      {line?.name}
                    </h4>
                    <p className="font-body text-sm text-muted-foreground">
                      {line?.stations} stations • {(line?.ridership / 1000)?.toFixed(0)}K daily riders
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="font-data text-lg font-semibold text-foreground">
                      {line?.operational}%
                    </div>
                    <div className="font-body text-xs text-muted-foreground">
                      Operational
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="font-data text-lg font-semibold text-foreground">
                      {line?.gates?.active}/{line?.gates?.total}
                    </div>
                    <div className="font-body text-xs text-muted-foreground">
                      Gates Active
                    </div>
                  </div>

                  <Icon 
                    name={expandedLine === line?.id ? 'ChevronUp' : 'ChevronDown'} 
                    size={20} 
                    className="text-muted-foreground" 
                  />
                </div>
              </div>
            </div>

            {/* Expanded Content */}
            {expandedLine === line?.id && (
              <div className="border-t border-border bg-muted/20 p-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Route Status */}
                  <div>
                    <h5 className="font-heading font-medium text-foreground mb-3">
                      Route Status
                    </h5>
                    <div className="space-y-3">
                      {line?.routes?.map((route, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
                          <div className="flex items-center space-x-3">
                            <Icon 
                              name={getStatusIcon(route?.status)} 
                              size={16} 
                              className={getStatusColor(route?.status)} 
                            />
                            <div>
                              <div className="font-body text-sm font-medium text-foreground">
                                {route?.name}
                              </div>
                              <div className={`font-body text-xs capitalize ${getStatusColor(route?.status)}`}>
                                {route?.status}
                              </div>
                            </div>
                          </div>
                          {route?.delay > 0 && (
                            <div className="text-right">
                              <div className="font-data text-sm font-medium text-warning">
                                +{route?.delay}min
                              </div>
                              <div className="font-body text-xs text-muted-foreground">
                                Delay
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Maintenance Schedule */}
                  <div>
                    <h5 className="font-heading font-medium text-foreground mb-3">
                      Maintenance Status
                    </h5>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
                        <div className="flex items-center space-x-3">
                          <Icon name="Calendar" size={16} className="text-primary" />
                          <div>
                            <div className="font-body text-sm font-medium text-foreground">
                              Scheduled Maintenance
                            </div>
                            <div className="font-body text-xs text-muted-foreground">
                              Next 7 days
                            </div>
                          </div>
                        </div>
                        <div className="font-data text-lg font-semibold text-foreground">
                          {line?.maintenance?.scheduled}
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
                        <div className="flex items-center space-x-3">
                          <Icon 
                            name="Wrench" 
                            size={16} 
                            className={line?.maintenance?.active > 0 ? 'text-warning' : 'text-success'} 
                          />
                          <div>
                            <div className="font-body text-sm font-medium text-foreground">
                              Active Maintenance
                            </div>
                            <div className="font-body text-xs text-muted-foreground">
                              Currently ongoing
                            </div>
                          </div>
                        </div>
                        <div className={`font-data text-lg font-semibold ${
                          line?.maintenance?.active > 0 ? 'text-warning' : 'text-success'
                        }`}>
                          {line?.maintenance?.active}
                        </div>
                      </div>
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

export default LineWiseBreakdown;