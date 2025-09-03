// Enhanced Data Management for Monitoring Dashboard

class DataManager {
  constructor() {
    this.timeRange = '1h';
    this.customRange = null;
    this.updateInterval = null;
    this.initializeData();
  }

  initializeData() {
    // Base time for generating timestamps
    this.baseTime = new Date();

    // Generate initial datasets
    this.generateTimeSeriesData();
    this.generateInfrastructureData();
    this.generateAnomalyData();
    this.generatePredictionData();
  }

  generateTimeSeriesData() {
    const timePoints = this.getTimePoints();

    // Application metrics with time filtering
    this.applicationData = {
      responseTime: timePoints.map((time, index) => ({
        time: time,
        value: 120 + Math.sin(index * 0.3) * 30 + Math.random() * 20
      })),
      requestRate: [
        { endpoint: "/api/users", requests: 1250 + Math.floor(Math.random() * 200) },
        { endpoint: "/api/orders", requests: 890 + Math.floor(Math.random() * 150) },
        { endpoint: "/api/products", requests: 2340 + Math.floor(Math.random() * 300) },
        { endpoint: "/api/auth", requests: 456 + Math.floor(Math.random() * 100) },
        { endpoint: "/api/payments", requests: 678 + Math.floor(Math.random() * 120) }
      ],
      errorRate: 2.3 + (Math.random() - 0.5) * 1,
      activeUsers: 1847 + Math.floor(Math.random() * 200),
      uptime: 99.97,
      apiEndpoints: [
        { name: "/api/users", status: "healthy", responseTime: "145ms" },
        { name: "/api/orders", status: "healthy", responseTime: "167ms" },
        { name: "/api/products", status: "healthy", responseTime: "134ms" },
        { name: "/api/auth", status: "warning", responseTime: "290ms" },
        { name: "/api/payments", status: "healthy", responseTime: "156ms" },
        { name: "/api/inventory", status: "healthy", responseTime: "178ms" }
      ],
      recentErrors: [
        { time: "10:15 AM", message: "Database connection timeout on /api/users", severity: "critical" },
        { time: "10:12 AM", message: "High response time on /api/payments", severity: "warning" },
        { time: "10:08 AM", message: "Rate limit exceeded for user ID 12345", severity: "warning" },
        { time: "10:05 AM", message: "Authentication failed for API key", severity: "info" }
      ]
    };

    // System metrics with time filtering
    this.systemData = {
      cpuUsage: timePoints.map((time, index) => ({
        time: time,
        value: 45 + Math.sin(index * 0.2) * 15 + Math.random() * 10
      })),
      memoryUsage: 67.5 + (Math.random() - 0.5) * 10,
      diskIO: {
        read: 125.6 + (Math.random() - 0.5) * 50,
        write: 89.3 + (Math.random() - 0.5) * 30
      },
      networkThroughput: timePoints.map((time, index) => ({
        time: time,
        inbound: 200 + Math.sin(index * 0.25) * 50 + Math.random() * 30,
        outbound: 150 + Math.cos(index * 0.3) * 40 + Math.random() * 25
      })),
      loadAverage: [
        1.2 + (Math.random() - 0.5) * 0.5,
        1.8 + (Math.random() - 0.5) * 0.8,
        2.1 + (Math.random() - 0.5) * 1.0
      ],
      memoryDistribution: {
        used: 67.5,
        cached: 15.2,
        free: 17.3
      }
    };
  }

