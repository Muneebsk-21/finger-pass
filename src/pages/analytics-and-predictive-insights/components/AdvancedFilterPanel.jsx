import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const AdvancedFilterPanel = ({ onFiltersChange, isExpanded, onToggleExpanded }) => {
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
    { value: 'age_50_plus', label: 'Age 50+' },
    { value: 'students', label: 'Students' },
    { value: 'professionals', label: 'Professionals' },
    { value: 'senior_citizens', label: 'Senior Citizens' }
  ];

  const comparisonModeOptions = [
    { value: 'yoy', label: 'Year over Year' },
    { value: 'mom', label: 'Month over Month' },
    { value: 'wow', label: 'Week over Week' },
    { value: 'dod', label: 'Day over Day' }
  ];

  const fiscalPeriodOptions = [
    { value: 'current', label: 'Current FY 2024-25' },
    { value: 'previous', label: 'Previous FY 2023-24' },
    { value: 'q1', label: 'Q1 (Apr-Jun)' },
    { value: 'q2', label: 'Q2 (Jul-Sep)' },
    { value: 'q3', label: 'Q3 (Oct-Dec)' },
    { value: 'q4', label: 'Q4 (Jan-Mar)' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleApplyFilters = () => {
    onFiltersChange(filters);
  };

  const handleResetFilters = () => {
    const resetFilters = {
      dateRange: 'last30days',
      customStartDate: '',
      customEndDate: '',
      cities: [],
      demographics: 'all',
      comparisonMode: 'yoy',
      fiscalPeriod: 'current'
    };
    setFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      {/* Filter Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="font-heading font-semibold text-lg text-foreground">
            Advanced Analytics Filters
          </h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
          onClick={onToggleExpanded}
        >
          {isExpanded ? 'Collapse' : 'Expand'}
        </Button>
      </div>
      {/* Filter Content */}
      {isExpanded && (
        <div className="p-4 space-y-6">
          {/* Row 1: Date Range and Fiscal Period */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Select
              label="Date Range"
              options={dateRangeOptions}
              value={filters?.dateRange}
              onChange={(value) => handleFilterChange('dateRange', value)}
            />
            
            {filters?.dateRange === 'custom' && (
              <>
                <Input
                  label="Start Date"
                  type="date"
                  value={filters?.customStartDate}
                  onChange={(e) => handleFilterChange('customStartDate', e?.target?.value)}
                />
                <Input
                  label="End Date"
                  type="date"
                  value={filters?.customEndDate}
                  onChange={(e) => handleFilterChange('customEndDate', e?.target?.value)}
                />
              </>
            )}
            
            <Select
              label="Fiscal Period"
              options={fiscalPeriodOptions}
              value={filters?.fiscalPeriod}
              onChange={(value) => handleFilterChange('fiscalPeriod', value)}
            />
          </div>

          {/* Row 2: Cities and Demographics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Cities"
              description="Select multiple cities for comparison"
              options={cityOptions}
              value={filters?.cities}
              onChange={(value) => handleFilterChange('cities', value)}
              multiple
              searchable
              placeholder="Select cities..."
            />
            
            <Select
              label="Demographics"
              options={demographicOptions}
              value={filters?.demographics}
              onChange={(value) => handleFilterChange('demographics', value)}
            />
          </div>

          {/* Row 3: Comparison Mode */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Comparison Mode"
              options={comparisonModeOptions}
              value={filters?.comparisonMode}
              onChange={(value) => handleFilterChange('comparisonMode', value)}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="flex space-x-3">
              <Button
                variant="default"
                iconName="Search"
                iconPosition="left"
                onClick={handleApplyFilters}
              >
                Apply Filters
              </Button>
              <Button
                variant="outline"
                iconName="RotateCcw"
                iconPosition="left"
                onClick={handleResetFilters}
              >
                Reset
              </Button>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="Info" size={16} />
              <span>Filters applied to all analytics views</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedFilterPanel;