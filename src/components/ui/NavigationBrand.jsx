import React from 'react';
import { useNavigate } from 'react-router-dom';


const NavigationBrand = () => {
  const navigate = useNavigate();

  const handleBrandClick = () => {
    navigate('/national-transportation-command-center');
  };

  return (
    <button
      onClick={handleBrandClick}
      className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-200 focus-ring rounded-lg p-1"
      aria-label="Go to Command Center"
    >
      {/* Government of India Emblem */}
      <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg shadow-sm">
        <img src="https://images.scalebranding.com/head-biometric-fingerprint-logo-2f4e125e-753f-402b-a5a8-69cd82aaaa4c.jpg" 
           alt="" />
      </div>

      {/* Brand Text */}
      <div className="hidden sm:block">
        <div className="text-lg font-heading font-semibold text-foreground leading-tight">
          Finger Pass
        </div>
        <div className="text-xs text-muted-foreground font-body leading-tight">
          Government of India
        </div>
      </div>

      {/* Mobile Brand Text */}
      <div className="sm:hidden">
        <div className="text-base font-heading font-semibold text-foreground">
          AuraFlow
        </div>
      </div>
    </button>
  );
};

export default NavigationBrand;