// Main Application Logic for Monitoring Dashboard

class MonitoringDashboard {
  constructor() {
    this.currentTab = 'application';
    this.isRealTimeEnabled = true;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.updateCurrentTime();
    this.loadInitialData();
    this.startRealTimeUpdates();

    // Update time every second
    setInterval(() => this.updateCurrentTime(), 1000);
  }

  setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.switchTab(e.target.dataset.tab);
      });
    });

    // Time range selector
    const timeRangeSelect = document.getElementById('timeRange');
    if (timeRangeSelect) {
      timeRangeSelect.addEventListener('change', (e) => {
        this.handleTimeRangeChange(e.target.value);
      });
    }

    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        this.refreshData();
      });
    }

    // Custom date picker
    const applyCustomBtn = document.getElementById('applyCustomRange');
    const cancelCustomBtn = document.getElementById('cancelCustomRange');

    if (applyCustomBtn) {
      applyCustomBtn.addEventListener('click', () => {
        this.applyCustomDateRange();
      });
    }

    if (cancelCustomBtn) {
      cancelCustomBtn.addEventListener('click', () => {
        this.hideCustomDatePicker();
      });
    }
  }

  switchTab(tabName) {
    // Update active tab button
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Show/hide tab content
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');

    this.currentTab = tabName;

    // Load specific tab data
    this.loadTabData(tabName);
  }

  handleTimeRangeChange(timeRange) {
    if (timeRange === 'custom') {
      this.showCustomDatePicker();
    } else {
      const data = window.dataManager.updateTimeRange(timeRange);
      this.updateAllDisplays(data);
      window.chartManager.updateAllCharts(data);
    }
  }

  showCustomDatePicker() {
    const picker = document.getElementById('customDatePicker');
    if (picker) {
      picker.classList.remove('hidden');

      // Set default values to last 24 hours
      const now = new Date();
      const yesterday = new Date(now - 24 * 60 * 60 * 1000);

      document.getElementById('startDate').value = yesterday.toISOString().slice(0, 16);
      document.getElementById('endDate').value = now.toISOString().slice(0, 16);
    }
  }

  hideCustomDatePicker() {
    const picker = document.getElementById('customDatePicker');
    if (picker) {
      picker.classList.add('hidden');
    }
    // Reset to previous selection
    document.getElementById('timeRange').value = window.dataManager.timeRange;
  }

  applyCustomDateRange() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    if (startDate && endDate) {
      const data = window.dataManager.updateTimeRange('custom', startDate, endDate);
      this.updateAllDisplays(data);
      window.chartManager.updateAllCharts(data);
      this.hideCustomDatePicker();
    }
  }

  refreshData() {
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
      refreshBtn.classList.add('loading');
      refreshBtn.disabled = true;
    }

    // Simulate refresh delay
    setTimeout(() => {
      const data = window.dataManager.getAllData();
      this.updateAllDisplays(data);
      window.chartManager.updateAllCharts(data);

      if (refreshBtn) {
        refreshBtn.classList.remove('loading');
        refreshBtn.disabled = false;
      }
    }, 1000);
  }

  updateCurrentTime() {
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
      const now = new Date();
      timeElement.textContent = now.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    }
  }

  loadInitialData() {
    const data = window.dataManager.getAllData();
    this.updateAllDisplays(data);
    window.chartManager.initializeCharts(data);
  }

  loadTabData(tabName) {
    const data = window.dataManager.getAllData();

    switch(tabName) {
      case 'system':
        this.updateInfrastructureHealth(data.infrastructure);
        break;
      case 'anomaly':
        this.updateAnomalyDisplays(data.anomaly);
        break;
      case 'prediction':
        this.updatePredictionDisplays(data.prediction);
        break;
    }
  }

  updateAllDisplays(data) {
    this.updateOverviewMetrics(data);
    this.updateApplicationDisplays(data.application);
    this.updateSystemDisplays(data.system);
    this.updateInfrastructureHealth(data.infrastructure);
    this.updateMonitoringDisplays(data.monitoring);
    this.updateAnomalyDisplays(data.anomaly);
    this.updatePredictionDisplays(data.prediction);
  }

  updateOverviewMetrics(data) {
    // Application overview
    this.updateElement('avgResponseTime', `${data.application.responseTime.slice(-1)[0]?.value.toFixed(0) || 0}ms`);
    this.updateElement('activeUsers', data.application.activeUsers.toLocaleString());
    this.updateElement('errorRate', `${data.application.errorRate.toFixed(1)}%`);
    this.updateElement('uptime', `${data.application.uptime}%`);

    // System overview
    this.updateElement('cpuUsage', `${data.system.cpuUsage.slice(-1)[0]?.value.toFixed(0) || 0}%`);
    this.updateElement('memoryUsage', `${data.system.memoryUsage.toFixed(1)}%`);
    this.updateElement('diskIO', `${data.system.diskIO.read.toFixed(0)}MB/s`);

    const latestNetwork = data.system.networkThroughput.slice(-1)[0];
    this.updateElement('networkThroughput', `${latestNetwork?.inbound.toFixed(0) || 0}MB/s`);

    // Anomaly overview
    this.updateElement('modelAccuracy', `${data.anomaly.modelAccuracy}%`);
    this.updateElement('anomaliesDetected', data.anomaly.detectedAnomalies.length.toString());
    this.updateElement('riskScore', data.prediction.overallRisk);

    // Monitoring overview
    const healthyServices = data.monitoring.services.filter(s => s.status === 'healthy').length;
    const totalServices = data.monitoring.services.length;
    document.querySelector('.metrics-overview .metric-value').textContent = `${healthyServices}/${totalServices} Healthy`;

    this.updateElement('activeAlerts', data.monitoring.alerts.length.toString());

    // Prediction overview
    this.updateElement('overallRisk', data.prediction.overallRisk);
    this.updateElement('activePredictions', data.prediction.immediatePredictions.length.toString());
  }

  updateApplicationDisplays(appData) {
    // API Status Grid
    const apiStatusGrid = document.getElementById('apiStatusGrid');
    if (apiStatusGrid && appData.apiEndpoints) {
      apiStatusGrid.innerHTML = appData.apiEndpoints.map(api => `
        <div class="api-item ${api.status}">
          <div class="api-name">${api.name}</div>
          <div class="api-response-time">${api.responseTime}</div>
        </div>
      `).join('');
    }

    // Error Log
    const errorLog = document.getElementById('errorLog');
    if (errorLog && appData.recentErrors) {
      errorLog.innerHTML = appData.recentErrors.map(error => `
        <div class="error-item ${error.severity}">
          <div class="error-time">${error.time}</div>
          <div class="error-message">${error.message}</div>
        </div>
      `).join('');
    }
  }

  updateSystemDisplays(systemData) {
    // Load Average Display
    const loadAverageDisplay = document.getElementById('loadAverageDisplay');
    if (loadAverageDisplay && systemData.loadAverage) {
      loadAverageDisplay.innerHTML = `
        <div class="load-metric">
          <div class="load-value">${systemData.loadAverage[0].toFixed(1)}</div>
          <div class="load-label">1 min</div>
        </div>
        <div class="load-metric">
          <div class="load-value">${systemData.loadAverage[1].toFixed(1)}</div>
          <div class="load-label">5 min</div>
        </div>
        <div class="load-metric">
          <div class="load-value">${systemData.loadAverage[2].toFixed(1)}</div>
          <div class="load-label">15 min</div>
        </div>
      `;
    }
  }

  updateInfrastructureHealth(infraData) {
    // Server Health
    const serverHealth = document.getElementById('serverHealth');
    if (serverHealth && infraData.servers) {
      serverHealth.innerHTML = infraData.servers.map(server => `
        <div class="health-item ${server.status}">
          <div class="health-item-name">${server.name}</div>
          <div class="health-item-status status-${server.status}">${server.status}</div>
        </div>
      `).join('');
    }

    // Container Health
    const containerHealth = document.getElementById('containerHealth');
    if (containerHealth && infraData.containers) {
      containerHealth.innerHTML = infraData.containers.map(container => `
        <div class="health-item ${container.status}">
          <div class="health-item-name">${container.name}</div>
          <div class="health-item-status status-${container.status}">${container.status}</div>
        </div>
      `).join('');
    }

    // Pod Health
    const podHealth = document.getElementById('podHealth');
    if (podHealth && infraData.pods) {
      podHealth.innerHTML = infraData.pods.map(pod => {
        const status = pod.status === 'running' ? 'healthy' : 
                     pod.status === 'pending' ? 'warning' : 'critical';
        return `
          <div class="health-item ${status}">
            <div class="health-item-name">${pod.name}</div>
            <div class="health-item-status status-${status}">${pod.status}</div>
          </div>
        `;
      }).join('');
    }
  }

  updateMonitoringDisplays(monitoringData) {
    // Service Status Grid
    const serviceStatusGrid = document.getElementById('serviceStatusGrid');
    if (serviceStatusGrid && monitoringData.services) {
      serviceStatusGrid.innerHTML = monitoringData.services.map(service => `
        <div class="service-item">
          <div class="service-name">${service.name}</div>
          <div class="service-status">${service.status.toUpperCase()}</div>
          <div class="service-uptime">${service.uptime}% uptime</div>
          <div class="service-response">${service.responseTime}</div>
        </div>
      `).join('');
    }

    // Alerts List
    const alertsList = document.getElementById('alertsList');
    if (alertsList && monitoringData.alerts) {
      alertsList.innerHTML = monitoringData.alerts.map(alert => `
        <div class="alert-item ${alert.severity}">
          <div class="alert-time">${alert.time}</div>
          <div class="alert-message">${alert.message}</div>
          <div class="alert-component">${alert.component}</div>
        </div>
      `).join('');
    }

    // Events Timeline
    const eventsTimeline = document.getElementById('eventsTimeline');
    if (eventsTimeline && monitoringData.events) {
      eventsTimeline.innerHTML = monitoringData.events.map(event => `
        <div class="timeline-item">
          <div class="timeline-time">${event.time}</div>
          <div class="timeline-content">
            <div class="timeline-title">${event.title}</div>
            <div class="timeline-description">${event.description}</div>
          </div>
        </div>
      `).join('');
    }
  }

  updateAnomalyDisplays(anomalyData) {
    // Anomaly List
    const anomalyList = document.getElementById('anomalyList');
    if (anomalyList && anomalyData.detectedAnomalies) {
      anomalyList.innerHTML = anomalyData.detectedAnomalies.map(anomaly => `
        <div class="anomaly-item">
          <div class="anomaly-time">${anomaly.time}</div>
          <div class="anomaly-type"><strong>${anomaly.type}</strong></div>
          <div class="anomaly-component">${anomaly.component}</div>
          <div class="anomaly-score">Score: ${(anomaly.score * 100).toFixed(1)}%</div>
          <div class="anomaly-description">${anomaly.description}</div>
        </div>
      `).join('');
    }

    // Threshold Configuration
    const thresholdConfig = document.getElementById('thresholdConfig');
    if (thresholdConfig && anomalyData.thresholds) {
      thresholdConfig.innerHTML = Object.entries(anomalyData.thresholds).map(([key, values]) => `
        <div class="threshold-item">
          <div class="threshold-name">${key.toUpperCase()}</div>
          <div class="threshold-value">Current: ${values.current} | Rec: ${values.recommended}</div>
        </div>
      `).join('');
    }

    // Pattern Analysis
    const patternAnalysis = document.getElementById('patternAnalysis');
    if (patternAnalysis && anomalyData.patternAnalysis) {
      patternAnalysis.innerHTML = anomalyData.patternAnalysis.map(pattern => `
        <div class="pattern-item">
          <div class="pattern-name"><strong>${pattern.pattern}</strong></div>
          <div class="pattern-frequency">${pattern.frequency}</div>
          <div class="pattern-confidence">Confidence: ${(pattern.confidence * 100).toFixed(1)}%</div>
        </div>
      `).join('');
    }
  }

  updatePredictionDisplays(predictionData) {
    // Immediate Predictions
    const immediatePredictions = document.getElementById('immediatepredictions');
    if (immediatePredictions && predictionData.immediatePredictions) {
      immediatePredictions.innerHTML = predictionData.immediatePredictions.map(prediction => `
        <div class="prediction-item ${prediction.severity}">
          <div class="prediction-content">
            <div class="prediction-title">${prediction.title}</div>
            <div class="prediction-description">${prediction.description}</div>
            <div class="prediction-timeline">Expected in: ${prediction.timeline}</div>
            <div class="prediction-component">Component: ${prediction.component}</div>
            <div class="prediction-recommendation"><strong>Action:</strong> ${prediction.recommendation}</div>
          </div>
          <div class="prediction-severity severity-${prediction.severity}">${prediction.severity.toUpperCase()}</div>
        </div>
      `).join('');
    }

    // Timeline Predictions
    const timelinePredictions = document.getElementById('timelinePredictions');
    if (timelinePredictions && predictionData.timelinePredictions) {
      timelinePredictions.innerHTML = predictionData.timelinePredictions.map(prediction => `
        <div class="timeline-item">
          <div class="timeline-time">${prediction.time}</div>
          <div class="timeline-content">
            <div class="timeline-title">${prediction.event}</div>
            <div class="timeline-description">Risk Level: ${prediction.risk}</div>
          </div>
        </div>
      `).join('');
    }

    // Historical Patterns
    const historicalPatterns = document.getElementById('historicalPatterns');
    if (historicalPatterns && predictionData.historicalPatterns) {
      historicalPatterns.innerHTML = predictionData.historicalPatterns.map(pattern => `
        <div class="pattern-item">
          <div class="pattern-name"><strong>${pattern.pattern}</strong></div>
          <div class="pattern-description">${pattern.description}</div>
          <div class="pattern-frequency">Frequency: ${pattern.frequency}</div>
          <div class="pattern-impact">Impact: ${pattern.impact}</div>
          <div class="pattern-last">Last: ${pattern.lastOccurrence}</div>
        </div>
      `).join('');
    }

    // Maintenance Schedule
    const maintenanceSchedule = document.getElementById('maintenanceSchedule');
    if (maintenanceSchedule && predictionData.maintenanceSchedule) {
      maintenanceSchedule.innerHTML = predictionData.maintenanceSchedule.map(maintenance => `
        <div class="maintenance-item">
          <div class="maintenance-component"><strong>${maintenance.component}</strong></div>
          <div class="maintenance-date">${maintenance.scheduled}</div>
          <div class="maintenance-type">${maintenance.type}</div>
          <div class="maintenance-description">${maintenance.description}</div>
        </div>
      `).join('');
    }
  }

  updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = value;
    }
  }

  startRealTimeUpdates() {
    if (this.isRealTimeEnabled) {
      window.dataManager.startRealTimeUpdates((data) => {
        this.updateAllDisplays(data);
        window.chartManager.updateAllCharts(data);
      });
    }
  }

  stopRealTimeUpdates() {
    window.dataManager.stopRealTimeUpdates();
  }

  toggleRealTime() {
    this.isRealTimeEnabled = !this.isRealTimeEnabled;
    if (this.isRealTimeEnabled) {
      this.startRealTimeUpdates();
    } else {
      this.stopRealTimeUpdates();
    }
  }
}

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.dashboard = new MonitoringDashboard();
});

// Handle page visibility changes to optimize performance
document.addEventListener('visibilitychange', () => {
  if (window.dashboard) {
    if (document.hidden) {
      window.dashboard.stopRealTimeUpdates();
    } else {
      window.dashboard.startRealTimeUpdates();
    }
  }
});

// Handle window resize for responsive charts
window.addEventListener('resize', () => {
  Object.values(window.chartManager.charts).forEach(chart => {
    if (chart) {
      chart.resize();
    }
  });
});

// Export for potential external use
window.MonitoringDashboard = MonitoringDashboard;
