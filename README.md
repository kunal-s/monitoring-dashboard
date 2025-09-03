# System Monitoring Dashboard

A comprehensive monitoring dashboard with real-time metrics, anomaly detection, and failure prediction.

## Features

- **Application Monitoring**: Response times, request rates, error tracking
- **System Performance**: CPU, memory, disk, network, container health
- **General Monitoring**: Service health, alerts, event timeline  
- **Anomaly Detection**: ML-based detection with scoring and alerts
- **Failure Prediction**: Predictive analytics with timeline forecasts
- **Time Filters**: 5m, 1h, 6h, 24h, and custom time ranges
- **Container Support**: Kubernetes pods, Docker containers, server health

## Quick Start

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm start
   ```

3. **Open Browser**:
   Navigate to `http://localhost:3000`

## Alternative Setup (No Node.js required)

If you prefer not to use Node.js, you can simply open `index.html` in your browser directly:

```bash
# Using Python's built-in server
python3 -m http.server 3000

# Or using PHP
php -S localhost:3000
```

## WSL Setup

For Windows Subsystem for Linux:

```bash
# Install Node.js (if not already installed)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone/download the project
# Navigate to project directory
cd monitoring-dashboard

# Install dependencies and start
npm install
npm start
```

## Project Structure

```
monitoring-dashboard/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styles and themes
├── js/
│   ├── app.js          # Main application logic
│   ├── data.js         # Mock data and data management
│   └── charts.js       # Chart configurations
├── package.json        # Dependencies and scripts
└── README.md          # This file
```

## Browser Compatibility

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js v4
- **Icons**: CSS-based icons and Unicode symbols
- **Responsive**: CSS Grid and Flexbox