  generateInfrastructureData() {
    // Server health data
    this.infrastructureData = {
      servers: [
        { name: "web-server-01", status: "healthy", cpu: "45%", memory: "67%", uptime: "99.9%" },
        { name: "web-server-02", status: "healthy", cpu: "52%", memory: "71%", uptime: "99.8%" },
        { name: "db-server-01", status: "warning", cpu: "78%", memory: "85%", uptime: "99.5%" },
        { name: "cache-server-01", status: "healthy", cpu: "23%", memory: "45%", uptime: "99.9%" },
        { name: "api-server-01", status: "healthy", cpu: "41%", memory: "62%", uptime: "99.7%" },
        { name: "api-server-02", status: "healthy", cpu: "38%", memory: "58%", uptime: "99.8%" }
      ],
      containers: [
        { name: "nginx-ingress", status: "healthy", restarts: 0, age: "5d" },
        { name: "user-service", status: "healthy", restarts: 1, age: "3d" },
        { name: "order-service", status: "warning", restarts: 3, age: "2d" },
        { name: "payment-service", status: "healthy", restarts: 0, age: "4d" },
        { name: "notification-service", status: "healthy", restarts: 1, age: "1d" },
        { name: "redis-cache", status: "healthy", restarts: 0, age: "7d" },
        { name: "mongodb", status: "healthy", restarts: 0, age: "12d" },
        { name: "elasticsearch", status: "warning", restarts: 2, age: "6d" }
      ],
      pods: [
        { name: "user-service-7b8f9c-xyz12", node: "node-01", status: "running", ready: "1/1" },
        { name: "user-service-7b8f9c-abc34", node: "node-02", status: "running", ready: "1/1" },
        { name: "order-service-9d2e1a-def56", node: "node-01", status: "pending", ready: "0/1" },
        { name: "payment-service-4f7h8i-ghi78", node: "node-03", status: "running", ready: "1/1" },
        { name: "redis-cache-2k9l3m-jkl90", node: "node-02", status: "running", ready: "1/1" },
        { name: "mongodb-1a4b7c-mno12", node: "node-03", status: "running", ready: "1/1" },
        { name: "nginx-ingress-5e8f1g-pqr34", node: "node-01", status: "running", ready: "1/1" },
        { name: "elasticsearch-3h6i9j-stu56", node: "node-02", status: "terminating", ready: "0/1" }
      ]
    };
  }

  generateAnomalyData() {
    const timePoints = this.getTimePoints();

    this.anomalyData = {
      detectedAnomalies: [
        { time: "09:45", type: "CPU Spike", component: "db-server-01", severity: "medium", score: 0.85, description: "Unusual CPU utilization pattern detected" },
        { time: "10:02", type: "Memory Leak", component: "order-service", severity: "high", score: 0.92, description: "Memory usage trending upward consistently" },
        { time: "10:15", type: "Network Latency", component: "api-server-02", severity: "low", score: 0.67, description: "Response time anomaly in network requests" },
        { time: "10:23", type: "Disk I/O Spike", component: "web-server-01", severity: "medium", score: 0.78, description: "Unexpected increase in disk operations" }
      ],
      modelAccuracy: 94.7,
      thresholds: {
        cpu: { current: 80, recommended: 75 },
        memory: { current: 85, recommended: 80 },
        responseTime: { current: 500, recommended: 400 },
        diskIO: { current: 1000, recommended: 800 }
      },
      anomalyTrends: timePoints.map((time, index) => ({
        time: time,
        score: Math.max(0, Math.min(1, 0.1 + Math.sin(index * 0.4) * 0.3 + Math.random() * 0.2))
      })),
      patternAnalysis: [
        { pattern: "Daily CPU Peak", frequency: "Daily 14:00-16:00", confidence: 0.95 },
        { pattern: "Memory Growth", frequency: "Weekly accumulation", confidence: 0.87 },
        { pattern: "Network Congestion", frequency: "Peak hours", confidence: 0.82 }
      ]
    };
  }

