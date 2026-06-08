// ─── CarbonDashboard.js ───────────────────────────────────────────
// Carbon Sense: Smarter Sustainable Transportation
// Personal Carbon Dashboard with analytics, trends, and insights
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CarbonDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [loading, setLoading] = useState(false);

  // Mock data for demonstration
  const dashboardData = {
    totalCarbonSaved: 2450,
    monthlyAverage: 204,
    weeklyTrend: [180, 195, 210, 185, 220, 205, 190],
    transportBreakdown: [
      { type: 'Public Transport', emissions: 45, percentage: 22, color: '#22c55e' },
      { type: 'Walking/Cycling', emissions: 0, percentage: 0, color: '#3b82f6' },
      { type: 'Car (Petrol)', emissions: 120, percentage: 59, color: '#ef4444' },
      { type: 'Electric Vehicle', emissions: 38, percentage: 19, color: '#8b5cf6' },
    ],
    achievements: [
      { id: 1, title: 'Carbon Saver', description: 'Saved 1000 kg CO₂', unlocked: true },
      { id: 2, title: 'Eco Commuter', description: 'Used public transport 50 times', unlocked: true },
      { id: 3, title: 'Green Week', description: 'Zero emissions for a week', unlocked: false },
      { id: 4, title: 'Carbon Champion', description: 'Top 5% in sustainability', unlocked: false },
    ],
    monthlyComparison: {
      current: 204,
      previous: 245,
      change: -16.7,
      benchmark: 150,
    },
    recommendations: [
      { id: 1, title: 'Switch to Metro', description: 'Save 40 kg CO₂/month by using Namma Metro', impact: 'high' },
      { id: 2, title: 'Carpool Twice', description: 'Share rides twice a week to reduce emissions', impact: 'medium' },
      { id: 3, title: 'Electric Scooter', description: 'Consider an electric scooter for short trips', impact: 'medium' },
    ],
  };

  const periods = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'year', label: 'This Year' },
  ];

  return (
    <div className="carbon-dashboard">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="dashboard-container"
      >
        {/* Header */}
        <div className="dashboard-header">
          <h2>Personal Carbon Dashboard</h2>
          <p>Track your environmental impact and sustainability progress</p>
        </div>

        {/* Period Selector */}
        <div className="period-selector">
          {periods.map((period) => (
            <motion.button
              key={period.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`period-button ${selectedPeriod === period.value ? 'active' : ''}`}
              onClick={() => setSelectedPeriod(period.value)}
            >
              {period.label}
            </motion.button>
          ))}
        </div>

        {/* Key Metrics */}
        <div className="metrics-grid">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="metric-card primary"
          >
            <div className="metric-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
                <path d="M12 12 2.1 12a10 10 0 0 0 9.9 10"/>
                <path d="M12 12 12 2.1a10 10 0 0 0 10 9.9"/>
              </svg>
            </div>
            <div className="metric-content">
              <span className="metric-label">Total CO₂ Saved</span>
              <span className="metric-value">{dashboardData.totalCarbonSaved.toLocaleString()} kg</span>
              <span className="metric-trend positive">Lifetime Impact</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="metric-card"
          >
            <div className="metric-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3v18h18"/>
                <path d="M18 17V9"/>
                <path d="M13 17V5"/>
                <path d="M8 17v-3"/>
              </svg>
            </div>
            <div className="metric-content">
              <span className="metric-label">Monthly Average</span>
              <span className="metric-value">{dashboardData.monthlyAverage} kg</span>
              <span className="metric-trend">
                {dashboardData.monthlyComparison.change < 0 ? '↓ ' : '↑ '}
                {Math.abs(dashboardData.monthlyComparison.change)}% vs last month
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="metric-card"
          >
            <div className="metric-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="metric-content">
              <span className="metric-label">Benchmark Status</span>
              <span className="metric-value">{dashboardData.monthlyComparison.benchmark} kg</span>
              <span className="metric-trend">
                {dashboardData.monthlyAverage <= dashboardData.monthlyComparison.benchmark ? '✓ On Track' : '⚠ Above Target'}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Weekly Trend Chart */}
        <div className="chart-section">
          <h3>Weekly Emissions Trend</h3>
          <div className="trend-chart">
            {dashboardData.weeklyTrend.map((value, index) => (
              <motion.div
                key={index}
                initial={{ height: 0 }}
                animate={{ height: `${(value / 220) * 100}%` }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="trend-bar"
                style={{ backgroundColor: value <= 200 ? '#22c55e' : value <= 220 ? '#eab308' : '#ef4444' }}
              >
                <span className="trend-value">{value}</span>
                <span className="trend-label">Day {index + 1}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Transport Breakdown */}
        <div className="breakdown-section">
          <h3>Transport Emission Breakdown</h3>
          <div className="breakdown-grid">
            {dashboardData.transportBreakdown.map((item) => (
              <motion.div
                key={item.type}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + dashboardData.transportBreakdown.indexOf(item) * 0.1 }}
                className="breakdown-item"
              >
                <div className="breakdown-bar" style={{ width: `${item.percentage}%`, backgroundColor: item.color }}></div>
                <div className="breakdown-info">
                  <span className="breakdown-type">{item.type}</span>
                  <span className="breakdown-stats">
                    {item.emissions} kg ({item.percentage}%)
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="achievements-section">
          <h3>Achievements</h3>
          <div className="achievements-grid">
            {dashboardData.achievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + achievement.id * 0.1 }}
                className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}
              >
                <div className="achievement-icon">
                  {achievement.unlocked ? (
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="7"/>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                    </svg>
                  ) : (
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="7"/>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                    </svg>
                  )}
                </div>
                <div className="achievement-content">
                  <span className="achievement-title">{achievement.title}</span>
                  <span className="achievement-desc">{achievement.description}</span>
                </div>
                {achievement.unlocked && <div className="achievement-status">✓</div>}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="recommendations-section">
          <h3>Personalized Recommendations</h3>
          <div className="recommendations-list">
            {dashboardData.recommendations.map((rec) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + rec.id * 0.1 }}
                className="recommendation-item"
              >
                <div className="rec-impact">
                  <span className={`impact-badge ${rec.impact}`}>{rec.impact}</span>
                </div>
                <div className="rec-content">
                  <span className="rec-title">{rec.title}</span>
                  <span className="rec-desc">{rec.description}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <style>{`
        .carbon-dashboard {
          min-height: 100vh;
          padding: 2rem;
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        }

        .dashboard-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .dashboard-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .dashboard-header h2 {
          font-size: 2.5rem;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .dashboard-header p {
          color: #a0aec0;
          font-size: 1.1rem;
        }

        .period-selector {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
        }

        .period-button {
          padding: 0.75rem 1.5rem;
          border: 2px solid #4a5568;
          background: transparent;
          color: #a0aec0;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .period-button.active {
          background: #22c55e;
          border-color: #22c55e;
          color: #fff;
        }

        .period-button:hover {
          border-color: #22c55e;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .metric-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .metric-card.primary {
          background: linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(34, 197, 94, 0.1) 100%);
          border-color: rgba(34, 197, 94, 0.3);
        }

        .metric-icon {
          color: #22c55e;
        }

        .metric-content {
          flex: 1;
        }

        .metric-label {
          display: block;
          color: #a0aec0;
          font-size: 0.9rem;
          margin-bottom: 0.25rem;
        }

        .metric-value {
          display: block;
          color: #fff;
          font-size: 1.8rem;
          font-weight: bold;
          margin-bottom: 0.25rem;
        }

        .metric-trend {
          display: block;
          color: #22c55e;
          font-size: 0.85rem;
        }

        .metric-trend.positive {
          color: #22c55e;
        }

        .chart-section {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 2rem;
          margin-bottom: 3rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .chart-section h3 {
          color: #fff;
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .trend-chart {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          height: 200px;
          gap: 0.5rem;
        }

        .trend-bar {
          flex: 1;
          background: #22c55e;
          border-radius: 8px 8px 0 0;
          position: relative;
          min-height: 20px;
          transition: height 0.5s ease;
        }

        .trend-value {
          position: absolute;
          top: -25px;
          left: 50%;
          transform: translateX(-50%);
          color: #fff;
          font-size: 0.8rem;
          font-weight: bold;
        }

        .trend-label {
          position: absolute;
          bottom: -25px;
          left: 50%;
          transform: translateX(-50%);
          color: #a0aec0;
          font-size: 0.75rem;
        }

        .breakdown-section {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 2rem;
          margin-bottom: 3rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .breakdown-section h3 {
          color: #fff;
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .breakdown-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .breakdown-item {
          position: relative;
        }

        .breakdown-bar {
          height: 8px;
          border-radius: 4px;
          margin-bottom: 0.5rem;
        }

        .breakdown-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .breakdown-type {
          color: #fff;
          font-weight: 500;
        }

        .breakdown-stats {
          color: #a0aec0;
          font-size: 0.9rem;
        }

        .achievements-section {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 2rem;
          margin-bottom: 3rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .achievements-section h3 {
          color: #fff;
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .achievements-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .achievement-card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 1rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          position: relative;
        }

        .achievement-card.unlocked {
          border-color: rgba(34, 197, 94, 0.3);
        }

        .achievement-card.locked {
          opacity: 0.5;
        }

        .achievement-icon {
          color: #22c55e;
        }

        .achievement-card.locked .achievement-icon {
          color: #4a5568;
        }

        .achievement-content {
          flex: 1;
        }

        .achievement-title {
          display: block;
          color: #fff;
          font-weight: 500;
          margin-bottom: 0.25rem;
        }

        .achievement-desc {
          display: block;
          color: #a0aec0;
          font-size: 0.85rem;
        }

        .achievement-status {
          color: #22c55e;
          font-weight: bold;
          font-size: 1.2rem;
        }

        .recommendations-section {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .recommendations-section h3 {
          color: #fff;
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .recommendations-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .recommendation-item {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 1rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .impact-badge {
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
        }

        .impact-badge.high {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .impact-badge.medium {
          background: rgba(234, 179, 8, 0.2);
          color: #eab308;
        }

        .rec-content {
          flex: 1;
        }

        .rec-title {
          display: block;
          color: #fff;
          font-weight: 500;
          margin-bottom: 0.25rem;
        }

        .rec-desc {
          display: block;
          color: #a0aec0;
          font-size: 0.85rem;
        }
      `}</style>
    </div>
  );
};

export default CarbonDashboard;
