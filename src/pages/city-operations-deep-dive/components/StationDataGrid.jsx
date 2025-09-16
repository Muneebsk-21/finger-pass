import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StationDataGrid = ({ selectedCity }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'ridership', direction: 'desc' });
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getCityStationData = (city) => {
    const stationData = {
      delhi: [
        { id: 1, name: 'Rajiv Chowk', line: 'Blue/Yellow', ridership: 125000, capacity: 95, gates: { operational: 8, total: 8 }, status: 'operational', lastMaintenance: '2025-09-10', nextMaintenance: '2025-09-25', revenue: 2.1, alerts: 0 },
        { id: 2, name: 'New Delhi', line: 'Yellow', ridership: 98000, capacity: 88, gates: { operational: 6, total: 6 }, status: 'operational', lastMaintenance: '2025-09-08', nextMaintenance: '2025-09-23', revenue: 1.8, alerts: 0 },
        { id: 3, name: 'Connaught Place', line: 'Blue', ridership: 87000, capacity: 82, gates: { operational: 6, total: 6 }, status: 'operational', lastMaintenance: '2025-09-12', nextMaintenance: '2025-09-27', revenue: 1.6, alerts: 1 },
        { id: 4, name: 'Kashmere Gate', line: 'Red/Yellow', ridership: 76000, capacity: 76, gates: { operational: 7, total: 8 }, status: 'maintenance', lastMaintenance: '2025-09-15', nextMaintenance: '2025-09-16', revenue: 1.4, alerts: 2 },
        { id: 5, name: 'Dwarka Sector 21', line: 'Blue', ridership: 71000, capacity: 71, gates: { operational: 6, total: 6 }, status: 'operational', lastMaintenance: '2025-09-11', nextMaintenance: '2025-09-26', revenue: 1.3, alerts: 0 },
        { id: 6, name: 'Noida City Centre', line: 'Blue', ridership: 68000, capacity: 68, gates: { operational: 5, total: 6 }, status: 'warning', lastMaintenance: '2025-09-09', nextMaintenance: '2025-09-24', revenue: 1.2, alerts: 1 },
        { id: 7, name: 'Huda City Centre', line: 'Yellow', ridership: 65000, capacity: 65, gates: { operational: 6, total: 6 }, status: 'operational', lastMaintenance: '2025-09-13', nextMaintenance: '2025-09-28', revenue: 1.1, alerts: 0 },
        { id: 8, name: 'Vaishali', line: 'Blue', ridership: 58000, capacity: 58, gates: { operational: 4, total: 4 }, status: 'operational', lastMaintenance: '2025-09-14', nextMaintenance: '2025-09-29', revenue: 1.0, alerts: 0 },
        { id: 9, name: 'Mundka', line: 'Green', ridership: 45000, capacity: 45, gates: { operational: 4, total: 4 }, status: 'operational', lastMaintenance: '2025-09-07', nextMaintenance: '2025-09-22', revenue: 0.8, alerts: 0 },
        { id: 10, name: 'Badarpur', line: 'Violet', ridership: 42000, capacity: 42, gates: { operational: 3, total: 4 }, status: 'warning', lastMaintenance: '2025-09-06', nextMaintenance: '2025-09-21', revenue: 0.7, alerts: 1 }
      ],
      mumbai: [
        { id: 1, name: 'Andheri', line: 'Blue', ridership: 92000, capacity: 92, gates: { operational: 8, total: 8 }, status: 'operational', lastMaintenance: '2025-09-12', nextMaintenance: '2025-09-27', revenue: 1.7, alerts: 0 },
        { id: 2, name: 'Ghatkopar', line: 'Blue', ridership: 85000, capacity: 85, gates: { operational: 6, total: 6 }, status: 'operational', lastMaintenance: '2025-09-10', nextMaintenance: '2025-09-25', revenue: 1.5, alerts: 0 },
        { id: 3, name: 'Versova', line: 'Blue', ridership: 78000, capacity: 78, gates: { operational: 6, total: 6 }, status: 'operational', lastMaintenance: '2025-09-11', nextMaintenance: '2025-09-26', revenue: 1.4, alerts: 0 },
        { id: 4, name: 'CST', line: 'Aqua', ridership: 88000, capacity: 88, gates: { operational: 7, total: 8 }, status: 'warning', lastMaintenance: '2025-09-09', nextMaintenance: '2025-09-24', revenue: 1.6, alerts: 1 },
        { id: 5, name: 'Seepz', line: 'Blue', ridership: 65000, capacity: 65, gates: { operational: 4, total: 4 }, status: 'operational', lastMaintenance: '2025-09-13', nextMaintenance: '2025-09-28', revenue: 1.2, alerts: 0 },
        { id: 6, name: 'Airport T1', line: 'Blue', ridership: 72000, capacity: 72, gates: { operational: 6, total: 6 }, status: 'operational', lastMaintenance: '2025-09-14', nextMaintenance: '2025-09-29', revenue: 1.3, alerts: 0 }
      ],
      bangalore: [
        { id: 1, name: 'Majestic', line: 'Purple/Green', ridership: 89000, capacity: 89, gates: { operational: 8, total: 8 }, status: 'operational', lastMaintenance: '2025-09-11', nextMaintenance: '2025-09-26', revenue: 1.6, alerts: 0 },
        { id: 2, name: 'Indiranagar', line: 'Purple', ridership: 82000, capacity: 82, gates: { operational: 6, total: 6 }, status: 'operational', lastMaintenance: '2025-09-12', nextMaintenance: '2025-09-27', revenue: 1.5, alerts: 0 },
        { id: 3, name: 'Cubbon Park', line: 'Purple', ridership: 76000, capacity: 76, gates: { operational: 5, total: 6 }, status: 'warning', lastMaintenance: '2025-09-10', nextMaintenance: '2025-09-25', revenue: 1.4, alerts: 1 },
        { id: 4, name: 'Whitefield', line: 'Purple', ridership: 71000, capacity: 71, gates: { operational: 6, total: 6 }, status: 'operational', lastMaintenance: '2025-09-13', nextMaintenance: '2025-09-28', revenue: 1.3, alerts: 0 },
        { id: 5, name: 'Silk Institute', line: 'Green', ridership: 58000, capacity: 58, gates: { operational: 4, total: 4 }, status: 'operational', lastMaintenance: '2025-09-14', nextMaintenance: '2025-09-29', revenue: 1.1, alerts: 0 }
      ]
    };
    
    return stationData?.[city] || stationData?.delhi;
  };

  const rawData = getCityStationData(selectedCity);

  const filteredAndSortedData = useMemo(() => {
    let filtered = rawData;

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered?.filter(station => station?.status === filterStatus);
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered?.filter(station => 
        station?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        station?.line?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      );
    }

    // Apply sorting
    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        let aValue = a?.[sortConfig?.key];
        let bValue = b?.[sortConfig?.key];

        if (sortConfig?.key === 'gates') {
          aValue = a?.gates?.operational / a?.gates?.total;
          bValue = b?.gates?.operational / b?.gates?.total;
        }

        if (typeof aValue === 'string') {
          aValue = aValue?.toLowerCase();
          bValue = bValue?.toLowerCase();
        }

        if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [rawData, sortConfig, filterStatus, searchTerm]);

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      operational: { color: 'bg-success text-success-foreground', icon: 'CheckCircle' },
      warning: { color: 'bg-warning text-warning-foreground', icon: 'AlertTriangle' },
      maintenance: { color: 'bg-error text-error-foreground', icon: 'Wrench' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.operational;
    
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const formatNumber = (num) => {
    if (num >= 100000) return `${(num / 100000)?.toFixed(1)}L`;
    if (num >= 1000) return `${(num / 1000)?.toFixed(0)}K`;
    return num?.toString();
  };

  const SortableHeader = ({ label, sortKey, className = "" }) => (
    <th 
      className={`px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer hover:bg-muted/50 transition-colors ${className}`}
      onClick={() => handleSort(sortKey)}
    >
      <div className="flex items-center space-x-1">
        <span>{label}</span>
        <div className="flex flex-col">
          <Icon 
            name="ChevronUp" 
            size={12} 
            className={`${sortConfig?.key === sortKey && sortConfig?.direction === 'asc' ? 'text-primary' : 'text-muted-foreground/50'}`}
          />
          <Icon 
            name="ChevronDown" 
            size={12} 
            className={`-mt-1 ${sortConfig?.key === sortKey && sortConfig?.direction === 'desc' ? 'text-primary' : 'text-muted-foreground/50'}`}
          />
        </div>
      </div>
    </th>
  );

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Station Operations Data
            </h3>
            <p className="text-sm text-muted-foreground">
              Comprehensive station-level performance metrics
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative">
              <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search stations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e?.target?.value)}
                className="pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            
            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Status</option>
              <option value="operational">Operational</option>
              <option value="warning">Warning</option>
              <option value="maintenance">Maintenance</option>
            </select>
            
            {/* Export Button */}
            <Button variant="outline" iconName="Download" iconPosition="left">
              Export
            </Button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-muted/50">
            <tr>
              <SortableHeader label="Station" sortKey="name" />
              <SortableHeader label="Line" sortKey="line" />
              <SortableHeader label="Ridership" sortKey="ridership" />
              <SortableHeader label="Capacity" sortKey="capacity" />
              <SortableHeader label="Gates" sortKey="gates" />
              <SortableHeader label="Revenue" sortKey="revenue" />
              <SortableHeader label="Status" sortKey="status" />
              <SortableHeader label="Next Maintenance" sortKey="nextMaintenance" />
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-background divide-y divide-border">
            {filteredAndSortedData?.map((station) => (
              <tr key={station?.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon name="MapPin" size={16} className="text-primary" />
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{station?.name}</div>
                    </div>
                  </div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className="text-sm text-foreground">{station?.line}</span>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-foreground">{formatNumber(station?.ridership)}</div>
                  <div className="text-xs text-muted-foreground">passengers</div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(station?.capacity, 100)}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground">{station?.capacity}%</span>
                  </div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-foreground">
                    {station?.gates?.operational}/{station?.gates?.total}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {((station?.gates?.operational / station?.gates?.total) * 100)?.toFixed(1)}% operational
                  </div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-foreground">₹{station?.revenue} L</div>
                  <div className="text-xs text-muted-foreground">daily</div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  {getStatusBadge(station?.status)}
                  {station?.alerts > 0 && (
                    <div className="flex items-center space-x-1 mt-1">
                      <Icon name="AlertCircle" size={12} className="text-warning" />
                      <span className="text-xs text-warning">{station?.alerts} alert{station?.alerts > 1 ? 's' : ''}</span>
                    </div>
                  )}
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-foreground">{station?.nextMaintenance}</div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(station.nextMaintenance) > new Date() ? 'Scheduled' : 'Overdue'}
                  </div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" iconName="Eye">
                      View
                    </Button>
                    <Button variant="ghost" size="sm" iconName="Settings">
                      Manage
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredAndSortedData?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No stations found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      )}
      <div className="px-6 py-4 border-t border-border bg-muted/20">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Showing {filteredAndSortedData?.length} of {rawData?.length} stations</span>
          <span>Last updated: {new Date()?.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })}</span>
        </div>
      </div>
    </div>
  );
};

export default StationDataGrid;