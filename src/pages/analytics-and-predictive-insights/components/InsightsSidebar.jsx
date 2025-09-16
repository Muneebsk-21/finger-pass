import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InsightsSidebar = () => {
  const [activeTab, setActiveTab] = useState('insights');
  const [bookmarks, setBookmarks] = useState([
    {
      id: 1,
      name: 'Q3 Ridership Analysis',
      type: 'trend',
      date: '15/09/2024',
      filters: 'Delhi, Mumbai | Last 3 months'
    },
    {
      id: 2,
      name: 'Weather Impact Study',
      type: 'correlation',
      date: '12/09/2024',
      filters: 'All cities | Monsoon period'
    },
    {
      id: 3,
      name: 'Festival Season Forecast',
      type: 'prediction',
      date: '10/09/2024',
      filters: 'Top 5 cities | Oct-Nov 2024'
    }
  ]);

  const statisticalInsights = [
    {
      title: 'Peak Hour Optimization',
      value: '23% improvement',
      description: 'Predicted capacity optimization during 8-10 AM slots across metro networks.',
      confidence: 94,
      impact: 'high'
    },
    {
      title: 'Seasonal Trend',
      value: 'Monsoon -15%',
      description: 'Historical data shows consistent ridership decline during heavy rainfall periods.',
      confidence: 89,
      impact: 'medium'
    },
    {
      title: 'Weekend Pattern',
      value: '+32% leisure travel',
      description: 'Weekend ridership shows strong correlation with entertainment district proximity.',
      confidence: 91,
      impact: 'medium'
    },
    {
      title: 'Digital Payment Adoption',
      value: '78% contactless',
      description: 'Rapid shift towards digital payments, reducing boarding time by 12 seconds average.',
      confidence: 96,
      impact: 'high'
    }
  ];

  const modelAccuracy = [
    { model: 'Ridership Forecasting', accuracy: 94.2, status: 'excellent' },
    { model: 'Demand Prediction', accuracy: 91.8, status: 'good' },
    { model: 'Revenue Estimation', accuracy: 88.5, status: 'good' },
    { model: 'Capacity Planning', accuracy: 92.1, status: 'excellent' },
    { model: 'Maintenance Scheduling', accuracy: 87.3, status: 'fair' }
  ];

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-success';
      case 'medium': return 'text-warning';
      case 'low': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getAccuracyStatus = (accuracy) => {
    if (accuracy >= 90) return { color: 'text-success', label: 'Excellent' };
    if (accuracy >= 85) return { color: 'text-warning', label: 'Good' };
    return { color: 'text-error', label: 'Needs Improvement' };
  };

  const removeBookmark = (id) => {
    setBookmarks(bookmarks?.filter(bookmark => bookmark?.id !== id));
  };

  return (
    <div className="bg-card rounded-lg border border-border h-fit">
      <div className="border-b border-border">
        <div className="flex">
          <button
            onClick={() => setActiveTab('insights')}
            className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'insights' ?'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Lightbulb" size={16} />
              <span>Insights</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('models')}
            className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'models' ?'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Brain" size={16} />
              <span>Models</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('bookmarks')}
            className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'bookmarks' ?'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Bookmark" size={16} />
              <span>Saved</span>
            </div>
          </button>
        </div>
      </div>
      <div className="p-4">
        {activeTab === 'insights' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-heading font-semibold text-foreground">
                Statistical Insights
              </h3>
              <Button variant="ghost" size="sm" iconName="RefreshCw">
                Refresh
              </Button>
            </div>
            
            {statisticalInsights?.map((insight, index) => (
              <div key={index} className="p-3 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-medium text-foreground">
                    {insight?.title}
                  </h4>
                  <span className={`text-xs font-medium ${getImpactColor(insight?.impact)}`}>
                    {insight?.impact?.toUpperCase()}
                  </span>
                </div>
                <p className="text-lg font-heading font-semibold text-primary mb-2">
                  {insight?.value}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  {insight?.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    Confidence
                  </span>
                  <span className="text-xs font-medium text-success">
                    {insight?.confidence}%
                  </span>
                </div>
                <div className="w-full bg-border rounded-full h-1 mt-1">
                  <div 
                    className="bg-success rounded-full h-1 transition-all duration-300"
                    style={{ width: `${insight?.confidence}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'models' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-heading font-semibold text-foreground">
                Model Performance
              </h3>
              <div className="text-xs text-muted-foreground">
                Last updated: 18:01 IST
              </div>
            </div>
            
            {modelAccuracy?.map((model, index) => {
              const status = getAccuracyStatus(model?.accuracy);
              return (
                <div key={index} className="p-3 rounded-lg bg-muted/50 border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-foreground">
                      {model?.model}
                    </h4>
                    <span className={`text-xs font-medium ${status?.color}`}>
                      {status?.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-heading font-semibold text-foreground">
                      {model?.accuracy}%
                    </span>
                    <Icon name="TrendingUp" size={16} className="text-success" />
                  </div>
                  <div className="w-full bg-border rounded-full h-2">
                    <div 
                      className={`rounded-full h-2 transition-all duration-300 ${
                        model?.accuracy >= 90 ? 'bg-success' : 
                        model?.accuracy >= 85 ? 'bg-warning' : 'bg-error'
                      }`}
                      style={{ width: `${model?.accuracy}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'bookmarks' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-heading font-semibold text-foreground">
                Saved Analysis
              </h3>
              <Button variant="ghost" size="sm" iconName="Plus">
                Save Current
              </Button>
            </div>
            
            {bookmarks?.map((bookmark) => (
              <div key={bookmark?.id} className="p-3 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-medium text-foreground">
                    {bookmark?.name}
                  </h4>
                  <button
                    onClick={() => removeBookmark(bookmark?.id)}
                    className="text-muted-foreground hover:text-error transition-colors"
                  >
                    <Icon name="X" size={14} />
                  </button>
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Calendar" size={12} className="text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {bookmark?.date}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {bookmark?.filters}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 w-full"
                  iconName="Play"
                  iconPosition="left"
                >
                  Load Analysis
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InsightsSidebar;