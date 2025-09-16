import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const UserContext = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [sessionTimeLeft, setSessionTimeLeft] = useState(3600); // 1 hour in seconds
  
  // Mock user data - in real app this would come from auth context
  const userData = {
    name: 'Dilip Kumar',
    role: 'Senior Transport Officer',
    authority: 'Central Command',
    avatar: null,
    lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    permissions: ['view_national', 'manage_cities', 'export_data']
  };

  useEffect(() => {
    // Session countdown timer
    const timer = setInterval(() => {
      setSessionTimeLeft(prev => {
        if (prev <= 0) {
          // Handle session timeout
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatSessionTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getInitials = (name) => {
    return name?.split(' ')?.map(word => word?.[0])?.join('')?.toUpperCase()?.slice(0, 2);
  };

  const handleLogout = () => {
    // In real app, this would call auth logout
    console.log('Logging out...');
    setIsDropdownOpen(false);
  };

  const handleExtendSession = () => {
    setSessionTimeLeft(3600); // Reset to 1 hour
    setIsDropdownOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors duration-200 focus-ring"
        aria-label="User menu"
      >
        {/* User Avatar */}
        <div className="flex items-center justify-center w-8 h-8 bg-secondary text-secondary-foreground rounded-full text-sm font-medium font-heading">
          {userData?.avatar ? (
            <img 
              src={userData?.avatar} 
              alt={userData?.name}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            getInitials(userData?.name)
          )}
        </div>

        {/* User Info - Hidden on mobile */}
        <div className="hidden md:block text-left">
          <div className="text-sm font-medium font-body text-foreground leading-tight">
            {userData?.name}
          </div>
          <div className="text-xs text-muted-foreground leading-tight">
            {userData?.role}
          </div>
        </div>

        {/* Dropdown Arrow */}
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`text-muted-foreground transition-transform duration-200 ${
            isDropdownOpen ? 'rotate-180' : ''
          }`}
        />

        {/* Session Warning Indicator */}
        {sessionTimeLeft < 300 && sessionTimeLeft > 0 && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-warning rounded-full animate-pulse" />
        )}
      </button>
      {/* User Dropdown Menu */}
      {isDropdownOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-modal z-dropdown">
          <div className="p-4">
            {/* User Header */}
            <div className="flex items-center space-x-3 pb-3 border-b border-border">
              <div className="flex items-center justify-center w-12 h-12 bg-secondary text-secondary-foreground rounded-full text-lg font-medium font-heading">
                {getInitials(userData?.name)}
              </div>
              <div className="flex-1">
                <div className="text-base font-medium font-body text-popover-foreground">
                  {userData?.name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {userData?.role}
                </div>
                <div className="text-xs text-muted-foreground">
                  {userData?.authority}
                </div>
              </div>
            </div>

            {/* Session Info */}
            <div className="py-3 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Session expires in:</span>
                <span className={`font-data font-medium ${
                  sessionTimeLeft < 300 ? 'text-warning' : 'text-popover-foreground'
                }`}>
                  {formatSessionTime(sessionTimeLeft)}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Last login:</span>
                <span className="font-data text-popover-foreground">
                  {userData?.lastLogin?.toLocaleString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="py-3 border-t border-border space-y-1">
              <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors text-left">
                <Icon name="User" size={16} className="text-muted-foreground" />
                <span className="text-sm font-body text-popover-foreground">Profile Settings</span>
              </button>
              
              <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors text-left">
                <Icon name="Bell" size={16} className="text-muted-foreground" />
                <span className="text-sm font-body text-popover-foreground">Notifications</span>
              </button>
              
              <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors text-left">
                <Icon name="HelpCircle" size={16} className="text-muted-foreground" />
                <span className="text-sm font-body text-popover-foreground">Help & Support</span>
              </button>
            </div>

            {/* Session Actions */}
            <div className="pt-3 border-t border-border space-y-2">
              {sessionTimeLeft < 300 && sessionTimeLeft > 0 && (
                <button
                  onClick={handleExtendSession}
                  className="w-full px-3 py-2 bg-warning text-warning-foreground rounded-md text-sm font-medium hover:bg-warning/90 transition-colors"
                >
                  Extend Session
                </button>
              )}
              
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center space-x-2 px-3 py-2 bg-error text-error-foreground rounded-md text-sm font-medium hover:bg-error/90 transition-colors"
              >
                <Icon name="LogOut" size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserContext;