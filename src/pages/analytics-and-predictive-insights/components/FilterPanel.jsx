import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterPanel = ({ onFiltersChange, isExpanded, onToggleExpanded }) => {
  const [filters, setFilters] = useState({
    dateRange: 'last30days',
    cities: [],
    demographics: 'all',
    comparisonMode: 'mom'
  });

  const dateRangeOptions = [
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'last3months', label: 'Last 3 Months' },
    { value: 'last6months', label: 'Last 6 Months' },
    { value: 'lastyear', label: 'Last Year' },
    { value: 'fy2024', label: 'FY 2024-25' },
    { value: 'fy2023', label: 'FY 2023-24' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const cityOptions = [
    { value: 'delhi', label: 'Delhi Metro' },
    { value: 'mumbai', label: 'Mumbai Metro' },
    { value: 'bangalore', label: 'Bangalore Metro' },
    { value: 'chennai', label: 'Chennai Metro' },
    { value: 'kolkata', label: 'Kolkata Metro' },
    { value: 'hyderabad', label: 'Hyderabad Metro' },
    { value: 'pune', label: 'Pune Metro' },
    { value: 'kochi', label: 'Kochi Metro' }
  ];

  const demographicOptions = [
    { value: 'all', label: 'All Demographics' },
    { value: 'age_18_25', label: 'Age 18-25' },
    { value: 'age_26_35', label: 'Age 26-35' },
    { value: 'age_36_50', label: 'Age 36-50' },
    { value: 'age_50plus', label: 'Age 50+' },
    { value: 'students', label: 'Students' },
    { value: 'professionals', label: 'Professionals' },
    { value: 'senior_citizens', label: 'Senior Citizens' }
  ];

  const comparisonOptions = [
    { value: 'mom', label: 'Month over Month' },
    { value: 'yoy', label: 'Year over Year' },
    { value: 'qoq', label: 'Quarter over Quarter' },
    { value: 'wow', label: 'Week over Week' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      dateRange: 'last30days',
      cities: [],
      demographics: 'all',
      comparisonMode: 'mom'
    };
    setFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  return (
    <div className="bg-card border border-border rounded-lg mb-6">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} className="text-primary" />
          <h2 className="text-lg font-heading font-semibold text-foreground">
            Advanced Analytics Filters
          </h2>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleExpanded}
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={20} />
          </Button>
        </div>
      </div>
      {isExpanded && (
        <div className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Select
                label="Date Range"
                options={dateRangeOptions}
                value={filters?.dateRange}
                onChange={(value) => handleFilterChange('dateRange', value)}
              />
            </div>

            <div>
              <Select
                label="Cities"
                options={cityOptions}
                value={filters?.cities}
                onChange={(value) => handleFilterChange('cities', value)}
                multiple
                searchable
                placeholder="Select cities..."
              />
            </div>

            <div>
              <Select
                label="Demographics"
                options={demographicOptions}
                value={filters?.demographics}
                onChange={(value) => handleFilterChange('demographics', value)}
              />
            </div>

            <div>
              <Select
                label="Comparison Mode"
                options={comparisonOptions}
                value={filters?.comparisonMode}
                onChange={(value) => handleFilterChange('comparisonMode', value)}
              />
            </div>
          </div>

          {filters?.dateRange === 'custom' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-border">
              <Input
                label="Start Date"
                type="date"
                value="2024-08-01"
              />
              <Input
                label="End Date"
                type="date"
                value="2024-09-16"
              />
            </div>
          )}

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>Last Updated: 16/09/2024 18:01 IST</span>
              <span>•</span>
              <span>Data Quality: 98.7%</span>
            </div>
            <Button
              variant="default"
              size="sm"
              iconName="Play"
              iconPosition="left"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;