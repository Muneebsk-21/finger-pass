import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import CitySelector from './components/CitySelector';
import KPIMetricsStrip from './components/KPIMetricsStrip';
import PassengerFlowChart from './components/PassengerFlowChart';
import StationHeatMap from './components/StationHeatMap';
import LineBreakdownPanel from './components/LineBreakdownPanel';
import StationDataGrid from './components/StationDataGrid';

const CityOperationsDeepDive = () => {
  const [selectedCity, setSelectedCity] = useState('delhi');
  const [selectedTimeRange, setSelectedTimeRange] = useState('hourly');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Auto-refresh data every 2 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 120000); // 2 minutes

    return () => clearInterval(interval);
  }, []);

  const handleCityChange = (city) => {
    setSelectedCity(city);
  };

  const handleTimeRangeChange = (timeRange) => {
    setSelectedTimeRange(timeRange);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
          {/* City Selector */}
          <CitySelector
            selectedCity={selectedCity}
            onCityChange={handleCityChange}
            selectedTimeRange={selectedTimeRange}
            onTimeRangeChange={handleTimeRangeChange}
          />

          {/* KPI Metrics Strip */}
          <KPIMetricsStrip selectedCity={selectedCity} />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* Charts Section - 8 columns */}
            <div className="xl:col-span-8 space-y-8">
              {/* Passenger Flow Chart */}
              <PassengerFlowChart 
                selectedCity={selectedCity} 
                selectedTimeRange={selectedTimeRange}
              />
              
              {/* Station Heat Map */}
              <StationHeatMap selectedCity={selectedCity} />
            </div>

            {/* Right Panel - 4 columns */}
            <div className="xl:col-span-4">
              <LineBreakdownPanel selectedCity={selectedCity} />
            </div>
          </div>

          {/* Station Data Grid */}
          <StationDataGrid selectedCity={selectedCity} />

          {/* Footer Info */}
          <div className="bg-card rounded-lg border border-border p-4">
            <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center space-x-4">
                <span>Data refreshes every 2 minutes</span>
                <span>•</span>
                <span>Last updated: {lastUpdated?.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })}</span>
              </div>
              <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span>Live monitoring active</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CityOperationsDeepDive;