  generatePredictionData() {
    // Generate detailed failure predictions with timelines
    this.predictionData = {
      overallRisk: "Low",
      riskScore: 23.5,
      immediatePredictions: [
        {
          title: "Storage Full Warning",
          description: "Primary storage partition (/var/log) is projected to reach capacity",
          timeline: "8 days",
          severity: "warning",
          confidence: 0.89,
          component: "db-server-01",
          recommendation: "Implement log rotation or expand storage"
        },
        {
          title: "Memory Threshold Breach",
          description: "order-service memory usage expected to cross 90% threshold",
          timeline: "4 days",
          severity: "critical",
          confidence: 0.94,
          component: "order-service",
          recommendation: "Scale service horizontally or optimize memory usage"
        },
        {
          title: "SSL Certificate Expiry",
          description: "API Gateway SSL certificate expires soon",
          timeline: "12 days",
          severity: "warning",
          confidence: 1.0,
          component: "nginx-ingress",
          recommendation: "Renew SSL certificate before expiration"
        },
        {
          title: "Database Connection Pool",
          description: "Connection pool may reach limit during peak hours",
          timeline: "2 days",
          severity: "warning",
          confidence: 0.76,
          component: "mongodb",
          recommendation: "Increase connection pool size or optimize queries"
        },
        {
          title: "Container Resource Limit",
          description: "payment-service approaching CPU resource limits",
          timeline: "6 days",
          severity: "critical",
          confidence: 0.83,
          component: "payment-service",
          recommendation: "Increase resource limits or optimize performance"
        }
      ],
      failureProbability: [
        { component: "Database", probability: 12.3, trend: "increasing" },
        { component: "Load Balancer", probability: 8.7, trend: "stable" },
        { component: "Cache", probability: 15.9, trend: "decreasing" },
        { component: "Storage", probability: 25.2, trend: "increasing" },
        { component: "Network", probability: 6.2, trend: "stable" },
        { component: "API Gateway", probability: 18.7, trend: "increasing" }
      ],
      historicalPatterns: [
        {
          pattern: "Weekend Traffic Spike",
          description: "System load increases 40% during weekend peaks",
          frequency: "Weekly",
          impact: "Medium",
          lastOccurrence: "Last Sunday"
        },
        {
          pattern: "Monthly Batch Processing",
          description: "End-of-month reports cause database strain",
          frequency: "Monthly",
          impact: "High",
          lastOccurrence: "28 days ago"
        },
        {
          pattern: "Daily Log Rotation",
          description: "Brief I/O spike during log rotation at 3 AM",
          frequency: "Daily",
          impact: "Low",
          lastOccurrence: "Today 3:00 AM"
        }
      ],
      maintenanceSchedule: [
        { component: "db-server-01", scheduled: "2025-08-20", type: "Preventive", description: "Database optimization and index rebuild" },
        { component: "api-server-01", scheduled: "2025-08-22", type: "Predictive", description: "Memory leak investigation and patch" },
        { component: "nginx-ingress", scheduled: "2025-08-25", type: "Security", description: "SSL certificate renewal" },
        { component: "elasticsearch", scheduled: "2025-08-27", type: "Preventive", description: "Cluster rebalancing and optimization" }
      ],
      timelinePredictions: [
        { time: "Next 24h", event: "Normal operations expected", risk: "Low" },
        { time: "2-3 days", event: "Database connection pool limit", risk: "Medium" },
        { time: "4-5 days", event: "order-service memory threshold", risk: "High" },
        { time: "1 week", event: "Storage capacity warning", risk: "Medium" },
        { time: "2 weeks", event: "SSL certificate expiry", risk: "Medium" }
      ]
    };
  }

  getTimePoints() {
    const points = [];
    const now = new Date();
    let interval, count;

    switch(this.timeRange) {
      case '5m':
        interval = 30 * 1000; // 30 seconds
        count = 10;
        break;
      case '1h':
        interval = 5 * 60 * 1000; // 5 minutes
        count = 12;
        break;
      case '6h':
        interval = 30 * 60 * 1000; // 30 minutes
        count = 12;
        break;
      case '24h':
        interval = 2 * 60 * 60 * 1000; // 2 hours
        count = 12;
        break;
      default:
        interval = 5 * 60 * 1000;
        count = 12;
    }

    for (let i = count - 1; i >= 0; i--) {
      const time = new Date(now - (i * interval));
      points.push(this.formatTime(time));
    }

    return points;
  }

