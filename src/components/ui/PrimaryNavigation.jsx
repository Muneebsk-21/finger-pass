import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import NavigationBrand from './NavigationBrand';
import ConnectionStatus from './ConnectionStatus';
import UserContext from './UserContext';

const PrimaryNavigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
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
      icon: 'TrendingUp',
      tooltip: 'Strategic insights and predictive modeling'
    },
    {
      label: 'System Health',
      path: '/system-health-and-performance-monitor',
      icon: 'Activity',
      tooltip: 'Technical infrastructure monitoring'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-nav bg-background/95 backdrop-blur-nav border-b border-border transition-all duration-300 ${
        isScrolled ? 'shadow-card' : ''
      }`}
    >
      <nav className="flex items-center justify-between h-16 px-6 lg:px-8">
        {/* Brand Section */}
        <div className="flex items-center">
          <NavigationBrand />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`
                relative flex items-center px-4 py-2 rounded-lg text-sm font-medium font-heading
                transition-all duration-200 hover-lift press-feedback focus-ring
                ${isActivePath(item?.path)
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-foreground hover:bg-muted hover:text-foreground'
                }
              `}
              title={item?.tooltip}
            >
              <Icon 
                name={item?.icon} 
                size={18} 
                className="mr-2" 
              />
              {item?.label}
              {isActivePath(item?.path) && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary-foreground rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          <ConnectionStatus />
          <UserContext />
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted focus-ring"
            aria-label="Toggle mobile menu"
          >
            <Icon 
              name={isMobileMenuOpen ? 'X' : 'Menu'} 
              size={20} 
            />
          </button>
        </div>
      </nav>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border shadow-modal">
          <div className="px-4 py-2 space-y-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`
                  w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium font-heading
                  transition-all duration-200 press-feedback focus-ring
                  ${isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                  }
                `}
              >
                <Icon 
                  name={item?.icon} 
                  size={18} 
                  className="mr-3" 
                />
                <div className="flex-1 text-left">
                  <div>{item?.label}</div>
                  <div className="text-xs opacity-70 mt-1">{item?.tooltip}</div>
                </div>
                {isActivePath(item?.path) && (
                  <Icon 
                    name="Check" 
                    size={16} 
                    className="text-primary-foreground" 
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default PrimaryNavigation;