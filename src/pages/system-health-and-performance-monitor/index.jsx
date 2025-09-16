import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import MetricCard from './components/MetricCard';
import PerformanceChart from './components/PerformanceChart';
import AlertStream from './components/AlertStream';
import SystemDependencies from './components/SystemDependencies';
import MaintenanceSchedule from './components/MaintenanceSchedule';
import DatabasePerformance from './components/DatabasePerformance';
import GlobalControls from './components/GlobalControls';

const SystemHealthMonitor = () => {
  const [environment, setEnvironment] = useState('production');
  const [alertSeverity, setAlertSeverity] = useState('all');
  const [refreshInterval, setRefreshInterval] = useState(30);
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Mock system metrics data
  const systemMetrics = [
    {
      title: 'System Uptime',
      value: '99.97',
      unit: '%',
      status: 'healthy',
      trend: 0.03,
      icon: 'Activity',
      description: '30-day average'
    },
    {
      title: 'API Response',
      value: '145',
      unit: 'ms',
      status: 'healthy',
      trend: -12,
      icon: 'Zap',
      description: 'Average response time'
    },
    {
      title: 'Database Performance',
      value: '89',
      unit: '%',
      status: 'warning',
      trend: -5,
      icon: 'Database',
      description: 'Query efficiency'
    },
    {
      title: 'Auth System',
      value: '99.99',
      unit: '%',
      status: 'healthy',
      trend: 0.01,
      icon: 'Shield',
      description: 'Fingerprint auth uptime'
    },
    {
      title: 'Network Latency',
      value: '23',
      unit: 'ms',
      status: 'healthy',
      trend: -8,
      icon: 'Wifi',
      description: 'Inter-city average'
    },
    {
      title: 'Storage Usage',
      value: '67',
      unit: '%',
      status: 'warning',
      trend: 15,
      icon: 'HardDrive',
      description: 'Total capacity used'
    },
    {
      title: 'Active Sessions',
      value: '2.4',
      unit: 'L',
      status: 'healthy',
      trend: 8,
      icon: 'Users',
      description: 'Current user sessions'
    },
    {
      title: 'Security Incidents',
      value: '0',
      unit: '',
      status: 'healthy',
      trend: -100,
      icon: 'AlertTriangle',
      description: 'Last 24 hours'
    }
  ];

  // Mock performance chart data
  const infrastructureData = [
    { time: '14:00', cpu: 45, memory: 62, network: 38 },
    { time: '14:15', cpu: 52, memory: 58, network: 42 },
    { time: '14:30', cpu: 48, memory: 65, network: 45 },
    { time: '14:45', cpu: 55, memory: 61, network: 40 },
    { time: '15:00', cpu: 49, memory: 67, network: 48 },
    { time: '15:15', cpu: 46, memory: 63, network: 35 },
    { time: '15:30', cpu: 53, memory: 69, network: 52 },
    { time: '15:45', cpu: 51, memory: 64, network: 38 },
    { time: '16:00', cpu: 47, memory: 66, network: 44 },
    { time: '16:15', cpu: 50, memory: 62, network: 41 },
    { time: '16:30', cpu: 54, memory: 68, network: 46 },
    { time: '16:45', cpu: 48, memory: 65, network: 39 }
  ];

  const apiPerformanceData = [
    { time: '14:00', responseTime: 142, errorRate: 0.2, throughput: 1250 },
    { time: '14:15', responseTime: 138, errorRate: 0.1, throughput: 1340 },
    { time: '14:30', responseTime: 145, errorRate: 0.3, throughput: 1180 },
    { time: '14:45', responseTime: 151, errorRate: 0.4, throughput: 1420 },
    { time: '15:00', responseTime: 139, errorRate: 0.1, throughput: 1380 },
    { time: '15:15', responseTime: 147, errorRate: 0.2, throughput: 1290 },
    { time: '15:30', responseTime: 143, errorRate: 0.3, throughput: 1360 },
    { time: '15:45', responseTime: 149, errorRate: 0.2, throughput: 1240 },
    { time: '16:00', responseTime: 141, errorRate: 0.1, throughput: 1450 },
    { time: '16:15', responseTime: 146, errorRate: 0.2, throughput: 1320 },
    { time: '16:30', responseTime: 144, errorRate: 0.3, throughput: 1390 },
    { time: '16:45', responseTime: 148, errorRate: 0.2, throughput: 1280 }
  ];

  const databaseData = [
    { time: '14:00', queryTime: 45, connectionTime: 12, indexTime: 8 },
    { time: '14:15', queryTime: 52, connectionTime: 15, indexTime: 10 },
    { time: '14:30', queryTime: 48, connectionTime: 11, indexTime: 9 },
    { time: '14:45', queryTime: 55, connectionTime: 18, indexTime: 12 },
    { time: '15:00', queryTime: 49, connectionTime: 13, indexTime: 7 },
    { time: '15:15', queryTime: 46, connectionTime: 14, indexTime: 11 },
    { time: '15:30', queryTime: 53, connectionTime: 16, indexTime: 9 },
    { time: '15:45', queryTime: 51, connectionTime: 12, indexTime: 8 },
    { time: '16:00', queryTime: 47, connectionTime: 15, indexTime: 10 },
    { time: '16:15', queryTime: 50, connectionTime: 13, indexTime: 9 },
    { time: '16:30', queryTime: 54, connectionTime: 17, indexTime: 11 },
    { time: '16:45', queryTime: 48, connectionTime: 14, indexTime: 8 }
  ];

  // Mock alerts data
  const alertsData = [
    {
      id: 1,
      title: 'High Memory Usage - Mumbai Metro',
      severity: 'warning',
      source: 'Infrastructure Monitor',
      timestamp: new Date(Date.now() - 300000),
      description: `Memory utilization has exceeded 85% threshold on Mumbai Metro Line 1 servers.\nImmediate attention required to prevent service degradation.`,
      details: {
        server: 'MUM-METRO-01',
        memory_usage: '87.3%',
        threshold: '85%',
        affected_services: 'Ticketing, Gate Control'
      },
      actions: ['Scale Resources', 'Investigate', 'Acknowledge']
    },
    {
      id: 2,
      title: 'Database Connection Pool Exhausted',
      severity: 'critical',
      source: 'Database Monitor',
      timestamp: new Date(Date.now() - 180000),
      description: `All database connections are in use across Delhi Bus network.\nNew authentication requests are being queued.`,
      details: {
        database: 'DEL-BUS-DB-01',
        active_connections: '500/500',
        queued_requests: '45',
        avg_wait_time: '2.3s'
      },
      actions: ['Increase Pool Size', 'Restart Service', 'Emergency Scale']
    },
    {
      id: 3,
      title: 'Fingerprint Auth Service Degraded',
      severity: 'warning',
      source: 'Authentication System',
      timestamp: new Date(Date.now() - 120000),
      description: `Authentication response times have increased by 40% in Bangalore Metro.\nUser experience may be impacted during peak hours.`,
      details: {
        service: 'BLR-AUTH-SERVICE',
        response_time: '850ms',
        normal_time: '600ms',
        success_rate: '97.2%'
      },
      actions: ['Check Logs', 'Restart Service', 'Scale Up']
    },
    {
      id: 4,
      title: 'Network Latency Spike - Chennai',
      severity: 'info',
      source: 'Network Monitor',
      timestamp: new Date(Date.now() - 60000),
      description: `Temporary network latency increase detected between Chennai Metro stations.\nMonitoring for pattern development.`,
      details: {
        affected_lines: 'Blue Line, Green Line',
        latency: '45ms',
        normal_latency: '25ms',
        packet_loss: '0.1%'
      },
      actions: ['Monitor', 'Check ISP Status']
    }
  ];

  // Mock system dependencies
  const systemDependencies = [
    {
      id: 1,
      name: 'Payment Gateway',
      description: 'UPI & Card Processing',
      status: 'operational',
      icon: 'CreditCard',
      metrics: {
        uptime: '99.9%',
        response_time: '120ms'
      }
    },
    {
      id: 2,
      name: 'SMS Service',
      description: 'OTP & Notifications',
      status: 'operational',
      icon: 'MessageSquare',
      metrics: {
        delivery_rate: '98.7%',
        avg_delay: '2.1s'
      }
    },
    {
      id: 3,
      name: 'Weather API',
      description: 'Service Adjustments',
      status: 'degraded',
      icon: 'Cloud',
      metrics: {
        availability: '95.2%',
        last_update: '5m ago'
      }
    },
    {
      id: 4,
      name: 'Government ID Verification',
      description: 'Aadhaar Integration',
      status: 'operational',
      icon: 'Shield',
      metrics: {
        verification_rate: '99.1%',
        avg_time: '1.8s'
      }
    },
    {
      id: 5,
      name: 'Backup Systems',
      description: 'Data Redundancy',
      status: 'operational',
      icon: 'Archive',
      metrics: {
        sync_status: '100%',
        last_backup: '2h ago'
      }
    }
  ];

  // Mock maintenance schedule
  const maintenanceSchedule = [
    {
      id: 1,
      title: 'Database Index Optimization',
      type: 'routine',
      system: 'Primary Database Cluster',
      location: 'Mumbai Data Center',
      scheduledDate: '2025-09-17T02:00:00',
      duration: '2 hours',
      impact: 'Minimal - Read-only mode during optimization'
    },
    {
      id: 2,
      title: 'Security Certificate Renewal',
      type: 'critical',
      system: 'Authentication Services',
      location: 'All Regions',
      scheduledDate: '2025-09-18T01:30:00',
      duration: '30 minutes',
      impact: 'Brief authentication service interruption'
    },
    {
      id: 3,
      title: 'Network Infrastructure Upgrade',
      type: 'routine',
      system: 'Core Network',
      location: 'Delhi NCR',
      scheduledDate: '2025-09-20T03:00:00',
      duration: '4 hours',
      impact: 'Reduced redundancy during upgrade window'
    },
    {
      id: 4,
      title: 'Emergency Patch Deployment',
      type: 'emergency',
      system: 'Fingerprint Auth Module',
      location: 'Bangalore Metro',
      scheduledDate: '2025-09-16T22:00:00',
      duration: '1 hour',
      impact: 'Temporary fallback to card-based authentication'
    }
  ];

  const handleManualRefresh = () => {
    setLastRefresh(new Date());
  };

  useEffect(() => {
    if (isAutoRefresh) {
      const interval = setInterval(() => {
        setLastRefresh(new Date());
      }, refreshInterval * 1000);

      return () => clearInterval(interval);
    }
  }, [isAutoRefresh, refreshInterval]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-[1920px] mx-auto p-6">
          {/* Global Controls */}
          <GlobalControls
            environment={environment}
            setEnvironment={setEnvironment}
            alertSeverity={alertSeverity}
            setAlertSeverity={setAlertSeverity}
            refreshInterval={refreshInterval}
            setRefreshInterval={setRefreshInterval}
            isAutoRefresh={isAutoRefresh}
            setIsAutoRefresh={setIsAutoRefresh}
            onManualRefresh={handleManualRefresh}
          />

          {/* System Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4 mb-6">
            {systemMetrics?.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Performance Charts - Left Side (3 columns) */}
            <div className="xl:col-span-3 space-y-6">
              {/* Infrastructure Performance */}
              <PerformanceChart
                title="Infrastructure Performance"
                data={infrastructureData}
                dataKeys={['cpu', 'memory', 'network']}
                colors={['#F97316', '#1E3A8A', '#16A34A']}
                height={300}
              />

              {/* API Performance and Database Performance */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PerformanceChart
                  title="API Performance"
                  data={apiPerformanceData}
                  dataKeys={['responseTime']}
                  colors={['#F97316']}
                  height={250}
                />
                <DatabasePerformance data={databaseData} />
              </div>
            </div>

            {/* Right Sidebar (1 column) */}
            <div className="xl:col-span-1 space-y-6">
              <AlertStream alerts={alertsData} />
              <SystemDependencies dependencies={systemDependencies} />
              <MaintenanceSchedule schedules={maintenanceSchedule} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SystemHealthMonitor;