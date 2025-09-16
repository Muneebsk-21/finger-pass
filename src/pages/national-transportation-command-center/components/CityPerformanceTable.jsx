import React, { useState, useEffect, useMemo } from 'react';
import Icon from '../../../components/AppIcon';

const CityPerformanceTable = () => {
  const [performanceData, setPerformanceData] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'ridership', direction: 'desc' });

  useEffect(() => {
    // Mock performance data
    const mockData = [
      {
        id: 'delhi',
        city: 'Delhi NCR',
        ridership: 1250000,
        uptime: 98.5,
        efficiency: 94.2,
        revenue: 45600000,
        trend: 'up',
        trendValue: 12.5,
        lastUpdate: new Date(Date.now() - 120000)
      },
      {
        id: 'mumbai',
        city: 'Mumbai',
        ridership: 980000,
        uptime: 99.2,
        efficiency: 96.8,
        revenue: 38200000,
        trend: 'up',
        trendValue: 8.3,
        lastUpdate: new Date(Date.now() - 180000)
      },
      {
        id: 'bangalore',
        city: 'Bangalore',
        ridership: 670000,
        uptime: 96.8,
        efficiency: 89.5,
        revenue: 25400000,
        trend: 'down',
        trendValue: -2.1,
        lastUpdate: new Date(Date.now() - 240000)
      },
      {
        id: 'kolkata',
        city: 'Kolkata',
        ridership: 450000,
        uptime: 97.9,
        efficiency: 91.3,
        revenue: 18900000,
        trend: 'up',
        trendValue: 5.7,
        lastUpdate: new Date(Date.now() - 300000)
      },
      {
        id: 'chennai',
        city: 'Chennai',
        ridership: 380000,
        uptime: 95.2,
        efficiency: 87.6,
        revenue: 16200000,
        trend: 'stable',
        trendValue: 0.8,
        lastUpdate: new Date(Date.now() - 360000)
      },
      {
        id: 'hyderabad',
        city: 'Hyderabad',
        ridership: 420000,
        uptime: 98.8,
        efficiency: 93.1,
        revenue: 19800000,
        trend: 'up',
        trendValue: 15.2,
        lastUpdate: new Date(Date.now() - 420000)
      },
      {
        id: 'pune',
        city: 'Pune',
        ridership: 290000,
        uptime: 94.5,
        efficiency: 85.9,
        revenue: 12400000,
        trend: 'up',
        trendValue: 3.4,
        lastUpdate: new Date(Date.now() - 480000)
      },
      {
        id: 'ahmedabad',
        city: 'Ahmedabad',
        ridership: 210000,
        uptime: 96.3,
        efficiency: 88.7,
        revenue: 9800000,
        trend: 'down',
        trendValue: -1.2,
        lastUpdate: new Date(Date.now() - 540000)
      }
    ];

    setPerformanceData(mockData);
  }, []);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = React.useMemo(() => {
    let sortableData = [...performanceData];
    if (sortConfig?.key) {
      sortableData?.sort((a, b) => {
        if (a?.[sortConfig?.key] < b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? -1 : 1;
        }
        if (a?.[sortConfig?.key] > b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableData;
  }, [performanceData, sortConfig]);

  const formatRidership = (value) => {
    if (value >= 10000000) {
      return `${(value / 10000000)?.toFixed(2)} Cr`;
    } else if (value >= 100000) {
      return `${(value / 100000)?.toFixed(2)} L`;
    } else if (value >= 1000) {
      return `${(value / 1000)?.toFixed(1)}K`;
    }
    return value?.toLocaleString('en-IN');
  };

  const formatRevenue = (value) => {
    if (value >= 10000000) {
      return `₹${(value / 10000000)?.toFixed(1)} Cr`;
    } else if (value >= 100000) {
      return `₹${(value / 100000)?.toFixed(1)} L`;
    }
    return `₹${(value / 1000)?.toFixed(0)}K`;
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return { icon: 'TrendingUp', color: 'text-success' };
      case 'down':
        return { icon: 'TrendingDown', color: 'text-error' };
      default:
        return { icon: 'Minus', color: 'text-muted-foreground' };
    }
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig?.key !== columnKey) {
      return 'ArrowUpDown';
    }
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const columns = [
    { key: 'city', label: 'City', sortable: true },
    { key: 'ridership', label: 'Daily Ridership', sortable: true },
    { key: 'uptime', label: 'Uptime %', sortable: true },
    { key: 'efficiency', label: 'Efficiency %', sortable: true },
    { key: 'revenue', label: 'Revenue', sortable: true },
    { key: 'trend', label: 'Trend', sortable: false }
  ];

  return (
    <div className="bg-card rounded-lg p-6 shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="BarChart3" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              City Performance Rankings
            </h3>
            <p className="font-body text-sm text-muted-foreground">
              Comparative analysis across all operational cities
            </p>
          </div>
        </div>
        
        <button className="flex items-center space-x-2 px-3 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors duration-200">
          <Icon name="Download" size={16} />
          <span className="font-body text-sm font-medium">Export</span>
        </button>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {columns?.map((column) => (
                <th
                  key={column?.key}
                  className={`
                    px-4 py-3 text-left font-heading text-sm font-semibold text-muted-foreground
                    ${column?.sortable ? 'cursor-pointer hover:text-foreground' : ''}
                  `}
                  onClick={column?.sortable ? () => handleSort(column?.key) : undefined}
                >
                  <div className="flex items-center space-x-2">
                    <span>{column?.label}</span>
                    {column?.sortable && (
                      <Icon 
                        name={getSortIcon(column?.key)} 
                        size={14} 
                        className="text-muted-foreground" 
                      />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData?.map((city, index) => {
              const trendConfig = getTrendIcon(city?.trend);
              
              return (
                <tr
                  key={city?.id}
                  className="border-b border-border hover:bg-muted/50 transition-colors duration-200"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-full font-heading text-sm font-semibold text-primary">
                        {index + 1}
                      </div>
                      <span className="font-heading text-sm font-semibold text-foreground">
                        {city?.city}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="font-data text-sm font-semibold text-foreground">
                      {formatRidership(city?.ridership)}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-data text-sm font-semibold text-foreground">
                        {city?.uptime?.toFixed(1)}%
                      </span>
                      <div className={`
                        w-2 h-2 rounded-full
                        ${city?.uptime >= 98 ? 'bg-success' : 
                          city?.uptime >= 95 ? 'bg-warning' : 'bg-error'}
                      `} />
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-data text-sm font-semibold text-foreground">
                        {city?.efficiency?.toFixed(1)}%
                      </span>
                      <div className="w-16 bg-muted rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-300 ${
                            city?.efficiency >= 90 ? 'bg-success' :
                            city?.efficiency >= 80 ? 'bg-warning' : 'bg-error'
                          }`}
                          style={{ width: `${city?.efficiency}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="font-data text-sm font-semibold text-foreground">
                      {formatRevenue(city?.revenue)}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={trendConfig?.icon} 
                        size={16} 
                        className={trendConfig?.color} 
                      />
                      <span className={`font-data text-sm font-medium ${trendConfig?.color}`}>
                        {Math.abs(city?.trendValue)?.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
        <span className="font-body text-sm text-muted-foreground">
          Showing {sortedData?.length} cities • Last updated: {new Date()?.toLocaleTimeString('en-IN')}
        </span>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
            <Icon name="ChevronLeft" size={16} className="text-muted-foreground" />
          </button>
          <span className="font-body text-sm text-foreground px-3 py-1 bg-primary/10 rounded">
            1
          </span>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
            <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CityPerformanceTable;