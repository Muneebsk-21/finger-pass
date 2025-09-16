import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import CityOperationsDeepDive from './pages/city-operations-deep-dive';
import SystemHealthMonitor from './pages/system-health-and-performance-monitor';
import AnalyticsAndPredictiveInsights from './pages/analytics-and-predictive-insights';
import NationalTransportationCommandCenter from './pages/national-transportation-command-center';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AnalyticsAndPredictiveInsights />} />
        <Route path="/city-operations-deep-dive" element={<CityOperationsDeepDive />} />
        <Route path="/system-health-and-performance-monitor" element={<SystemHealthMonitor />} />
        <Route path="/analytics-and-predictive-insights" element={<AnalyticsAndPredictiveInsights />} />
        <Route path="/national-transportation-command-center" element={<NationalTransportationCommandCenter />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
