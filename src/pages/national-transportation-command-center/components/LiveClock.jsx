import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const LiveClock = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date?.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="flex items-center space-x-3 bg-card rounded-lg px-4 py-3 shadow-card">
      <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full">
        <Icon name="Clock" size={20} className="text-primary" />
      </div>
      <div className="flex flex-col">
        <div className="font-data text-lg font-semibold text-foreground">
          {formatTime(currentTime)}
        </div>
        <div className="font-body text-xs text-muted-foreground">
          {formatDate(currentTime)} IST
        </div>
      </div>
    </div>
  );
};

export default LiveClock;