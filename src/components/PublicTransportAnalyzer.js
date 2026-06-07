// ─── PublicTransportAnalyzer.js ───────────────────────────────────────
// Carbon Sense: Smarter Sustainable Transportation
// Public Transport Recommendation System for BMTC, Namma Metro, cycling, walking
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PublicTransportAnalyzer = () => {
  const [formData, setFormData] = useState({
    distance_km: '',
    current_transport: 'car_petrol',
    weekly_frequency: '5',
  });
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const transportOptions = [
    { value: 'car_petrol', label: 'Car (Petrol)', icon: '🚗', emissions: 0.21 },
    { value: 'car_diesel', label: 'Car (Diesel)', icon: '🚗', emissions: 0.17 },
    { value: 'car_electric', label: 'Car (Electric)', icon: '⚡', emissions: 0.05 },
    { value: 'two_wheeler_petrol', label: 'Two-Wheeler (Petrol)', icon: '🏍️', emissions: 0.11 },
    { value: 'two_wheeler_electric', label: 'Two-Wheeler (Electric)', icon: '⚡', emissions: 0.03 },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/public-transport/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          distance_km: parseFloat(formData.distance_km),
          weekly_frequency: parseInt(formData.weekly_frequency),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to analyze alternatives');
      }

      const data = await response.json();
      setAnalysis(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getAlternativeIcon = (mode) => {
    switch (mode) {
      case 'BMTC Bus': return 'bus';
      case 'Namma Metro': return 'metro';
      case 'Cycling': return 'cycling';
      case 'Walking': return 'walking';
      default: return 'car';
    }
  };

  // SVG Icon renderer
  function AlternativeIcon({ icon }) {
    const icons = {
      bus: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 2v2"/>
          <path d="M16 2v2"/>
          <rect x="3" y="4" width="18" height="16" rx="2"/>
          <path d="M3 10h18"/>
          <circle cx="8" cy="14" r="1.5"/>
          <circle cx="16" cy="14" r="1.5"/>
        </svg>
      ),
      metro: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="6" y="3" width="12" height="18" rx="2"/>
          <path d="M10 3v18"/>
          <path d="M14 3v18"/>
          <path d="M6 8h12"/>
          <path d="M6 14h12"/>
        </svg>
      ),
      cycling: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="5.5" cy="17.5" r="3.5"/>
          <circle cx="18.5" cy="17.5" r="3.5"/>
          <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
          <path d="M5.5 14h9l1-4h-9l-1 4z"/>
          <path d="M9 20h6"/>
        </svg>
      ),
      walking: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="5" r="2"/>
          <path d="M12 7v4"/>
          <path d="M12 11l-3 4"/>
          <path d="M12 11l3 4"/>
          <path d="M9 15l-2 5"/>
          <path d="M15 15l2 5"/>
        </svg>
      ),
      car: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
          <circle cx="7" cy="17" r="2"/>
          <circle cx="17" cy="17" r="2"/>
          <path d="M5 17h2"/>
          <path d="M15 17h2"/>
        </svg>
      ),
    };
    return icons[icon] || icons.car;
  }

  const getAlternativeColor = (mode) => {
    switch (mode) {
      case 'BMTC Bus': return '#3b82f6';
      case 'Namma Metro': return '#8b5cf6';
      case 'Cycling': return '#22c55e';
      case 'Walking': return '#84cc16';
      default: return '#6b7280';
    }
  };

  return (
    <div className="public-transport-analyzer">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="analyzer-container"
      >
        <div className="analyzer-header">
          <h2>Public Transport Recommendation System</h2>
          <p>Discover sustainable alternatives for your daily commute in Bengaluru</p>
        </div>

        <form onSubmit={handleAnalyze} className="analyzer-form">
          <div className="form-section">
            <label className="form-label">Current Transport Mode</label>
            <div className="transport-options">
              {transportOptions.map((option) => (
                <motion.button
                  key={option.value}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`transport-option ${formData.current_transport === option.value ? 'selected' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, current_transport: option.value }))}
                >
                  <span className="transport-icon">{option.icon}</span>
                  <span className="transport-label">{option.label}</span>
                  <span className="transport-emissions">{option.emissions} kg CO₂/km</span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Daily Distance (km)</label>
              <input
                type="number"
                name="distance_km"
                value={formData.distance_km}
                onChange={handleChange}
                placeholder="e.g., 15"
                min="1"
                step="0.1"
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Weekly Frequency</label>
              <select
                name="weekly_frequency"
                value={formData.weekly_frequency}
                onChange={handleChange}
                className="form-select"
              >
                {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                  <option key={day} value={day}>
                    {day} day{day > 1 ? 's' : ''} per week
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="error-message"
            >
              {error}
            </motion.div>
          )}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className="analyze-button"
          >
            {loading ? 'Analyzing Alternatives...' : '🔍 Analyze Sustainable Options'}
          </motion.button>
        </form>

        {analysis && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="analysis-results"
          >
            <div className="current-emissions">
              <h3>Current Emissions</h3>
              <div className="emission-card">
                <span className="emission-value">{analysis.current_monthly_emissions}</span>
                <span className="emission-unit">kg CO₂/month</span>
                <span className="emission-annual">{analysis.current_annual_emissions} kg CO₂/year</span>
              </div>
            </div>

            <div className="alternatives-section">
              <h3>Sustainable Alternatives</h3>
              <div className="alternatives-grid">
                {analysis.alternatives.map((alt, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`alternative-card ${alt === analysis.best_alternative ? 'best' : ''}`}
                    style={{ borderTopColor: getAlternativeColor(alt.mode) }}
                  >
                    {alt === analysis.best_alternative && (
                      <div className="best-badge">⭐ Best Choice</div>
                    )}
                    <div className="alternative-header">
                      <span className="alternative-icon">{getAlternativeIcon(alt.mode)}</span>
                      <span className="alternative-mode">{alt.mode}</span>
                    </div>
                    <div className="alternative-metrics">
                      <div className="metric">
                        <span className="metric-label">Monthly Emissions</span>
                        <span className="metric-value">{alt.monthly_emissions} kg CO₂</span>
                      </div>
                      <div className="metric">
                        <span className="metric-label">Annual Savings</span>
                        <span className="metric-value savings">{alt.annual_savings} kg CO₂</span>
                      </div>
                      <div className="metric">
                        <span className="metric-label">Time Factor</span>
                        <span className="metric-value">{alt.time_factor}x</span>
                      </div>
                      <div className="metric">
                        <span className="metric-label">Cost Factor</span>
                        <span className="metric-value">{alt.cost_factor === 0 ? 'Free' : `${alt.cost_factor * 100}%`}</span>
                      </div>
                    </div>
                    <div className="alternative-savings">
                      <span className="savings-percentage">
                        {alt.savings_pct}% reduction
                      </span>
                      <span className="savings-amount">
                        Saves {alt.savings_kg} kg CO₂/month
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="recommendations-section">
              <h3>Personalized Recommendations</h3>
              <div className="recommendations-list">
                {analysis.best_alternative?.mode === 'Namma Metro' && (
                  <div className="recommendation-item">
                    <span className="rec-icon"><AlternativeIcon icon="metro" /></span>
                    <div className="rec-content">
                      <span className="rec-title">Switch to Namma Metro</span>
                      <span className="rec-desc">Bengaluru's metro rail offers fast, reliable, and low-emission travel. Perfect for longer commutes with significant time savings.</span>
                    </div>
                  </div>
                )}
                {analysis.best_alternative?.mode === 'BMTC Bus' && (
                  <div className="recommendation-item">
                    <span className="rec-icon"><AlternativeIcon icon="bus" /></span>
                    <div className="rec-content">
                      <span className="rec-title">Use BMTC Bus Service</span>
                      <span className="rec-desc">Bengaluru's extensive bus network covers most areas. Consider combining bus + metro for optimal routes.</span>
                    </div>
                  </div>
                )}
                {analysis.best_alternative?.mode === 'Cycling' && (
                  <div className="recommendation-item">
                    <span className="rec-icon"><AlternativeIcon icon="cycling" /></span>
                    <div className="rec-content">
                      <span className="rec-title">Cycle for Short Distances</span>
                      <span className="rec-desc">Perfect for trips under 5 km. Zero emissions, great for health, and saves money on fuel.</span>
                    </div>
                  </div>
                )}
                {analysis.best_alternative?.mode === 'Walking' && (
                  <div className="recommendation-item">
                    <span className="rec-icon"><AlternativeIcon icon="walking" /></span>
                    <div className="rec-content">
                      <span className="rec-title">Walk for Very Short Distances</span>
                      <span className="rec-desc">Ideal for trips under 2 km. Zero emissions, excellent for health, and completely free.</span>
                    </div>
                  </div>
                )}
                <div className="recommendation-item">
                  <span className="rec-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 2v6h-6"/>
                      <path d="M3 12a9 9 0 0 1 15-6.7L21 8"/>
                      <path d="M21 22v-6h-6"/>
                      <path d="M3 12a9 9 0 0 0 15 6.7L21 16"/>
                    </svg>
                  </span>
                  <div className="rec-content">
                    <span className="rec-title">Combine Modes</span>
                    <span className="rec-desc">Consider metro + walking, or bus + cycling for the most efficient sustainable commute.</span>
                  </div>
                </div>
                <div className="recommendation-item">
                  <span className="rec-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  </span>
                  <div className="rec-content">
                    <span className="rec-title">Carpool When Possible</span>
                    <span className="rec-desc">Share rides with colleagues to reduce per-person emissions by up to 75%.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="impact-summary">
              <h3>Environmental Impact Summary</h3>
              <div className="impact-grid">
                <div className="impact-card">
                  <span className="impact-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                      <polyline points="17 6 23 6 23 12"/>
                    </svg>
                  </span>
                  <span className="impact-label">Monthly Reduction</span>
                  <span className="impact-value">
                    {analysis.best_alternative?.savings_kg || 0} kg CO₂
                  </span>
                </div>
                <div className="impact-card">
                  <span className="impact-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 3v18h18"/>
                      <path d="M18 17V9"/>
                      <path d="M13 17V5"/>
                      <path d="M8 17v-3"/>
                    </svg>
                  </span>
                  <span className="impact-label">Annual Reduction</span>
                  <span className="impact-value">
                    {analysis.best_alternative?.annual_savings || 0} kg CO₂
                  </span>
                </div>
                <div className="impact-card">
                  <span className="impact-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
                      <path d="M12 12 2.1 12a10 10 0 0 0 9.9 10"/>
                      <path d="M12 12 12 2.1a10 10 0 0 0 10 9.9"/>
                    </svg>
                  </span>
                  <span className="impact-label">Trees Equivalent</span>
                  <span className="impact-value">
                    {Math.round((analysis.best_alternative?.annual_savings || 0) / 21)} trees/year
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      <style jsx>{`
        .public-transport-analyzer {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .analyzer-container {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .analyzer-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .analyzer-header h2 {
          font-size: 2rem;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .analyzer-header p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
        }

        .analyzer-form {
          margin-bottom: 2rem;
        }

        .form-section {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-input,
        .form-select {
          padding: 0.8rem 1rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 10px;
          color: #fff;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-input:focus,
        .form-select:focus {
          outline: none;
          border-color: #4ade80;
          background: rgba(255, 255, 255, 0.15);
        }

        .form-input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .transport-options {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 0.8rem;
        }

        .transport-option {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 2px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .transport-option:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .transport-option.selected {
          border-color: #4ade80;
          background: rgba(74, 222, 128, 0.1);
        }

        .transport-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .transport-label {
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.3rem;
          font-size: 0.9rem;
        }

        .transport-emissions {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.8rem;
        }

        .error-message {
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
          padding: 1rem;
          border-radius: 10px;
          margin-bottom: 1rem;
        }

        .analyze-button {
          width: 100%;
          padding: 1rem;
          background: linear-gradient(135deg, #4ade80 0%, #22c55e 100%);
          border: none;
          border-radius: 12px;
          color: #fff;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .analyze-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(74, 222, 128, 0.3);
        }

        .analyze-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .analysis-results {
          margin-top: 2rem;
        }

        .current-emissions {
          margin-bottom: 2rem;
        }

        .current-emissions h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .emission-card {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 12px;
          padding: 1.5rem;
          text-align: center;
        }

        .emission-value {
          display: block;
          color: #fca5a5;
          font-size: 2.5rem;
          font-weight: 700;
        }

        .emission-unit {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
        }

        .emission-annual {
          display: block;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
          margin-top: 0.5rem;
        }

        .alternatives-section {
          margin-bottom: 2rem;
        }

        .alternatives-section h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .alternatives-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
        }

        .alternative-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-top-width: 4px;
          border-radius: 12px;
          padding: 1.5rem;
          position: relative;
          transition: all 0.3s ease;
        }

        .alternative-card:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .alternative-card.best {
          background: rgba(74, 222, 128, 0.1);
          border-color: #4ade80;
        }

        .best-badge {
          position: absolute;
          top: -10px;
          right: 10px;
          background: #4ade80;
          color: #000;
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .alternative-header {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          margin-bottom: 1rem;
        }

        .alternative-icon {
          font-size: 2rem;
        }

        .alternative-mode {
          color: #fff;
          font-weight: 600;
          font-size: 1.1rem;
        }

        .alternative-metrics {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.8rem;
          margin-bottom: 1rem;
        }

        .metric {
          text-align: center;
        }

        .metric-label {
          display: block;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.8rem;
          margin-bottom: 0.2rem;
        }

        .metric-value {
          color: #fff;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .metric-value.savings {
          color: #4ade80;
        }

        .alternative-savings {
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          text-align: center;
        }

        .savings-percentage {
          display: block;
          color: #4ade80;
          font-weight: 700;
          font-size: 1.2rem;
          margin-bottom: 0.3rem;
        }

        .savings-amount {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.9rem;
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
          padding: 1rem;
        }

        .rec-icon {
          font-size: 2rem;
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

        .impact-summary {
          margin-bottom: 2rem;
        }

        .impact-summary h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .impact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .impact-card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 1.5rem;
          text-align: center;
        }

        .impact-icon {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }

        .impact-label {
          display: block;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
          margin-bottom: 0.3rem;
        }

        .impact-value {
          color: #fff;
          font-weight: 700;
          font-size: 1.3rem;
        }
      `}</style>
    </div>
  );
};

export default PublicTransportAnalyzer;
