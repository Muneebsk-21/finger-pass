import React, { useState } from 'react';


const StationHeatMap = ({ selectedCity }) => {
  const [selectedLine, setSelectedLine] = useState('all');

  const getCityStations = (city) => {
    const stationData = {
      delhi: [
        { id: 1, name: 'Rajiv Chowk', line: 'Blue/Yellow', traffic: 95, status: 'high', coordinates: { x: 45, y: 35 } },
        { id: 2, name: 'New Delhi', line: 'Yellow', traffic: 88, status: 'high', coordinates: { x: 40, y: 30 } },
        { id: 3, name: 'Connaught Place', line: 'Blue', traffic: 82, status: 'high', coordinates: { x: 42, y: 32 } },
        { id: 4, name: 'Kashmere Gate', line: 'Red/Yellow', traffic: 76, status: 'medium', coordinates: { x: 38, y: 25 } },
        { id: 5, name: 'Dwarka Sector 21', line: 'Blue', traffic: 71, status: 'medium', coordinates: { x: 15, y: 45 } },
        { id: 6, name: 'Noida City Centre', line: 'Blue', traffic: 68, status: 'medium', coordinates: { x: 75, y: 40 } },
        { id: 7, name: 'Huda City Centre', line: 'Yellow', traffic: 65, status: 'medium', coordinates: { x: 25, y: 65 } },
        { id: 8, name: 'Vaishali', line: 'Blue', traffic: 58, status: 'low', coordinates: { x: 80, y: 30 } },
        { id: 9, name: 'Mundka', line: 'Green', traffic: 45, status: 'low', coordinates: { x: 20, y: 35 } },
        { id: 10, name: 'Badarpur', line: 'Violet', traffic: 42, status: 'low', coordinates: { x: 55, y: 70 } }
      ],
      mumbai: [
        { id: 1, name: 'Andheri', line: 'Blue', traffic: 92, status: 'high', coordinates: { x: 35, y: 40 } },
        { id: 2, name: 'Ghatkopar', line: 'Blue', traffic: 85, status: 'high', coordinates: { x: 60, y: 45 } },
        { id: 3, name: 'Versova', line: 'Blue', traffic: 78, status: 'medium', coordinates: { x: 25, y: 35 } },
        { id: 4, name: 'Chhatrapati Shivaji Terminus', line: 'Aqua', traffic: 88, status: 'high', coordinates: { x: 45, y: 65 } },
        { id: 5, name: 'Seepz', line: 'Blue', traffic: 65, status: 'medium', coordinates: { x: 50, y: 30 } },
        { id: 6, name: 'Airport T1', line: 'Blue', traffic: 72, status: 'medium', coordinates: { x: 40, y: 25 } }
      ],
      bangalore: [
        { id: 1, name: 'Majestic', line: 'Purple/Green', traffic: 89, status: 'high', coordinates: { x: 40, y: 50 } },
        { id: 2, name: 'Cubbon Park', line: 'Purple', traffic: 76, status: 'medium', coordinates: { x: 45, y: 45 } },
        { id: 3, name: 'Indiranagar', line: 'Purple', traffic: 82, status: 'high', coordinates: { x: 60, y: 40 } },
        { id: 4, name: 'Whitefield', line: 'Purple', traffic: 71, status: 'medium', coordinates: { x: 80, y: 35 } },
        { id: 5, name: 'Silk Institute', line: 'Green', traffic: 58, status: 'low', coordinates: { x: 35, y: 65 } }
      ]
    };
    
    return stationData?.[city] || stationData?.delhi;
  };

  const stations = getCityStations(selectedCity);
  const lines = [...new Set(stations.map(s => s.line.split('/').flat()).flat())];

  const getTrafficColor = (traffic) => {
    if (traffic >= 80) return 'bg-error';
    if (traffic >= 60) return 'bg-warning';
    return 'bg-success';
  };

  const getTrafficIntensity = (traffic) => {
    if (traffic >= 80) return 'opacity-90';
    if (traffic >= 60) return 'opacity-70';
    return 'opacity-50';
  };

  const filteredStations = selectedLine === 'all' 
    ? stations 
    : stations?.filter(station => station?.line?.toLowerCase()?.includes(selectedLine?.toLowerCase()));

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 gap-4">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground">
            Station Traffic Heat Map
          </h3>
          <p className="text-sm text-muted-foreground">
            Real-time passenger density across stations
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Filter by line:</span>
            <select
              value={selectedLine}
              onChange={(e) => setSelectedLine(e?.target?.value)}
              className="px-3 py-1 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Lines</option>
              {lines?.map(line => (
                <option key={line} value={line}>{line} Line</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Heat Map Visualization */}
        <div className="lg:col-span-2">
          <div className="relative bg-muted/30 rounded-lg p-4 h-80 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-muted/20 to-muted/40 rounded-lg" />
            
            {/* Station Points */}
            {filteredStations?.map((station) => (
              <div
                key={station?.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                style={{
                  left: `${station?.coordinates?.x}%`,
                  top: `${station?.coordinates?.y}%`
                }}
              >
                <div className={`
                  w-4 h-4 rounded-full ${getTrafficColor(station?.traffic)} ${getTrafficIntensity(station?.traffic)}
                  group-hover:scale-150 transition-transform duration-200 border-2 border-white shadow-lg
                `} />
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                  <div className="bg-foreground text-background text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-lg">
                    <div className="font-medium">{station?.name}</div>
                    <div className="text-xs opacity-75">{station?.line} Line</div>
                    <div className="text-xs">Traffic: {station?.traffic}%</div>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-foreground" />
                  </div>
                </div>
              </div>
            ))}
            
            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-background/90 rounded-lg p-3 border border-border">
              <h4 className="text-xs font-medium text-foreground mb-2">Traffic Intensity</h4>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-success" />
                  <span className="text-xs text-muted-foreground">Low (&lt;60%)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <span className="text-xs text-muted-foreground">Medium (60-80%)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-error" />
                  <span className="text-xs text-muted-foreground">High (&gt;80%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Station List */}
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Station Details</h4>
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {filteredStations?.sort((a, b) => b?.traffic - a?.traffic)?.map((station) => (
                <div key={station?.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${getTrafficColor(station?.traffic)}`} />
                      <span className="text-sm font-medium text-foreground">{station?.name}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{station?.line} Line</p>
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
  );
};

export default StationHeatMap;