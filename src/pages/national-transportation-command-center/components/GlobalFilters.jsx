import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';


const GlobalFilters = ({ onTransportModeChange, onCityChange, onTimeRangeChange }) => {
  const [selectedMode, setSelectedMode] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedTimeRange, setSelectedTimeRange] = useState('today');

  const transportModes = [
    { value: 'all', label: 'All Transport' },
    { value: 'metro', label: 'Metro Only' },
    { value: 'bus', label: 'Bus Only' }
  ];

  const cities = [
    { value: 'all', label: 'All Cities' },
    { value: 'delhi', label: 'Delhi NCR' },
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'bangalore', label: 'Bangalore' },
    { value: 'kolkata', label: 'Kolkata' },
    { value: 'chennai', label: 'Chennai' },
    { value: 'hyderabad', label: 'Hyderabad' },
    { value: 'pune', label: 'Pune' },
    { value: 'ahmedabad', label: 'Ahmedabad' }
  ];

  const timeRanges = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' }
  ];

  const handleModeChange = (value) => {
    setSelectedMode(value);
    onTransportModeChange?.(value);
  };

  const handleCityChange = (value) => {
    setSelectedCity(value);
    onCityChange?.(value);
  };

  const handleTimeRangeChange = (value) => {
    setSelectedTimeRange(value);
    onTimeRangeChange?.(value);
  };

  const handleRefresh = () => {
    // Trigger data refresh
    console.log('Refreshing dashboard data...');
  };

  const handleExport = () => {
    // Trigger data export
    console.log('Exporting dashboard data...');
  };

  return (
    <div className="flex flex-wrap items-center gap-4 bg-card rounded-lg p-4 shadow-card">
      {/* Transport Mode Filter */}
      <div className="min-w-[180px]">
        <Select
          label="Transport Mode"
          options={transportModes}
          value={selectedMode}
          onChange={handleModeChange}
          className="text-sm"
        />
      </div>

      {/* City Filter */}
      <div className="min-w-[200px]">
        <Select
          label="City Selection"
          options={cities}
          value={selectedCity}
          onChange={handleCityChange}
          searchable
          className="text-sm"
        />
      </div>

      {/* Time Range Filter */}
      <div className="min-w-[160px]">
        <Select
          label="Time Range"
          options={timeRanges}
          value={selectedTimeRange}
          onChange={handleTimeRangeChange}
          className="text-sm"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-end space-x-2 ml-auto">
        <Button
          variant="outline"
          size="sm"
          iconName="RefreshCw"
          iconPosition="left"
          onClick={handleRefresh}
        >
          Refresh
        </Button>
        <Button
          variant="secondary"
          size="sm"
          iconName="Download"
          iconPosition="left"
          onClick={handleExport}
        >
          Export
        </Button>
      </div>
    </div>
  );
};

export default GlobalFilters;