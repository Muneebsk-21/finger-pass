import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StatisticalInsightsPanel = () => {
  const [selectedInsight, setSelectedInsight] = useState('summary');

  const insights = {
    summary: {
      title: 'Statistical Summary',
      icon: 'BarChart3',
      data: [
        { label: 'Mean Daily Ridership', value: '4.2L', change: '+8.3%' },
        { label: 'Standard Deviation', value: '0.87L', change: '-2.1%' },
        { label: 'Peak Hour Variance', value: '15.4%', change: '+1.2%' },
        { label: 'Seasonal Coefficient', value: '0.23', change: '+0.05' }
      ]
    },
    accuracy: {
      title: 'Model Accuracy',
      icon: 'Target',
      data: [
        { label: 'Overall Accuracy', value: '91.2%', change: '+2.4%' },
        { label: 'Short-term (7d)', value: '94.7%', change: '+1.8%' },
        { label: 'Medium-term (30d)', value: '89.3%', change: '+3.1%' },
        { label: 'Long-term (90d)', value: '86.8%', change: '+2.9%' }
      ]
    },
    quality: {
      title: 'Data Quality',
      icon: 'Shield',
      data: [
        { label: 'Completeness', value: '98.7%', change: '+0.3%' },
        { label: 'Consistency', value: '96.4%', change: '+1.1%' },
        { label: 'Timeliness', value: '99.2%', change: '+0.1%' },
        { label: 'Validity', value: '97.8%', change: '+0.7%' }
      ]
    }
  };

  const bookmarks = [
    {
      id: 'peak_analysis',
      name: 'Peak Hour Analysis',
      description: 'Morning rush hour patterns across metros',
      date: '2024-09-15',
      icon: 'Clock'
    },
    {
      id: 'festival_impact',
      name: 'Festival Impact Study',
      description: 'Ridership during Diwali and Dussehra',
      date: '2024-09-14',
      icon: 'Calendar'
    },
    {
      id: 'weather_correlation',
      name: 'Weather Correlation',
      description: 'Monsoon impact on ridership patterns',
      date: '2024-09-13',
      icon: 'Cloud'
    },
    {
      id: 'capacity_optimization',
      name: 'Capacity Optimization',
      description: 'Resource allocation recommendations',
      date: '2024-09-12',
      icon: 'Settings'
    }
  ];

  const keyFindings = [
    {
      id: 1,
      title: 'Peak Hour Concentration',
      description: 'Morning peak (8-10 AM) accounts for 32% of daily ridership',
      impact: 'High',
      confidence: '94%'
    },
    {
      id: 2,
      title: 'Weather Sensitivity',
      description: 'Heavy rainfall reduces ridership by average 18-25%',
      impact: 'Medium',
      confidence: '87%'
    },
    {
      id: 3,
      title: 'Festival Surge Pattern',
      description: 'Pre-festival days show 40-60% increase in ridership',
      impact: 'High',
      confidence: '91%'
    }
  ];

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'text-error bg-error/10';
      case 'Medium': return 'text-warning bg-warning/10';
      case 'Low': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  return (
    <div className="space-y-4">
      {/* Statistical Insights */}
      <div className="bg-card border border-border rounded-lg shadow-sm">
        <div className="p-4 border-b border-border">
          <h3 className="text-lg font-heading font-semibold text-card-foreground">
            Statistical Insights
          </h3>
        </div>

        {/* Insight Tabs */}
        <div className="flex border-b border-border">
          {Object.entries(insights).map(([key, insight]) => (
            <button
              key={key}
              onClick={() => setSelectedInsight(key)}
              className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                selectedInsight === key
                  ? 'text-primary border-b-2 border-primary bg-primary/5'
                  : 'text-muted-foreground hover:text-card-foreground'
              }`}
            >
              <Icon name={insight.icon} size={14} />
              <span className="hidden sm:inline">{insight.title}</span>
            </button>
          ))}
        </div>

        {/* Insight Content */}
        <div className="p-4">
          <div className="space-y-3">
            {insights[selectedInsight].data.map((item, index) => (
              <div key={index} className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">{item.label}</span>
                <div className="text-right">
                  <div className="text-sm font-medium text-card-foreground">{item.value}</div>
                  <div className={`text-xs ${
                    item.change.startsWith('+') ? 'text-success' : 'text-error'
                  }`}>
                    {item.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Findings */}
      <div className="bg-card border border-border rounded-lg shadow-sm">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-heading font-semibold text-card-foreground">
              Key Findings
            </h3>
            <Button variant="ghost" size="sm" iconName="RefreshCw">
              Refresh
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-3">
          {keyFindings.map((finding) => (
            <div key={finding.id} className="p-3 bg-muted/20 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-sm font-medium text-card-foreground">
                  {finding.title}
                </h4>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-md ${getImpactColor(finding.impact)}`}>
                    {finding.impact}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {finding.confidence}
                  </span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {finding.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bookmark Manager */}
      <div className="bg-card border border-border rounded-lg shadow-sm">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-heading font-semibold text-card-foreground">
              Saved Analysis
            </h3>
            <Button variant="ghost" size="sm" iconName="Plus">
              Save Current
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-2">
          {bookmarks.map((bookmark) => (
            <div
              key={bookmark.id}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/20 transition-colors duration-200 cursor-pointer"
            >
              <div className="p-2 bg-primary/10 rounded-lg">
                <Icon name={bookmark.icon} size={16} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-card-foreground truncate">
                  {bookmark.name}
                </h4>
                <p className="text-xs text-muted-foreground truncate">
                  {bookmark.description}
                </p>
                <div className="text-xs text-muted-foreground mt-1">
                  {new Date(bookmark.date).toLocaleDateString('en-IN')}
                </div>
              </div>
              <Button variant="ghost" size="sm" iconName="ExternalLink">
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Processing Status */}
      <div className="bg-card border border-border rounded-lg shadow-sm">
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-card-foreground">
              Data Processing Status
            </h3>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-xs text-success">Live</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Model Refresh</span>
              <span className="text-card-foreground">2 min ago</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Data Quality Check</span>
              <span className="text-success">Passed</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Next Update</span>
              <span className="text-card-foreground">in 8 min</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticalInsightsPanel;