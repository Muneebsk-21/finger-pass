import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      label: 'Command Center',
      path: '/national-transportation-command-center',
      icon: 'Monitor',
      tooltip: 'National real-time monitoring dashboard'
    },
    {
      label: 'City Operations',
      path: '/city-operations-deep-dive',
      icon: 'Building2',
      tooltip: 'Regional operational control and management'
    },
    {
      label: 'Analytics',
      path: '/analytics-and-predictive-insights',
      icon: 'BarChart3',
      tooltip: 'Strategic insights and predictive modeling'
    },
    {
      label: 'System Health',
      path: '/system-health-and-performance-monitor',
      icon: 'Activity',
      tooltip: 'Technical infrastructure monitoring'
    }
  ];

  const userInfo = {
    name: 'Dilip Kumar',
    role: 'Central Authority',
    department: 'Ministry of Road Transport & Highways',
    lastLogin: '2025-09-16 17:30:00'
  };

  useEffect(() => {
    // Simulate connection status monitoring
    const interval = setInterval(() => {
      const statuses = ['connected', 'warning', 'error'];
      const randomStatus = statuses?.[Math.floor(Math.random() * statuses?.length)];
      setConnectionStatus(randomStatus);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getConnectionStatusText = () => {
    switch (connectionStatus) {
      case 'connected': return 'Live Data';
      case 'warning': return 'Delayed';
      case 'error': return 'Offline';
      default: return 'Unknown';
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-nav border-b border-border">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Brand Section */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => handleNavigation('/national-transportation-command-center')}
            className="flex items-center space-x-3 focus-ring rounded-lg p-2 -ml-2 nav-transition hover:bg-muted"
          >
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <img src="https://images.scalebranding.com/head-biometric-fingerprint-logo-2f4e125e-753f-402b-a5a8-69cd82aaaa4c.jpg" 
                alt="" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-heading font-semibold text-foreground">
                Finger Pass
              </h1>
              <p className="text-xs text-muted-foreground">
                Government Dashboard
              </p>
            </div>
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems?.map((item) => {
            const isActive = location?.pathname === item?.path;
            return (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-lg nav-transition focus-ring
                  ${isActive 
                    ? 'bg-primary text-primary-foreground shadow-card' 
                    : 'text-foreground hover:bg-muted nav-hover'
                  }
                `}
                title={item?.tooltip}
              >
                <Icon name={item?.icon} size={18} />
                <span className="font-medium text-sm">{item?.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Connection Status */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1 rounded-full bg-muted">
            <div className={`w-2 h-2 rounded-full ${getConnectionStatusColor()} connection-pulse`} />
            <span className="text-xs font-medium text-muted-foreground">
              {getConnectionStatusText()}
            </span>
          </div>

          {/* User Context */}
          <div className="hidden md:flex items-center space-x-3 px-3 py-2 rounded-lg bg-muted">
            <div className="flex items-center justify-center w-8 h-8 bg-secondary rounded-full">
              <Icon name="User" size={16} color="white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{userInfo?.name}</p>
              <p className="text-xs text-muted-foreground">{userInfo?.role}</p>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <div className="px-4 py-4 space-y-2">
            {/* Mobile Connection Status */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted mb-4">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${getConnectionStatusColor()} connection-pulse`} />
                <span className="text-sm font-medium text-foreground">
                  {getConnectionStatusText()}
                </span>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{userInfo?.name}</p>
                <p className="text-xs text-muted-foreground">{userInfo?.role}</p>
              </div>
            </div>

            {/* Mobile Navigation Items */}
            {navigationItems?.map((item) => {
              const isActive = location?.pathname === item?.path;
              return (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 rounded-lg nav-transition focus-ring
                    ${isActive 
                      ? 'bg-primary text-primary-foreground shadow-card' 
                      : 'text-foreground hover:bg-muted'
                    }
                  `}
                >
                  <Icon name={item?.icon} size={20} />
                  <div className="text-left">
                    <p className="font-medium text-sm">{item?.label}</p>
                    <p className="text-xs opacity-75">{item?.tooltip}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;