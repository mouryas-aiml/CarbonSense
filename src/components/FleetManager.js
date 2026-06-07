// ─── FleetManager.js ───────────────────────────────────────────────
// Carbon Sense: Smarter Sustainable Transportation
// Fleet Carbon Management Module for logistics companies and institutions
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FleetManager = () => {
  const [vehicles, setVehicles] = useState([
    { id: 1, vehicle_id: 'VH-001', transport_type: 'car_petrol', distance_km: 25, weekly_frequency: 5, occupancy: 1, traffic_condition: 'high', fuel_type: 'petrol' },
    { id: 2, vehicle_id: 'VH-002', transport_type: 'car_diesel', distance_km: 30, weekly_frequency: 5, occupancy: 1, traffic_condition: 'medium', fuel_type: 'diesel' },
    { id: 3, vehicle_id: 'VH-003', transport_type: 'freight_diesel', distance_km: 50, weekly_frequency: 6, occupancy: 1, traffic_condition: 'high', fuel_type: 'diesel' },
  ]);
  const [fleetAnalysis, setFleetAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newVehicle, setNewVehicle] = useState({
    vehicle_id: '',
    transport_type: 'car_petrol',
    distance_km: '',
    weekly_frequency: '5',
    occupancy: '1',
    traffic_condition: 'medium',
    fuel_type: 'petrol',
  });

  const transportOptions = [
    { value: 'car_petrol', label: 'Car (Petrol)' },
    { value: 'car_diesel', label: 'Car (Diesel)' },
    { value: 'car_electric', label: 'Car (Electric)' },
    { value: 'freight_diesel', label: 'Freight (Diesel)' },
    { value: 'freight_electric', label: 'Freight (Electric)' },
    { value: 'bus_diesel', label: 'Bus (Diesel)' },
    { value: 'bus_electric', label: 'Bus (Electric)' },
  ];

  const handleAddVehicle = (e) => {
    e.preventDefault();
    const vehicle = {
      id: Date.now(),
      ...newVehicle,
      distance_km: parseFloat(newVehicle.distance_km),
      weekly_frequency: parseInt(newVehicle.weekly_frequency),
      occupancy: parseInt(newVehicle.occupancy),
    };
    setVehicles([...vehicles, vehicle]);
    setShowAddForm(false);
    setNewVehicle({
      vehicle_id: '',
      transport_type: 'car_petrol',
      distance_km: '',
      weekly_frequency: '5',
      occupancy: '1',
      traffic_condition: 'medium',
      fuel_type: 'petrol',
    });
  };

  const handleRemoveVehicle = (id) => {
    setVehicles(vehicles.filter(v => v.id !== id));
  };

  const handleAnalyzeFleet = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/predict/fleet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vehicles }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze fleet');
      }

      const data = await response.json();
      setFleetAnalysis(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getTransportIcon = (type) => {
    if (type.includes('car')) return 'car';
    if (type.includes('freight')) return 'truck';
    if (type.includes('bus')) return 'bus';
    return 'car';
  };

  // SVG Icon renderer
  function FleetIcon({ icon }) {
    const icons = {
      car: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
          <circle cx="7" cy="17" r="2"/>
          <circle cx="17" cy="17" r="2"/>
          <path d="M5 17h2"/>
          <path d="M15 17h2"/>
        </svg>
      ),
      truck: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="3" width="15" height="13"/>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
          <circle cx="5.5" cy="18.5" r="2.5"/>
          <circle cx="18.5" cy="18.5" r="2.5"/>
        </svg>
      ),
      bus: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 2v2"/>
          <path d="M16 2v2"/>
          <rect x="3" y="4" width="18" height="16" rx="2"/>
          <path d="M3 10h18"/>
          <circle cx="8" cy="14" r="1.5"/>
          <circle cx="16" cy="14" r="1.5"/>
        </svg>
      ),
    };
    return icons[icon] || icons.car;
  }

  const getEmissionColor = (emissions) => {
    if (emissions < 100) return '#22c55e';
    if (emissions < 200) return '#eab308';
    if (emissions < 400) return '#f97316';
    return '#ef4444';
  };

  return (
    <div className="fleet-manager">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fleet-container"
      >
        <div className="fleet-header">
          <h2>Fleet Carbon Management</h2>
          <p>Track and optimize emissions for multiple vehicles and fleets</p>
        </div>

        {/* Add Vehicle Button */}
        <div className="fleet-actions">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="add-button"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? '✕ Cancel' : '+ Add Vehicle'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="analyze-button"
            onClick={handleAnalyzeFleet}
            disabled={loading || vehicles.length === 0}
          >
            {loading ? 'Analyzing...' : 'Analyze Fleet'}
          </motion.button>
        </div>

        {/* Add Vehicle Form */}
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="add-vehicle-form"
          >
            <form onSubmit={handleAddVehicle}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Vehicle ID</label>
                  <input
                    type="text"
                    value={newVehicle.vehicle_id}
                    onChange={(e) => setNewVehicle({ ...newVehicle, vehicle_id: e.target.value })}
                    placeholder="e.g., VH-004"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Vehicle Type</label>
                  <select
                    value={newVehicle.transport_type}
                    onChange={(e) => setNewVehicle({ ...newVehicle, transport_type: e.target.value })}
                  >
                    {transportOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Daily Distance (km)</label>
                  <input
                    type="number"
                    value={newVehicle.distance_km}
                    onChange={(e) => setNewVehicle({ ...newVehicle, distance_km: e.target.value })}
                    placeholder="e.g., 25"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Weekly Frequency</label>
                  <select
                    value={newVehicle.weekly_frequency}
                    onChange={(e) => setNewVehicle({ ...newVehicle, weekly_frequency: e.target.value })}
                  >
                    {[1, 2, 3, 4, 5, 6, 7].map(day => (
                      <option key={day} value={day}>{day} day{day > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Traffic Condition</label>
                  <select
                    value={newVehicle.traffic_condition}
                    onChange={(e) => setNewVehicle({ ...newVehicle, traffic_condition: e.target.value })}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Fuel Type</label>
                  <select
                    value={newVehicle.fuel_type}
                    onChange={(e) => setNewVehicle({ ...newVehicle, fuel_type: e.target.value })}
                  >
                    <option value="petrol">Petrol</option>
                    <option value="diesel">Diesel</option>
                    <option value="electric">Electric</option>
                    <option value="cng">CNG</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="submit-button">Add Vehicle</button>
            </form>
          </motion.div>
        )}

        {/* Vehicle List */}
        <div className="vehicle-list">
          <h3>Registered Vehicles ({vehicles.length})</h3>
          {vehicles.map((vehicle) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="vehicle-card"
            >
              <div className="vehicle-info">
                <span className="vehicle-icon"><FleetIcon icon={getTransportIcon(vehicle.transport_type)} /></span>
                <div>
                  <span className="vehicle-id">{vehicle.vehicle_id}</span>
                  <span className="vehicle-type">{vehicle.transport_type.replace(/_/g, ' ')}</span>
                </div>
              </div>
              <div className="vehicle-details">
                <span>{vehicle.distance_km} km/day</span>
                <span>{vehicle.weekly_frequency} days/week</span>
                <span>{vehicle.traffic_condition} traffic</span>
              </div>
              <button
                className="remove-button"
                onClick={() => handleRemoveVehicle(vehicle.id)}
              >
                ✕
              </button>
            </motion.div>
          ))}
        </div>

        {/* Fleet Analysis Results */}
        {fleetAnalysis && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fleet-analysis"
          >
            <h3>Fleet Analysis Results</h3>
            
            <div className="analysis-metrics">
              <div className="metric-card">
                <span className="metric-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 3v18h18"/>
                    <path d="M18 17V9"/>
                    <path d="M13 17V5"/>
                    <path d="M8 17v-3"/>
                  </svg>
                </span>
                <span className="metric-label">Total Monthly Emissions</span>
                <span className="metric-value">{fleetAnalysis.fleet_total_monthly.toLocaleString()} kg CO₂</span>
              </div>
              <div className="metric-card">
                <span className="metric-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                </span>
                <span className="metric-label">Total Annual Emissions</span>
                <span className="metric-value">{fleetAnalysis.fleet_total_annual.toLocaleString()} kg CO₂</span>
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
                <span className="metric-label">Vehicle Count</span>
                <span className="metric-value">{fleetAnalysis.vehicle_count}</span>
              </div>
              <div className="metric-card">
                <span className="metric-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18h6"/>
                    <path d="M10 22h4"/>
                    <path d="M12 2a7 7 0 0 0-7 7c0 2 1 3.5 2 4.5V17h10v-3.5c1-1 2-2.5 2-4.5a7 7 0 0 0-7-7z"/>
                  </svg>
                </span>
                <span className="metric-label">Optimization Potential</span>
                <span className="metric-value savings">{fleetAnalysis.optimization_potential.toLocaleString()} kg CO₂</span>
              </div>
            </div>

            <div className="breakdown-section">
              <h4>Vehicle Emission Breakdown</h4>
              <div className="breakdown-list">
                {fleetAnalysis.breakdown.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="breakdown-item"
                    style={{ borderLeftColor: getEmissionColor(item.monthly_emissions) }}
                  >
                    <div className="breakdown-info">
                      <span className="breakdown-icon">{getTransportIcon(item.transport_type)}</span>
                      <div>
                        <span className="breakdown-id">{item.vehicle_id}</span>
                        <span className="breakdown-type">{item.transport_type.replace(/_/g, ' ')}</span>
                      </div>
                    </div>
                    <div className="breakdown-emissions">
                      <span className="emission-monthly">{item.monthly_emissions.toLocaleString()} kg/mo</span>
                      <span className="emission-annual">{item.annual_emissions.toLocaleString()} kg/yr</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="recommendations-section">
              <h4>Fleet Optimization Recommendations</h4>
              <div className="recommendations-grid">
                <div className="recommendation-card">
                  <span className="rec-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                    </svg>
                  </span>
                  <span className="rec-title">Electrify High-Emitters</span>
                  <span className="rec-desc">
                    Replace top 3 emitting vehicles with electric alternatives to save approximately {(fleetAnalysis.optimization_potential * 0.4).toFixed(0)} kg CO₂/month.
                  </span>
                </div>
                <div className="recommendation-card">
                  <span className="rec-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                      <path d="M2 12h20"/>
                    </svg>
                  </span>
                  <span className="rec-title">Optimize Routes</span>
                  <span className="rec-desc">
                    Implement route optimization for freight vehicles to reduce distance by 15-20% and save {(fleetAnalysis.optimization_potential * 0.3).toFixed(0)} kg CO₂/month.
                  </span>
                </div>
                <div className="recommendation-card">
                  <span className="rec-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  </span>
                  <span className="rec-title">Increase Occupancy</span>
                  <span className="rec-desc">
                    Encourage carpooling and shared rides to reduce per-person emissions by up to 50%.
                  </span>
                </div>
                <div className="recommendation-card">
                  <span className="rec-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </span>
                  <span className="rec-title">Off-Peak Scheduling</span>
                  <span className="rec-desc">
                    Schedule deliveries during off-peak hours to reduce traffic-related emissions by 10-15%.
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      <style jsx>{`
        .fleet-manager {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .fleet-container {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .fleet-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .fleet-header h2 {
          font-size: 2rem;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .fleet-header p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
        }

        .fleet-actions {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          justify-content: center;
        }

        .add-button,
        .analyze-button {
          padding: 0.8rem 1.5rem;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .add-button {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .add-button:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .analyze-button {
          background: linear-gradient(135deg, #4ade80 0%, #22c55e 100%);
          color: #fff;
        }

        .analyze-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(74, 222, 128, 0.3);
        }

        .analyze-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .add-vehicle-form {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group label {
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .form-group input,
        .form-group select {
          padding: 0.7rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          color: #fff;
          font-size: 0.95rem;
        }

        .form-group input:focus,
        .form-group select:focus {
          outline: none;
          border-color: #4ade80;
        }

        .submit-button {
          width: 100%;
          padding: 0.8rem;
          background: linear-gradient(135deg, #4ade80 0%, #22c55e 100%);
          border: none;
          border-radius: 8px;
          color: #fff;
          font-weight: 600;
          cursor: pointer;
        }

        .vehicle-list {
          margin-bottom: 2rem;
        }

        .vehicle-list h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .vehicle-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1rem 1.5rem;
          margin-bottom: 0.8rem;
        }

        .vehicle-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .vehicle-icon {
          font-size: 2rem;
        }

        .vehicle-id {
          display: block;
          color: #fff;
          font-weight: 600;
          font-size: 1rem;
        }

        .vehicle-type {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
        }

        .vehicle-details {
          display: flex;
          gap: 1.5rem;
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.9rem;
        }

        .remove-button {
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1rem;
        }

        .remove-button:hover {
          background: rgba(239, 68, 68, 0.3);
        }

        .fleet-analysis {
          margin-top: 2rem;
        }

        .fleet-analysis h3 {
          color: #fff;
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .analysis-metrics {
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
          font-size: 1.2rem;
        }

        .metric-value.savings {
          color: #4ade80;
        }

        .breakdown-section {
          margin-bottom: 2rem;
        }

        .breakdown-section h4 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.2rem;
        }

        .breakdown-list {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .breakdown-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-left-width: 4px;
          border-radius: 10px;
          padding: 1rem 1.5rem;
        }

        .breakdown-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .breakdown-icon {
          font-size: 1.5rem;
        }

        .breakdown-id {
          display: block;
          color: #fff;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .breakdown-type {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.8rem;
        }

        .breakdown-emissions {
          text-align: right;
        }

        .emission-monthly {
          display: block;
          color: #fff;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .emission-annual {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.8rem;
        }

        .recommendations-section h4 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.2rem;
        }

        .recommendations-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .recommendation-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
        }

        .rec-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .rec-title {
          display: block;
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.5rem;
          font-size: 1rem;
        }

        .rec-desc {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
};

export default FleetManager;