  formatTime(date) {
    if (this.timeRange === '5m' || this.timeRange === '1h') {
      return date.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } else {
      return date.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    }
  }

  updateTimeRange(newRange, customStart = null, customEnd = null) {
    this.timeRange = newRange;
    if (newRange === 'custom' && customStart && customEnd) {
      this.customRange = { start: customStart, end: customEnd };
    }
    this.generateTimeSeriesData();
    return this.getAllData();
  }

  // Simulate real-time updates
  startRealTimeUpdates(callback) {
    this.updateInterval = setInterval(() => {
      this.simulateDataUpdate();
      if (callback) callback(this.getAllData());
    }, 5000); // Update every 5 seconds
  }

  stopRealTimeUpdates() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
  }

  simulateDataUpdate() {
    // Update some metrics with small random variations
    this.applicationData.activeUsers += Math.floor((Math.random() - 0.5) * 20);
    this.applicationData.errorRate = Math.max(0, this.applicationData.errorRate + (Math.random() - 0.5) * 0.5);
    this.systemData.memoryUsage = Math.max(0, Math.min(100, this.systemData.memoryUsage + (Math.random() - 0.5) * 2));

    // Add new data points to time series
    const currentTime = this.formatTime(new Date());

    // Update response time chart
    this.applicationData.responseTime.shift();
    this.applicationData.responseTime.push({
      time: currentTime,
      value: 120 + Math.sin(Date.now() * 0.001) * 30 + Math.random() * 20
    });

    // Update CPU chart
    this.systemData.cpuUsage.shift();
    this.systemData.cpuUsage.push({
      time: currentTime,
      value: 45 + Math.sin(Date.now() * 0.0008) * 15 + Math.random() * 10
    });
  }

  getAllData() {
    return {
      application: this.applicationData,
      system: this.systemData,
      infrastructure: this.infrastructureData,
      monitoring: this.getMonitoringData(),
      anomaly: this.anomalyData,
      prediction: this.predictionData,
      timeRange: this.timeRange
    };
  }

  getMonitoringData() {
    return {
      services: [
        { name: "API Gateway", status: "healthy", uptime: 99.99, responseTime: "12ms" },
        { name: "User Service", status: "healthy", uptime: 99.95, responseTime: "23ms" },
        { name: "Order Service", status: "degraded", uptime: 98.7, responseTime: "156ms" },
        { name: "Payment Service", status: "healthy", uptime: 99.98, responseTime: "34ms" },
        { name: "Notification Service", status: "healthy", uptime: 99.92, responseTime: "45ms" },
        { name: "Analytics Service", status: "healthy", uptime: 99.87, responseTime: "78ms" }
      ],
      alerts: [
        { id: 1, severity: "warning", message: "High memory usage on db-server-01", time: "10:15 AM", component: "Database" },
        { id: 2, severity: "info", message: "Backup completed successfully", time: "09:30 AM", component: "Storage" },
        { id: 3, severity: "critical", message: "order-service connection timeout", time: "08:45 AM", component: "Microservice" },
        { id: 4, severity: "warning", message: "SSL certificate expires in 14 days", time: "08:20 AM", component: "Security" }
      ],
      events: [
        { time: "10:25", title: "Auto-scaling triggered", description: "Added 2 instances to user-service" },
        { time: "10:15", title: "Memory alert", description: "db-server-01 exceeded 85% memory usage" },
        { time: "09:45", title: "Deployment completed", description: "payment-service v2.1.3 deployed successfully" },
        { time: "09:30", title: "Backup completed", description: "Daily database backup finished" },
        { time: "09:15", title: "Health check passed", description: "All services passed health verification" }
      ]
    };
  }
}

// Create global data manager instance
window.dataManager = new DataManager();
