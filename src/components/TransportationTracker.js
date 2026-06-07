// ─── TransportationTracker.js ─────────────────────────────────────────
// Carbon Sense: Smarter Sustainable Transportation
// Transportation Carbon Tracker component for individual vehicle emissions
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TransportationTracker = ({ onResult }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    transport_type: 'car_petrol',
    distance_km: '',
    weekly_frequency: '5',
    occupancy: '1',
    traffic_condition: 'medium',
    fuel_type: 'petrol',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const transportOptions = [
    { value: 'two_wheeler_petrol', label: 'Two-Wheeler (Petrol)', icon: 'motorcycle' },
    { value: 'two_wheeler_electric', label: 'Two-Wheeler (Electric)', icon: 'motorcycle-electric' },
    { value: 'car_petrol', label: 'Car (Petrol)', icon: 'car' },
    { value: 'car_diesel', label: 'Car (Diesel)', icon: 'car' },
    { value: 'car_cng', label: 'Car (CNG)', icon: 'car' },
    { value: 'car_electric', label: 'Car (Electric)', icon: 'car-electric' },
    { value: 'bus_diesel', label: 'BMTC Bus (Diesel)', icon: 'bus' },
    { value: 'bus_electric', label: 'Electric Bus', icon: 'bus-electric' },
    { value: 'metro', label: 'Namma Metro', icon: 'train' },
    { value: 'freight_diesel', label: 'Freight Vehicle (Diesel)', icon: 'truck' },
    { value: 'freight_electric', label: 'Freight Vehicle (Electric)', icon: 'truck-electric' },
    { value: 'bicycle', label: 'Bicycle', icon: 'bike' },
    { value: 'walking', label: 'Walking', icon: 'walk' },
  ];

  const trafficOptions = [
    { value: 'low', label: 'Low Traffic', description: 'Off-peak hours, smooth flow' },
    { value: 'medium', label: 'Medium Traffic', description: 'Moderate congestion' },
    { value: 'high', label: 'High Traffic', description: 'Peak hours, heavy congestion' },
  ];

  const fuelOptions = [
    { value: 'petrol', label: 'Petrol' },
    { value: 'diesel', label: 'Diesel' },
    { value: 'cng', label: 'CNG' },
    { value: 'electric', label: 'Electric' },
  ];

  // SVG Icon renderer
  function TransportIcon({ icon }) {
    const icons = {
      motorcycle: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="5.5" cy="17.5" r="3.5"/>
          <circle cx="18.5" cy="17.5" r="3.5"/>
          <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
          <path d="M5.5 14h9l1-4h-9l-1 4z"/>
          <path d="M9 20h6"/>
        </svg>
      ),
      'motorcycle-electric': (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="5.5" cy="17.5" r="3.5"/>
          <circle cx="18.5" cy="17.5" r="3.5"/>
          <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
          <path d="M5.5 14h9l1-4h-9l-1 4z"/>
          <path d="M9 20h6"/>
          <path d="M17 2l-2 4h4l-2-4z"/>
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
      'car-electric': (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
          <circle cx="7" cy="17" r="2"/>
          <circle cx="17" cy="17" r="2"/>
          <path d="M5 17h2"/>
          <path d="M15 17h2"/>
          <path d="M17 2l-2 4h4l-2-4z"/>
        </svg>
      ),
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
      'bus-electric': (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 2v2"/>
          <path d="M16 2v2"/>
          <rect x="3" y="4" width="18" height="16" rx="2"/>
          <path d="M3 10h18"/>
          <circle cx="8" cy="14" r="1.5"/>
          <circle cx="16" cy="14" r="1.5"/>
          <path d="M17 2l-2 4h4l-2-4z"/>
        </svg>
      ),
      train: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="6" y="3" width="12" height="18" rx="2"/>
          <path d="M10 3v18"/>
          <path d="M14 3v18"/>
          <path d="M6 8h12"/>
          <path d="M6 14h12"/>
        </svg>
      ),
      truck: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="3" width="15" height="13"/>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
          <circle cx="5.5" cy="18.5" r="2.5"/>
          <circle cx="18.5" cy="18.5" r="2.5"/>
        </svg>
      ),
      'truck-electric': (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="3" width="15" height="13"/>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
          <circle cx="5.5" cy="18.5" r="2.5"/>
          <circle cx="18.5" cy="18.5" r="2.5"/>
          <path d="M17 2l-2 4h4l-2-4z"/>
        </svg>
      ),
      bike: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="5.5" cy="17.5" r="3.5"/>
          <circle cx="18.5" cy="17.5" r="3.5"/>
          <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
          <path d="M5.5 14h9l1-4h-9l-1 4z"/>
          <path d="M9 20h6"/>
        </svg>
      ),
      walk: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="5" r="2"/>
          <path d="M12 7v4"/>
          <path d="M12 11l-3 4"/>
          <path d="M12 11l3 4"/>
          <path d="M9 15l-2 5"/>
          <path d="M15 15l2 5"/>
        </svg>
      ),
    };
    return icons[icon] || icons.car;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleTransportSelect = (value) => {
    setFormData(prev => ({ ...prev, transport_type: value }));
    // Auto-select fuel type based on transport
    if (value.includes('electric') || value === 'metro') {
      setFormData(prev => ({ ...prev, fuel_type: 'electric' }));
    } else if (value.includes('diesel')) {
      setFormData(prev => ({ ...prev, fuel_type: 'diesel' }));
    } else if (value.includes('cng')) {
      setFormData(prev => ({ ...prev, fuel_type: 'cng' }));
    } else if (value === 'bicycle' || value === 'walking') {
      setFormData(prev => ({ ...prev, fuel_type: 'none' }));
    } else {
      setFormData(prev => ({ ...prev, fuel_type: 'petrol' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/predict/transport', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          distance_km: parseFloat(formData.distance_km),
          weekly_frequency: parseInt(formData.weekly_frequency),
          occupancy: parseInt(formData.occupancy),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to calculate emissions');
      }

      const data = await response.json();
      onResult({ ...data, formData });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = formData.distance_km && formData.distance_km > 0;

  return (
    <div className="transportation-tracker">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="tracker-container"
      >
        <div className="tracker-header">
          <h2>🚗 Transportation Carbon Tracker</h2>
          <p>Calculate your transportation carbon emissions based on your travel patterns</p>
        </div>

        <form onSubmit={handleSubmit} className="tracker-form">
          {/* Transport Type Selection */}
          <div className="form-section">
            <label className="form-label">Select Your Vehicle Type</label>
            <div className="transport-grid">
              {transportOptions.map((option) => (
                <motion.button
                  key={option.value}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`transport-card ${formData.transport_type === option.value ? 'selected' : ''}`}
                  onClick={() => handleTransportSelect(option.value)}
                >
                  <span className="transport-icon"><TransportIcon icon={option.icon} /></span>
                  <span className="transport-label">{option.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Distance Input */}
          <div className="form-section">
            <label className="form-label">Daily Commute Distance (km)</label>
            <input
              type="number"
              name="distance_km"
              value={formData.distance_km}
              onChange={handleChange}
              placeholder="e.g., 15"
              min="0"
              step="0.1"
              className="form-input"
              required
            />
            <p className="form-hint">Average distance traveled per day</p>
          </div>

          {/* Weekly Frequency */}
          <div className="form-section">
            <label className="form-label">Weekly Travel Frequency</label>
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

          {/* Occupancy */}
          <div className="form-section">
            <label className="form-label">Vehicle Occupancy</label>
            <select
              name="occupancy"
              value={formData.occupancy}
              onChange={handleChange}
              className="form-select"
            >
              <option value="1">1 person (solo)</option>
              <option value="2">2 people (carpool)</option>
              <option value="3">3 people</option>
              <option value="4">4+ people</option>
            </select>
            <p className="form-hint">Higher occupancy reduces per-person emissions</p>
          </div>

          {/* Traffic Condition */}
          <div className="form-section">
            <label className="form-label">Typical Traffic Condition</label>
            <div className="traffic-options">
              {trafficOptions.map((option) => (
                <motion.button
                  key={option.value}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`traffic-card ${formData.traffic_condition === option.value ? 'selected' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, traffic_condition: option.value }))}
                >
                  <span className="traffic-label">{option.label}</span>
                  <span className="traffic-desc">{option.description}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Fuel Type */}
          {formData.transport_type.includes('car') && !formData.transport_type.includes('electric') && (
            <div className="form-section">
              <label className="form-label">Fuel Type</label>
              <select
                name="fuel_type"
                value={formData.fuel_type}
                onChange={handleChange}
                className="form-select"
              >
                {fuelOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="error-message"
            >
              {error}
            </motion.div>
          )}

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!isFormValid || loading}
            className="submit-button"
          >
            {loading ? 'Calculating...' : 'Calculate Transportation Emissions'}
          </motion.button>
        </form>
      </motion.div>

      <style>{`
        .transportation-tracker {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
        }

        .tracker-container {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .tracker-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .tracker-header h2 {
          font-size: 2rem;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .tracker-header p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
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

        .form-input,
        .form-select {
          width: 100%;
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

        .form-hint {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.85rem;
          margin-top: 0.3rem;
        }

        .transport-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 0.8rem;
        }

        .transport-card {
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

        .transport-card:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .transport-card.selected {
          border-color: #4ade80;
          background: rgba(74, 222, 128, 0.1);
        }

        .transport-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .transport-label {
          color: #fff;
          font-size: 0.85rem;
          text-align: center;
          font-weight: 500;
        }

        .traffic-options {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 0.8rem;
        }

        .traffic-card {
          padding: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 2px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: left;
        }

        .traffic-card:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .traffic-card.selected {
          border-color: #4ade80;
          background: rgba(74, 222, 128, 0.1);
        }

        .traffic-label {
          display: block;
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.3rem;
        }

        .traffic-desc {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
        }

        .error-message {
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
          padding: 1rem;
          border-radius: 10px;
          margin-bottom: 1rem;
        }

        .submit-button {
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

        .submit-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(74, 222, 128, 0.3);
        }

        .submit-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};

export default TransportationTracker;
