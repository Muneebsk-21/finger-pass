import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import PrimaryNavigation from '../../components/ui/PrimaryNavigation';
import LiveClock from './components/LiveClock';
import AlertStatus from './components/AlertStatus';
import GlobalFilters from './components/GlobalFilters';
import KPICard from './components/KPICard';
import PassengerFlowChart from './components/PassengerFlowChart';
import LiveAlertFeed from './components/LiveAlertFeed';
import CityStatusIndicators from './components/CityStatusIndicators';
import CityPerformanceTable from './components/CityPerformanceTable';

const NationalTransportationCommandCenter = () => {
  const [selectedTransportMode, setSelectedTransportMode] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedTimeRange, setSelectedTimeRange] = useState('today');
  const [kpiData, setKpiData] = useState({
    totalRidership: 4250000,
    systemUptime: 98.2,
    activeGates: 1156,
    revenueImpact: 187500000
  });

  useEffect(() => {
    // Simulate real-time KPI updates
    const updateKPIs = () => {
      setKpiData(prev => ({
        totalRidership: prev?.totalRidership + Math.floor(Math.random() * 10000 - 5000),
        systemUptime: Math.min(100, Math.max(95, prev?.systemUptime + (Math.random() - 0.5) * 0.1)),
        activeGates: prev?.activeGates + Math.floor(Math.random() * 10 - 5),
        revenueImpact: prev?.revenueImpact + Math.floor(Math.random() * 1000000 - 500000)
      }));
    };

    const interval = setInterval(updateKPIs, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const handleTransportModeChange = (mode) => {
    setSelectedTransportMode(mode);
    console.log('Transport mode changed to:', mode);
  };

  const handleCityChange = (city) => {
    setSelectedCity(city);
    console.log('City changed to:', city);
  };

  const handleTimeRangeChange = (range) => {
    setSelectedTimeRange(range);
    console.log('Time range changed to:', range);
  };

  return (
    <>
      <Helmet>
        <title>National Transportation Command Center - Finger Pass</title>
        <meta name="description" content="Real-time monitoring and analytics dashboard for India's national public transportation network" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <PrimaryNavigation />
        
        <main className="pt-16">
          {/* Top Header Section */}
          <div className="bg-card border-b border-border">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                {/* Page Title */}
                <div className="flex-1">
                  <h1 className="font-heading text-2xl font-bold text-foreground mb-2">
                    National Transportation Command Center
                  </h1>
                  <p className="font-body text-muted-foreground">
                    Real-time oversight of India's public transportation network
                  </p>
                </div>

                {/* Header Controls */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <LiveClock />
                  <AlertStatus />
                </div>
              </div>
            </div>
          </div>

          {/* Main Dashboard Content */}
          <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
            {/* Global Filters */}
            <GlobalFilters
              onTransportModeChange={handleTransportModeChange}
              onCityChange={handleCityChange}
              onTimeRangeChange={handleTimeRangeChange}
            />

            {/* Primary KPI Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              <KPICard
                title="Total Daily Ridership"
                value={kpiData?.totalRidership}
                trend="up"
                trendValue={12.5}
                icon="Users"
                color="primary"
              />
              <KPICard
                title="System-wide Uptime"
                value={kpiData?.systemUptime}
                unit="%"
                trend="up"
                trendValue={2.1}
                icon="Shield"
                color="success"
              />
              <KPICard
                title="Active Gates"
                value={kpiData?.activeGates}
                trend="stable"
                trendValue={0.8}
                icon="DoorOpen"
                color="secondary"
              />
              <KPICard
                title="Revenue Impact"
                value={kpiData?.revenueImpact}
                unit="₹"
                trend="up"
                trendValue={8.3}
                icon="TrendingUp"
                color="warning"
              />
            </div>

            {/* Main Visualization Area */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Passenger Flow Chart - Takes 2 columns on xl screens */}
              <div className="xl:col-span-2">
                <PassengerFlowChart />
              </div>

              {/* Right Sidebar - Takes 1 column on xl screens */}
              <div className="space-y-6">
                <LiveAlertFeed />
                <CityStatusIndicators />
              </div>
            </div>

            {/* City Performance Table */}
            <CityPerformanceTable />
          </div>
        </main>
      </div>
    </>
  );
};

export default NationalTransportationCommandCenter;