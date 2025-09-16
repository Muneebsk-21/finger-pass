import React from 'react';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const CitySelector = ({ selectedCity, onCityChange, selectedTimeRange, onTimeRangeChange }) => {
  const cityOptions = [
    { value: 'delhi', label: 'Delhi Metro', description: '8 Lines • 285 Stations' },
    { value: 'mumbai', label: 'Mumbai Metro', description: '3 Lines • 46 Stations' },
    { value: 'bangalore', label: 'Bangalore Metro', description: '2 Lines • 40 Stations' },
    { value: 'kolkata', label: 'Kolkata Metro', description: '2 Lines • 24 Stations' },
    { value: 'chennai', label: 'Chennai Metro', description: '2 Lines • 32 Stations' },
    { value: 'hyderabad', label: 'Hyderabad Metro', description: '3 Lines • 57 Stations' },
    { value: 'kochi', label: 'Kochi Metro', description: '1 Line • 22 Stations' },
    { value: 'lucknow', label: 'Lucknow Metro', description: '1 Line • 21 Stations' }
  ];

  const timeRangeOptions = [
    { value: 'hourly', label: 'Last 24 Hours' },
    { value: 'daily', label: 'Last 7 Days' },
    { value: 'weekly', label: 'Last 4 Weeks' },
    { value: 'monthly', label: 'Last 6 Months' }
  ];

  return (
    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 p-4 bg-card rounded-lg border border-border">
      <div className="flex items-center space-x-2">
        <Icon name="MapPin" size={20} className="text-primary" />
        <h2 className="text-lg font-heading font-semibold text-foreground">
          City Operations
        </h2>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 flex-1">
        <div className="flex-1 min-w-64">
          <Select
            label="Select City"
            options={cityOptions}
            value={selectedCity}
            onChange={onCityChange}
            searchable
            placeholder="Choose a city to monitor"
          />
        </div>
        
        <div className="flex-1 min-w-48">
          <Select
            label="Time Range"
            options={timeRangeOptions}
            value={selectedTimeRange}
            onChange={onTimeRangeChange}
            placeholder="Select time period"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
        <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
        <span>Live Data</span>
      </div>
    </div>
  );
};

export default CitySelector;