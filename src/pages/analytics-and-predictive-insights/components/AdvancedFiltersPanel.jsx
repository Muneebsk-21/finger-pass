import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const AdvancedFiltersPanel = ({ onFiltersChange, isExpanded, onToggle }) => {
  const [filters, setFilters] = useState({
    dateRange: 'last30days',
    customStartDate: '',
    customEndDate: '',
    cities: [],
    demographics: 'all',
    comparisonMode: 'yoy',
    fiscalPeriod: 'current'
  });

  const dateRangeOptions = [
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'last90days', label: 'Last 90 Days' },
    { value: 'last6months', label: 'Last 6 Months' },
    { value: 'lastyear', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const cityOptions = [
    { value: 'delhi', label: 'Delhi Metro' },
    { value: 'mumbai', label: 'Mumbai Metro' },
    { value: 'bangalore', label: 'Bangalore Metro' },
    { value: 'kolkata', label: 'Kolkata Metro' },
    { value: 'chennai', label: 'Chennai Metro' },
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
    { value: 'seniors', label: 'Senior Citizens' }
  ];

  const comparisonOptions = [
    { value: 'yoy', label: 'Year over Year' },
    { value: 'mom', label: 'Month over Month' },
    { value: 'wow', label: 'Week over Week' },
    { value: 'baseline', label: 'vs Baseline' }
  ];

  const fiscalPeriodOptions = [
    { value: 'current', label: 'Current FY 2024-25' },
    { value: 'previous', label: 'Previous FY 2023-24' },
    { value: 'fy2022', label: 'FY 2022-23' },
    { value: 'fy2021', label: 'FY 2021-22' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      dateRange: 'last30days',
      customStartDate: '',
      customEndDate: '',
      cities: [],
      demographics: 'all',
      comparisonMode: 'yoy',
      fiscalPeriod: 'current'
    };
    setFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="text-lg font-heading font-semibold text-card-foreground">
            Advanced Filters
          </h3>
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
            size="sm"
            onClick={onToggle}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </Button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Date Range */}
            <div>
              <Select
                label="Date Range"
                options={dateRangeOptions}
                value={filters.dateRange}
                onChange={(value) => handleFilterChange('dateRange', value)}
              />
              {filters.dateRange === 'custom' && (
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <Input
                    type="date"
                    label="Start Date"
                    value={filters.customStartDate}
                    onChange={(e) => handleFilterChange('customStartDate', e.target.value)}
                  />
                  <Input
                    type="date"
                    label="End Date"
                    value={filters.customEndDate}
                    onChange={(e) => handleFilterChange('customEndDate', e.target.value)}
                  />
                </div>
              )}
            </div>

            {/* Cities */}
            <div>
              <Select
                label="Cities"
                options={cityOptions}
                value={filters.cities}
                onChange={(value) => handleFilterChange('cities', value)}
                multiple
                searchable
                placeholder="Select cities..."
              />
            </div>

            {/* Demographics */}
            <div>
              <Select
                label="Demographics"
                options={demographicOptions}
                value={filters.demographics}
                onChange={(value) => handleFilterChange('demographics', value)}
              />
            </div>

            {/* Comparison Mode */}
            <div>
              <Select
                label="Comparison Mode"
                options={comparisonOptions}
                value={filters.comparisonMode}
                onChange={(value) => handleFilterChange('comparisonMode', value)}
              />
            </div>

            {/* Fiscal Period */}
            <div>
              <Select
                label="Fiscal Period"
                options={fiscalPeriodOptions}
                value={filters.fiscalPeriod}
                onChange={(value) => handleFilterChange('fiscalPeriod', value)}
              />
            </div>
          </div>

          {/* Applied Filters Summary */}
          {(filters.cities.length > 0 || filters.demographics !== 'all') && (
            <div className="pt-4 border-t border-border">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Tag" size={16} className="text-muted-foreground" />
                <span className="text-sm font-medium text-card-foreground">Applied Filters:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {filters.cities.map(city => {
                  const cityLabel = cityOptions.find(opt => opt.value === city)?.label;
                  return (
                    <span
                      key={city}
                      className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                    >
                      {cityLabel}
                      <button
                        onClick={() => {
                          const newCities = filters.cities.filter(c => c !== city);
                          handleFilterChange('cities', newCities);
                        }}
                        className="ml-1 hover:text-primary/80"
                      >
                        <Icon name="X" size={12} />
                      </button>
                    </span>
                  );
                })}
                {filters.demographics !== 'all' && (
                  <span className="inline-flex items-center px-2 py-1 bg-accent/10 text-accent text-xs rounded-md">
                    {demographicOptions.find(opt => opt.value === filters.demographics)?.label}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdvancedFiltersPanel;