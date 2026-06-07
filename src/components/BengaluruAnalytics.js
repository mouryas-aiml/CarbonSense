// ─── BengaluruAnalytics.js ───────────────────────────────────────────
// Carbon Sense: Smarter Sustainable Transportation
// Bengaluru Transportation Analytics Dashboard
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const BengaluruAnalytics = () => {
  const [selectedScenario, setSelectedScenario] = useState('business_as_usual');

  // Bengaluru transportation emissions data (based on BCAP report)
  const emissionData = {
    business_as_usual: {
      diesel_freight: 1250,
      petrol_two_wheeler: 980,
      diesel_bus: 750,
      passenger_car: 620,
      metro: 180,
      electric_vehicle: 45,
    },
    sustainable_mobility: {
      diesel_freight: 900,
      petrol_two_wheeler: 650,
      diesel_bus: 500,
      passenger_car: 400,
      metro: 350,
      electric_vehicle: 200,
    },
    net_zero: {
      diesel_freight: 400,
      petrol_two_wheeler: 300,
      diesel_bus: 200,
      passenger_car: 150,
      metro: 500,
      electric_vehicle: 450,
    },
  };

  const scenarios = [
    { id: 'business_as_usual', label: 'Business-as-Usual', color: '#ef4444' },
    { id: 'sustainable_mobility', label: 'Sustainable Mobility', color: '#3b82f6' },
    { id: 'net_zero', label: 'Net-Zero Pathway', color: '#22c55e' },
  ];

  const currentData = emissionData[selectedScenario];
  const totalEmissions = Object.values(currentData).reduce((a, b) => a + b, 0);

  const barChartData = {
    labels: ['Diesel Freight', 'Petrol Two-Wheeler', 'Diesel Bus', 'Passenger Car', 'Metro', 'Electric Vehicle'],
    datasets: [
      {
        label: 'CO₂ Emissions (thousand tons/year)',
        data: Object.values(currentData),
        backgroundColor: [
          '#ef4444',
          '#f97316',
          '#eab308',
          '#3b82f6',
          '#8b5cf6',
          '#22c55e',
        ],
        borderRadius: 8,
      },
    ],
  };

  const doughnutChartData = {
    labels: Object.keys(currentData).map(key => key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())),
    datasets: [
      {
        data: Object.values(currentData),
        backgroundColor: [
          '#ef4444',
          '#f97316',
          '#eab308',
          '#3b82f6',
          '#8b5cf6',
          '#22c55e',
        ],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: 'rgba(255, 255, 255, 0.9)',
          padding: 20,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        padding: 12,
        cornerRadius: 8,
      },
    },
  };

  const reductionPotential = {
    business_as_usual: 0,
    sustainable_mobility: 32,
    net_zero: 68,
  };

  return (
    <div className="bengaluru-analytics">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="analytics-container"
      >
        <div className="analytics-header">
          <h2>Bengaluru Transportation Analytics Dashboard</h2>
          <p>City-level carbon emissions and sustainability insights based on BCAP methodology</p>
        </div>

        {/* Scenario Selector */}
        <div className="scenario-selector">
          <label className="scenario-label">Select Scenario:</label>
          <div className="scenario-buttons">
            {scenarios.map((scenario) => (
              <motion.button
                key={scenario.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`scenario-button ${selectedScenario === scenario.id ? 'active' : ''}`}
                onClick={() => setSelectedScenario(scenario.id)}
                style={{ 
                  borderColor: selectedScenario === scenario.id ? scenario.color : 'rgba(255, 255, 255, 0.2)',
                  backgroundColor: selectedScenario === scenario.id ? `${scenario.color}20` : 'rgba(255, 255, 255, 0.05)',
                }}
              >
                {scenario.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="metrics-grid">
          <div className="metric-card">
            <span className="metric-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3v18h18"/>
                <path d="M18 17V9"/>
                <path d="M13 17V5"/>
                <path d="M8 17v-3"/>
              </svg>
            </span>
            <span className="metric-label">Total Annual Emissions</span>
            <span className="metric-value">{totalEmissions.toLocaleString()}K tons CO₂</span>
          </div>
          <div className="metric-card">
            <span className="metric-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                <polyline points="17 6 23 6 23 12"/>
              </svg>
            </span>
            <span className="metric-label">Reduction vs BAU</span>
            <span className="metric-value" style={{ color: reductionPotential[selectedScenario] > 0 ? '#22c55e' : '#fff' }}>
              {reductionPotential[selectedScenario]}%
            </span>
          </div>
          <div className="metric-card">
            <span className="metric-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
                <circle cx="7" cy="17" r="2"/>
                <circle cx="17" cy="17" r="2"/>
                <path d="M5 17h2"/>
                <path d="M15 17h2"/>
              </svg>
            </span>
            <span className="metric-label">Highest Emitter</span>
            <span className="metric-value">
              {Object.entries(currentData).sort((a, b) => b[1] - a[1])[0][0].replace(/_/g, ' ')}
            </span>
          </div>
          <div className="metric-card">
            <span className="metric-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
                <path d="M12 12 2.1 12a10 10 0 0 0 9.9 10"/>
                <path d="M12 12 12 2.1a10 10 0 0 0 10 9.9"/>
              </svg>
            </span>
            <span className="metric-label">Sustainable Share</span>
            <span className="metric-value">
              {((currentData.metro + currentData.electric_vehicle) / totalEmissions * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Charts */}
        <div className="charts-grid">
          <div className="chart-card">
            <h3>Emissions by Transportation Mode</h3>
            <div className="chart-container">
              <Bar data={barChartData} options={chartOptions} />
            </div>
          </div>
          <div className="chart-card">
            <h3>Emission Distribution</h3>
            <div className="chart-container">
              <Doughnut data={doughnutChartData} options={doughnutOptions} />
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="insights-section">
          <h3>Key Insights</h3>
          <div className="insights-grid">
            <div className="insight-card">
              <span className="insight-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="3" width="15" height="13"/>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                  <circle cx="5.5" cy="18.5" r="2.5"/>
                  <circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
              </span>
              <span className="insight-title">Freight Dominance</span>
              <span className="insight-desc">
                Diesel freight vehicles contribute {((currentData.diesel_freight / totalEmissions) * 100).toFixed(1)}% of total emissions.
                Electrification of freight sector offers highest reduction potential.
              </span>
            </div>
            <div className="insight-card">
              <span className="insight-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="5.5" cy="17.5" r="3.5"/>
                  <circle cx="18.5" cy="17.5" r="3.5"/>
                  <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                  <path d="M5.5 14h9l1-4h-9l-1 4z"/>
                  <path d="M9 20h6"/>
                </svg>
              </span>
              <span className="insight-title">Two-Wheeler Impact</span>
              <span className="insight-desc">
                Petrol two-wheelers account for {((currentData.petrol_two_wheeler / totalEmissions) * 100).toFixed(1)}% of emissions.
                Transition to electric two-wheelers could significantly reduce urban emissions.
              </span>
            </div>
            <div className="insight-card">
              <span className="insight-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 2v2"/>
                  <path d="M16 2v2"/>
                  <rect x="3" y="4" width="18" height="16" rx="2"/>
                  <path d="M3 10h18"/>
                  <circle cx="8" cy="14" r="1.5"/>
                  <circle cx="16" cy="14" r="1.5"/>
                </svg>
              </span>
              <span className="insight-title">Public Transport</span>
              <span className="insight-desc">
                BMTC buses and Namma Metro combined represent {(((currentData.diesel_bus + currentData.metro) / totalEmissions) * 100).toFixed(1)}% of emissions.
                Expanding metro network and electrifying buses can improve sustainability.
              </span>
            </div>
            <div className="insight-card">
              <span className="insight-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
              </span>
              <span className="insight-title">EV Adoption</span>
              <span className="insight-desc">
                Electric vehicles currently contribute {((currentData.electric_vehicle / totalEmissions) * 100).toFixed(1)}% of emissions.
                Accelerated EV adoption is critical for net-zero pathway.
              </span>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="recommendations-section">
          <h3>Policy Recommendations</h3>
          <div className="recommendations-list">
            <div className="recommendation-item">
              <span className="rec-number">1</span>
              <div className="rec-content">
                <span className="rec-title">Accelerate Fleet Electrification</span>
                <span className="rec-desc">
                  Implement incentives for electric freight vehicles and establish charging infrastructure along major logistics corridors.
                </span>
              </div>
            </div>
            <div className="recommendation-item">
              <span className="rec-number">2</span>
              <div className="rec-content">
                <span className="rec-title">Expand Metro Network</span>
                <span className="rec-desc">
                  Complete Phase 3 and 4 of Namma Metro to reduce private vehicle dependency and improve last-mile connectivity.
                </span>
              </div>
            </div>
            <div className="recommendation-item">
              <span className="rec-number">3</span>
              <div className="rec-content">
                <span className="rec-title">Electric Bus Transition</span>
                <span className="rec-desc">
                  Replace diesel BMTC buses with electric buses on high-density routes to achieve immediate emission reductions.
                </span>
              </div>
            </div>
            <div className="recommendation-item">
              <span className="rec-number">4</span>
              <div className="rec-content">
                <span className="rec-title">Two-Wheeler EV Incentives</span>
                <span className="rec-desc">
                  Provide subsidies and tax benefits for electric two-wheelers to accelerate adoption among daily commuters.
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        .bengaluru-analytics {
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem;
        }

        .analytics-container {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .analytics-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .analytics-header h2 {
          font-size: 2rem;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .analytics-header p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
        }

        .scenario-selector {
          margin-bottom: 2rem;
          text-align: center;
        }

        .scenario-label {
          display: block;
          color: #fff;
          font-weight: 600;
          margin-bottom: 1rem;
          font-size: 0.95rem;
        }

        .scenario-buttons {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .scenario-button {
          padding: 0.8rem 1.5rem;
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.05);
          color: #fff;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .scenario-button.active {
          font-weight: 700;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .metric-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
          text-align: center;
        }

        .metric-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .metric-label {
          display: block;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
          margin-bottom: 0.3rem;
        }

        .metric-value {
          color: #fff;
          font-weight: 700;
          font-size: 1.3rem;
        }

        .charts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .chart-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
        }

        .chart-card h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.1rem;
        }

        .chart-container {
          height: 300px;
        }

        .insights-section {
          margin-bottom: 2rem;
        }

        .insights-section h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .insights-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
        }

        .insight-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
        }

        .insight-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .insight-title {
          display: block;
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.5rem;
          font-size: 1rem;
        }

        .insight-desc {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .recommendations-section {
          margin-bottom: 2rem;
        }

        .recommendations-section h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .recommendations-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .recommendation-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 1.5rem;
        }

        .rec-number {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #4ade80 0%, #22c55e 100%);
          border-radius: 50%;
          color: #000;
          font-weight: 700;
          font-size: 1.1rem;
          flex-shrink: 0;
        }

        .rec-content {
          flex: 1;
        }

        .rec-title {
          display: block;
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.3rem;
          font-size: 1rem;
        }

        .rec-desc {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
};

export default BengaluruAnalytics;
