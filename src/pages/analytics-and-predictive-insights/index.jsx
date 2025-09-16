import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import MetricCard from './components/MetricCard';
import FilterPanel from './components/FilterPanel';
import TrendChart from './components/TrendChart';
import CorrelationChart from './components/CorrelationChart';
import ComparisonChart from './components/ComparisonChart';
import InsightsSidebar from './components/InsightsSidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AnalyticsAndPredictiveInsights = () => {
  const [activeChartTab, setActiveChartTab] = useState('trends');
  const [isFilterExpanded, setIsFilterExpanded] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [filters, setFilters] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date?.toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  const metricsData = [
    {
      title: 'Ridership Growth Rate',
      value: '+18.5%',
      change: '+2.3%',
      changeType: 'positive',
      icon: 'TrendingUp',
      trend: 85,
      confidence: 94,
      description: 'YoY growth showing strong recovery post-pandemic with sustained upward trajectory.'
    },
    {
      title: 'Seasonal Pattern Index',
      value: '0.87',
      change: '+0.12',
      changeType: 'positive',
      icon: 'Calendar',
      trend: 67,
      confidence: 89,
      description: 'Normalized seasonal variation index indicating predictable ridership patterns.'
    },
    {
      title: 'Capacity Forecast',
      value: '4.2 Cr',
      change: '+0.8 Cr',
      changeType: 'positive',
      icon: 'Users',
      trend: 78,
      confidence: 91,
      description: 'Predicted monthly ridership for October 2024 based on historical trends.'
    },
    {
      title: 'Revenue Projection',
      value: '₹1,247 Cr',
      change: '+₹156 Cr',
      changeType: 'positive',
      icon: 'IndianRupee',
      trend: 82,
      confidence: 88,
      description: 'Quarterly revenue forecast incorporating fare adjustments and ridership growth.'
    }
  ];

  const chartTabs = [
    { id: 'trends', label: 'Trend Analysis', icon: 'LineChart' },
    { id: 'predictions', label: 'Predictive Models', icon: 'Brain' },
    { id: 'correlations', label: 'Correlation Analysis', icon: 'Scatter3D' },
    { id: 'comparisons', label: 'City Benchmarking', icon: 'BarChart3' }
  ];

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // In a real application, this would trigger data refetch
    console.log('Filters updated:', newFilters);
  };

  const exportData = (format) => {
    // Mock export functionality
    console.log(`Exporting data in ${format} format`);
  };

  return (
    <>
      <Helmet>
        <title>Analytics & Predictive Insights - Finger Pass Dashboard</title>
        <meta name="description" content="Strategic analytics dashboard with comprehensive ridership pattern analysis and predictive modeling for India's transportation network" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Page Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
              <div>
                <h1 className="text-3xl font-heading font-semibold text-foreground mb-2">
                  Analytics & Predictive Insights
                </h1>
                <p className="text-muted-foreground">
                  Strategic analytics dashboard for ridership pattern analysis and predictive modeling
                </p>
              </div>
              <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="Clock" size={16} />
                  <span>Last Updated: {formatTime(currentTime)} IST</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Download"
                    iconPosition="left"
                    onClick={() => exportData('pdf')}
                  >
                    Export Report
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    iconName="RefreshCw"
                    iconPosition="left"
                  >
                    Refresh Data
                  </Button>
                </div>
              </div>
            </div>

            {/* Advanced Filters */}
            <FilterPanel
              onFiltersChange={handleFiltersChange}
              isExpanded={isFilterExpanded}
              onToggleExpanded={() => setIsFilterExpanded(!isFilterExpanded)}
            />

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {metricsData?.map((metric, index) => (
                <MetricCard
                  key={index}
                  title={metric?.title}
                  value={metric?.value}
                  change={metric?.change}
                  changeType={metric?.changeType}
                  icon={metric?.icon}
                  trend={metric?.trend}
                  confidence={metric?.confidence}
                  description={metric?.description}
                />
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
              {/* Charts Section */}
              <div className="xl:col-span-3">
                <div className="bg-card rounded-lg border border-border">
                  {/* Chart Tabs */}
                  <div className="border-b border-border">
                    <div className="flex overflow-x-auto">
                      {chartTabs?.map((tab) => (
                        <button
                          key={tab?.id}
                          onClick={() => setActiveChartTab(tab?.id)}
                          className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                            activeChartTab === tab?.id
                              ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          <Icon name={tab?.icon} size={16} />
                          <span>{tab?.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Chart Content */}
                  <div className="p-6">
                    {activeChartTab === 'trends' && (
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="text-lg font-heading font-semibold text-foreground">
                            Historical Trends & Future Projections
                          </h3>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm" iconName="ZoomIn">
                              Zoom
                            </Button>
                            <Button variant="ghost" size="sm" iconName="Download">
                              Export
                            </Button>
                          </div>
                        </div>
                        <TrendChart type="area" data={[]} title="Historical Trends & Future Projections" />
                      </div>
                    )}

                    {activeChartTab === 'predictions' && (
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="text-lg font-heading font-semibold text-foreground">
                            Predictive Modeling with Confidence Intervals
                          </h3>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm" iconName="Settings">
                              Model Config
                            </Button>
                            <Button variant="ghost" size="sm" iconName="Download">
                              Export
                            </Button>
                          </div>
                        </div>
                        <TrendChart type="line" data={[]} title="Predictive Modeling with Confidence Intervals" />
                        <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div className="text-center">
                              <p className="text-muted-foreground">Model Accuracy</p>
                              <p className="text-lg font-semibold text-success">94.2%</p>
                            </div>
                            <div className="text-center">
                              <p className="text-muted-foreground">Prediction Horizon</p>
                              <p className="text-lg font-semibold text-foreground">3 Months</p>
                            </div>
                            <div className="text-center">
                              <p className="text-muted-foreground">Confidence Level</p>
                              <p className="text-lg font-semibold text-primary">95%</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeChartTab === 'correlations' && (
                      <CorrelationChart title="Weather & Event Impact Analysis" />
                    )}

                    {activeChartTab === 'comparisons' && (
                      <ComparisonChart title="Multi-City Performance Benchmarking" />
                    )}
                  </div>
                </div>

                {/* Additional Analysis Tools */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-card rounded-lg p-6 border border-border">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-heading font-semibold text-foreground">
                        Hypothesis Testing
                      </h3>
                      <Button variant="ghost" size="sm" iconName="Play">
                        Run Test
                      </Button>
                    </div>
                    <div className="space-y-3">
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm font-medium text-foreground mb-1">
                          Weekend vs Weekday Ridership
                        </p>
                        <p className="text-xs text-muted-foreground">
                          H₀: No significant difference in ridership patterns
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-muted-foreground">p-value: 0.003</span>
                          <span className="text-xs text-success font-medium">Significant</span>
                        </div>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm font-medium text-foreground mb-1">
                          Fare Impact on Ridership
                        </p>
                        <p className="text-xs text-muted-foreground">
                          H₀: Fare changes don't affect ridership
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-muted-foreground">p-value: 0.012</span>
                          <span className="text-xs text-success font-medium">Significant</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card rounded-lg p-6 border border-border">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-heading font-semibold text-foreground">
                        Data Quality Monitor
                      </h3>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-success rounded-full"></div>
                        <span className="text-sm text-success">Healthy</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Data Completeness</span>
                        <span className="text-sm font-medium text-foreground">98.7%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-success rounded-full h-2" style={{ width: '98.7%' }}></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Accuracy Score</span>
                        <span className="text-sm font-medium text-foreground">96.2%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-success rounded-full h-2" style={{ width: '96.2%' }}></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Freshness</span>
                        <span className="text-sm font-medium text-foreground">Real-time</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="xl:col-span-1">
                <InsightsSidebar />
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default AnalyticsAndPredictiveInsights;