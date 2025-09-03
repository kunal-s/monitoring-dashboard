// Chart Configuration and Management for Monitoring Dashboard

class ChartManager {
  constructor() {
    this.charts = {};
    this.chartDefaults = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#cbd5e1'
          }
        }
      },
      scales: {
        x: {
          ticks: { color: '#94a3b8' },
          grid: { color: '#374151' }
        },
        y: {
          ticks: { color: '#94a3b8' },
          grid: { color: '#374151' }
        }
      }
    };
  }

  // Initialize all charts
  initializeCharts(data) {
    this.createResponseTimeChart(data.application.responseTime);
    this.createRequestRateChart(data.application.requestRate);
    this.createCpuChart(data.system.cpuUsage);
    this.createMemoryChart(data.system.memoryDistribution);
    this.createNetworkChart(data.system.networkThroughput);
    this.createAnomalyChart(data.anomaly.anomalyTrends);
    this.createFailureProbabilityChart(data.prediction.failureProbability);
  }

  // Response Time Chart (Line Chart)
  createResponseTimeChart(data) {
    const ctx = document.getElementById('responseTimeChart');
    if (!ctx) return;

    if (this.charts.responseTime) {
      this.charts.responseTime.destroy();
    }

    this.charts.responseTime = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.map(d => d.time),
        datasets: [{
          label: 'Response Time (ms)',
          data: data.map(d => d.value),
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        ...this.chartDefaults,
        scales: {
          ...this.chartDefaults.scales,
          y: {
            ...this.chartDefaults.scales.y,
            beginAtZero: false,
            title: {
              display: true,
              text: 'Response Time (ms)',
              color: '#cbd5e1'
            }
          }
        },
        plugins: {
          ...this.chartDefaults.plugins,
          tooltip: {
            callbacks: {
              label: (context) => `${context.dataset.label}: ${context.parsed.y.toFixed(1)}ms`
            }
          }
        }
      }
    });
  }

  // Request Rate Chart (Bar Chart)
  createRequestRateChart(data) {
    const ctx = document.getElementById('requestRateChart');
    if (!ctx) return;

    if (this.charts.requestRate) {
      this.charts.requestRate.destroy();
    }

    this.charts.requestRate = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.map(d => d.endpoint),
        datasets: [{
          label: 'Requests/min',
          data: data.map(d => d.requests),
          backgroundColor: [
            'rgba(34, 197, 94, 0.8)',
            'rgba(59, 130, 246, 0.8)',
            'rgba(168, 85, 247, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(239, 68, 68, 0.8)'
          ],
          borderColor: [
            'rgba(34, 197, 94, 1)',
            'rgba(59, 130, 246, 1)',
            'rgba(168, 85, 247, 1)',
            'rgba(245, 158, 11, 1)',
            'rgba(239, 68, 68, 1)'
          ],
          borderWidth: 1
        }]
      },
      options: {
        ...this.chartDefaults,
        scales: {
          ...this.chartDefaults.scales,
          y: {
            ...this.chartDefaults.scales.y,
            beginAtZero: true,
            title: {
              display: true,
              text: 'Requests per minute',
              color: '#cbd5e1'
            }
          }
        }
      }
    });
  }

  // CPU Usage Chart (Area Chart)
  createCpuChart(data) {
    const ctx = document.getElementById('cpuChart');
    if (!ctx) return;

    if (this.charts.cpu) {
      this.charts.cpu.destroy();
    }

    this.charts.cpu = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.map(d => d.time),
        datasets: [{
          label: 'CPU Usage (%)',
          data: data.map(d => d.value),
          borderColor: '#f59e0b',
          backgroundColor: 'rgba(245, 158, 11, 0.2)',
          borderWidth: 2,
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        ...this.chartDefaults,
        scales: {
          ...this.chartDefaults.scales,
          y: {
            ...this.chartDefaults.scales.y,
            beginAtZero: true,
            max: 100,
            title: {
              display: true,
              text: 'CPU Usage (%)',
              color: '#cbd5e1'
            }
          }
        },
        plugins: {
          ...this.chartDefaults.plugins,
          tooltip: {
            callbacks: {
              label: (context) => `${context.dataset.label}: ${context.parsed.y.toFixed(1)}%`
            }
          }
        }
      }
    });
  }

  // Memory Distribution Chart (Doughnut Chart)
  createMemoryChart(data) {
    const ctx = document.getElementById('memoryChart');
    if (!ctx) return;

    if (this.charts.memory) {
      this.charts.memory.destroy();
    }

    this.charts.memory = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Used', 'Cached', 'Free'],
        datasets: [{
          data: [data.used, data.cached, data.free],
          backgroundColor: [
            'rgba(239, 68, 68, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(34, 197, 94, 0.8)'
          ],
          borderColor: [
            'rgba(239, 68, 68, 1)',
            'rgba(245, 158, 11, 1)',
            'rgba(34, 197, 94, 1)'
          ],
          borderWidth: 2
        }]
      },
      options: {
        ...this.chartDefaults,
        cutout: '70%',
        plugins: {
          ...this.chartDefaults.plugins,
          tooltip: {
            callbacks: {
              label: (context) => `${context.label}: ${context.parsed.toFixed(1)}%`
            }
          }
        }
      }
    });
  }

  // Network Traffic Chart (Multi-line Chart)
  createNetworkChart(data) {
    const ctx = document.getElementById('networkChart');
    if (!ctx) return;

    if (this.charts.network) {
      this.charts.network.destroy();
    }

    this.charts.network = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.map(d => d.time),
        datasets: [{
          label: 'Inbound (MB/s)',
          data: data.map(d => d.inbound),
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          borderWidth: 2,
          fill: false,
          tension: 0.4
        }, {
          label: 'Outbound (MB/s)',
          data: data.map(d => d.outbound),
          borderColor: '#8b5cf6',
          backgroundColor: 'rgba(139, 92, 246, 0.1)',
          borderWidth: 2,
          fill: false,
          tension: 0.4
        }]
      },
      options: {
        ...this.chartDefaults,
        scales: {
          ...this.chartDefaults.scales,
          y: {
            ...this.chartDefaults.scales.y,
            beginAtZero: true,
            title: {
              display: true,
              text: 'Network Traffic (MB/s)',
              color: '#cbd5e1'
            }
          }
        },
        plugins: {
          ...this.chartDefaults.plugins,
          tooltip: {
            callbacks: {
              label: (context) => `${context.dataset.label}: ${context.parsed.y.toFixed(1)} MB/s`
            }
          }
        }
      }
    });
  }

  // Anomaly Detection Chart (Scatter/Line Chart)
  createAnomalyChart(data) {
    const ctx = document.getElementById('anomalyChart');
    if (!ctx) return;

    if (this.charts.anomaly) {
      this.charts.anomaly.destroy();
    }

    // Separate normal and anomalous points
    const normalPoints = data.filter(d => d.score < 0.7);
    const anomalyPoints = data.filter(d => d.score >= 0.7);

    this.charts.anomaly = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.map(d => d.time),
        datasets: [{
          label: 'Anomaly Score',
          data: data.map(d => d.score),
          borderColor: '#06b6d4',
          backgroundColor: 'rgba(6, 182, 212, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4
        }, {
          label: 'Threshold',
          data: new Array(data.length).fill(0.7),
          borderColor: '#ef4444',
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderDash: [5, 5],
          fill: false,
          pointRadius: 0
        }]
      },
      options: {
        ...this.chartDefaults,
        scales: {
          ...this.chartDefaults.scales,
          y: {
            ...this.chartDefaults.scales.y,
            beginAtZero: true,
            max: 1,
            title: {
              display: true,
              text: 'Anomaly Score',
              color: '#cbd5e1'
            }
          }
        },
        plugins: {
          ...this.chartDefaults.plugins,
          tooltip: {
            callbacks: {
              label: (context) => {
                if (context.datasetIndex === 0) {
                  return `Anomaly Score: ${context.parsed.y.toFixed(3)}`;
                }
                return `Threshold: ${context.parsed.y.toFixed(1)}`;
              }
            }
          }
        }
      }
    });
  }

  // Failure Probability Chart (Horizontal Bar Chart)
  createFailureProbabilityChart(data) {
    const ctx = document.getElementById('failureProbabilityChart');
    if (!ctx) return;

    if (this.charts.failureProbability) {
      this.charts.failureProbability.destroy();
    }

    const colors = data.map(d => {
      if (d.probability > 20) return 'rgba(239, 68, 68, 0.8)';
      if (d.probability > 10) return 'rgba(245, 158, 11, 0.8)';
      return 'rgba(34, 197, 94, 0.8)';
    });

    const borderColors = data.map(d => {
      if (d.probability > 20) return 'rgba(239, 68, 68, 1)';
      if (d.probability > 10) return 'rgba(245, 158, 11, 1)';
      return 'rgba(34, 197, 94, 1)';
    });

    this.charts.failureProbability = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.map(d => d.component),
        datasets: [{
          label: 'Failure Probability (%)',
          data: data.map(d => d.probability),
          backgroundColor: colors,
          borderColor: borderColors,
          borderWidth: 1
        }]
      },
      options: {
        ...this.chartDefaults,
        indexAxis: 'y',
        scales: {
          x: {
            ...this.chartDefaults.scales.x,
            beginAtZero: true,
            max: 30,
            title: {
              display: true,
              text: 'Failure Probability (%)',
              color: '#cbd5e1'
            }
          },
          y: {
            ...this.chartDefaults.scales.y
          }
        },
        plugins: {
          ...this.chartDefaults.plugins,
          tooltip: {
            callbacks: {
              label: (context) => `Failure Risk: ${context.parsed.x.toFixed(1)}%`
            }
          }
        }
      }
    });
  }

  // Update chart data
  updateChart(chartName, newData) {
    const chart = this.charts[chartName];
    if (!chart) return;

    switch(chartName) {
      case 'responseTime':
        chart.data.labels = newData.map(d => d.time);
        chart.data.datasets[0].data = newData.map(d => d.value);
        break;
      case 'cpu':
        chart.data.labels = newData.map(d => d.time);
        chart.data.datasets[0].data = newData.map(d => d.value);
        break;
      case 'network':
        chart.data.labels = newData.map(d => d.time);
        chart.data.datasets[0].data = newData.map(d => d.inbound);
        chart.data.datasets[1].data = newData.map(d => d.outbound);
        break;
      case 'anomaly':
        chart.data.labels = newData.map(d => d.time);
        chart.data.datasets[0].data = newData.map(d => d.score);
        break;
    }

    chart.update('none'); // Update without animation for real-time feel
  }

  // Update all charts with new data
  updateAllCharts(data) {
    this.updateChart('responseTime', data.application.responseTime);
    this.updateChart('cpu', data.system.cpuUsage);
    this.updateChart('network', data.system.networkThroughput);
    this.updateChart('anomaly', data.anomaly.anomalyTrends);

    // Update request rate chart
    if (this.charts.requestRate) {
      this.charts.requestRate.data.labels = data.application.requestRate.map(d => d.endpoint);
      this.charts.requestRate.data.datasets[0].data = data.application.requestRate.map(d => d.requests);
      this.charts.requestRate.update('none');
    }

    // Update failure probability chart
    if (this.charts.failureProbability) {
      this.charts.failureProbability.data.labels = data.prediction.failureProbability.map(d => d.component);
      this.charts.failureProbability.data.datasets[0].data = data.prediction.failureProbability.map(d => d.probability);
      this.charts.failureProbability.update('none');
    }
  }

  // Destroy all charts
  destroyAllCharts() {
    Object.values(this.charts).forEach(chart => {
      if (chart) chart.destroy();
    });
    this.charts = {};
  }
}

// Create global chart manager instance
window.chartManager = new ChartManager();
