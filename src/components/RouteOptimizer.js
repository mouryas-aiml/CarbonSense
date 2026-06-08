// ─── RouteOptimizer.js ─────────────────────────────────────────────
// Carbon Sense: Smarter Sustainable Transportation
// Green Route Optimization Engine with mapping integration
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const RouteOptimizer = () => {
  const [formData, setFormData] = useState({
    source: '',
    destination: '',
    transport_type: 'car_petrol',
    distance: 15,
  });
  const [routes, setRoutes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedRoute, setSelectedRoute] = useState(null);

  const transportOptions = [
    { value: 'car_petrol', label: 'Car (Petrol)', color: '#ef4444' },
    { value: 'car_diesel', label: 'Car (Diesel)', color: '#f97316' },
    { value: 'car_electric', label: 'Car (Electric)', color: '#22c55e' },
    { value: 'two_wheeler_petrol', label: 'Two-Wheeler (Petrol)', color: '#eab308' },
    { value: 'two_wheeler_electric', label: 'Two-Wheeler (Electric)', color: '#84cc16' },
    { value: 'bus_diesel', label: 'BMTC Bus', color: '#3b82f6' },
    { value: 'metro', label: 'Namma Metro', color: '#8b5cf6' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleOptimize = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/route/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to optimize route');
      }

      const data = await response.json();
      setRoutes(data.routes);
      setSelectedRoute(data.recommended_route);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getRouteColor = (routeType) => {
    switch (routeType) {
      case 'fastest': return '#ef4444';
      case 'lowest_carbon': return '#22c55e';
      case 'balanced': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  const bengaluruCenter = [12.9716, 77.5946];

  return (
    <div className="route-optimizer">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="optimizer-container"
      >
        <div className="optimizer-header">
          <h2>Green Route Optimization Engine</h2>
          <p>Find the most environmentally friendly route for your journey</p>
        </div>

        <form onSubmit={handleOptimize} className="optimizer-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Source Location</label>
              <input
                type="text"
                name="source"
                value={formData.source}
                onChange={handleChange}
                placeholder="e.g., Indiranagar, Bengaluru"
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Destination</label>
              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="e.g., MG Road, Bengaluru"
                className="form-input"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Transport Mode</label>
              <select
                name="transport_type"
                value={formData.transport_type}
                onChange={handleChange}
                className="form-select"
              >
                {transportOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Estimated Distance (km)</label>
              <input
                type="number"
                name="distance"
                value={formData.distance}
                onChange={handleChange}
                placeholder="e.g., 15"
                min="1"
                step="0.1"
                className="form-input"
                required
              />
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
            className="optimize-button"
          >
            {loading ? 'Optimizing Routes...' : '🚀 Find Green Routes'}
          </motion.button>
        </form>

        {routes && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="routes-results"
          >
            <div className="map-section">
              <MapContainer
                key={routes.length}
                center={bengaluruCenter}
                zoom={12}
                style={{ height: '400px', width: '100%', borderRadius: '12px' }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                <Marker position={bengaluruCenter}>
                  <Popup>Bengaluru City Center</Popup>
                </Marker>
                {routes.map((route, index) => (
                  <Polyline
                    key={index}
                    positions={[
                      bengaluruCenter,
                      [bengaluruCenter[0] + 0.02 * (index + 1), bengaluruCenter[1] + 0.02 * (index + 1)]
                    ]}
                    color={getRouteColor(route.route_type)}
                    weight={selectedRoute === route ? 6 : 4}
                    opacity={selectedRoute === route ? 1 : 0.6}
                  />
                ))}
              </MapContainer>
            </div>

            <div className="routes-list">
              <h3>Route Options</h3>
              {routes.map((route, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`route-card ${selectedRoute === route ? 'selected' : ''}`}
                  onClick={() => setSelectedRoute(route)}
                  style={{ borderLeftColor: getRouteColor(route.route_type) }}
                >
                  <div className="route-header">
                    <span className="route-type">{route.name}</span>
                    {route.route_type === 'lowest_carbon' && (
                      <span className="eco-badge">Best for Environment</span>
                    )}
                  </div>
                  <div className="route-metrics">
                    <div className="metric">
                      <span className="metric-label">Distance</span>
                      <span className="metric-value">{route.distance_km} km</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Time</span>
                      <span className="metric-value">{route.time_minutes} min</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Emissions</span>
                      <span className="metric-value">{route.emissions_kg} kg CO₂</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Traffic</span>
                      <span className="metric-value">{route.traffic_level}</span>
                    </div>
                  </div>
                  {route.savings_kg > 0 && (
                    <div className="route-savings">
                      <span className="savings-highlight">
                        Saves {route.savings_kg} kg CO₂ ({route.savings_pct}%)
                      </span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="route-insights">
              <h3>Environmental Impact</h3>
              <div className="insight-grid">
                <div className="insight-card">
                  <span className="insight-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                      <polyline points="17 6 23 6 23 12"/>
                    </svg>
                  </span>
                  <span className="insight-label">Emission Reduction</span>
                  <span className="insight-value">
                    {selectedRoute?.savings_kg || 0} kg CO₂
                  </span>
                </div>
                <div className="insight-card">
                  <span className="insight-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </span>
                  <span className="insight-label">Time Trade-off</span>
                  <span className="insight-value">
                    {selectedRoute ? `${((selectedRoute.time_minutes - routes[0].time_minutes) / routes[0].time_minutes * 100).toFixed(0)}%` : '0%'}
                  </span>
                </div>
                <div className="insight-card">
                  <span className="insight-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
                      <path d="M12 12 2.1 12a10 10 0 0 0 9.9 10"/>
                      <path d="M12 12 12 2.1a10 10 0 0 0 10 9.9"/>
                    </svg>
                  </span>
                  <span className="insight-label">Annual Savings</span>
                  <span className="insight-value">
                    {selectedRoute ? `${(selectedRoute.savings_kg * 365).toFixed(0)} kg CO₂` : '0 kg CO₂'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      <style>{`
        .route-optimizer {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .optimizer-container {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .optimizer-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .optimizer-header h2 {
          font-size: 2rem;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .optimizer-header p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
        }

        .optimizer-form {
          margin-bottom: 2rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-label {
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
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

        .error-message {
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
          padding: 1rem;
          border-radius: 10px;
          margin-bottom: 1rem;
        }

        .optimize-button {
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

        .optimize-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(74, 222, 128, 0.3);
        }

        .optimize-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .routes-results {
          margin-top: 2rem;
        }

        .map-section {
          margin-bottom: 2rem;
        }

        .routes-list {
          margin-bottom: 2rem;
        }

        .routes-list h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .route-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-left-width: 4px;
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .route-card:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .route-card.selected {
          background: rgba(74, 222, 128, 0.1);
          border-color: #4ade80;
        }

        .route-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .route-type {
          color: #fff;
          font-weight: 600;
          font-size: 1.1rem;
        }

        .eco-badge {
          background: rgba(74, 222, 128, 0.2);
          color: #4ade80;
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .route-metrics {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .metric {
          text-align: center;
        }

        .metric-label {
          display: block;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
          margin-bottom: 0.3rem;
        }

        .metric-value {
          color: #fff;
          font-weight: 600;
          font-size: 1rem;
        }

        .route-savings {
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .savings-highlight {
          color: #4ade80;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .route-insights {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 1.5rem;
        }

        .route-insights h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .insight-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
        }

        .insight-card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          padding: 1rem;
          text-align: center;
        }

        .insight-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .insight-label {
          display: block;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
          margin-bottom: 0.3rem;
        }

        .insight-value {
          color: #fff;
          font-weight: 600;
          font-size: 1.1rem;
        }
      `}</style>
    </div>
  );
};

export default RouteOptimizer;
