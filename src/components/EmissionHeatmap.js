// ─── EmissionHeatmap.js ─────────────────────────────────────────────
// Carbon Sense: Smarter Sustainable Transportation
// Geographic Emission Heatmap System using Leaflet.js
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, CircleMarker, Popup, LayerGroup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const EmissionHeatmap = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedMode, setSelectedMode] = useState('all');

  // Simulated emission hotspots in Bengaluru
  const emissionHotspots = [
    { id: 1, lat: 12.9716, lng: 77.5946, intensity: 0.9, mode: 'freight', area: 'Peenya Industrial Area' },
    { id: 2, lat: 12.9352, lng: 77.6245, intensity: 0.85, mode: 'freight', area: 'Yeshwanthpur' },
    { id: 3, lat: 12.9141, lng: 77.6101, intensity: 0.8, mode: 'car', area: 'Majestic Bus Stand' },
    { id: 4, lat: 12.9784, lng: 77.5713, intensity: 0.75, mode: 'car', area: 'MG Road' },
    { id: 5, lat: 12.9352, lng: 77.6245, intensity: 0.7, mode: 'bus', area: 'Yeshwanthpur Bus Station' },
    { id: 6, lat: 12.9716, lng: 77.5946, intensity: 0.65, mode: 'metro', area: 'Kempegowda Station' },
    { id: 7, lat: 12.9352, lng: 77.6245, intensity: 0.6, mode: 'car', area: 'Malleshwaram' },
    { id: 8, lat: 12.9784, lng: 77.5713, intensity: 0.55, mode: 'two_wheeler', area: 'Indiranagar' },
    { id: 9, lat: 12.9141, lng: 77.6101, intensity: 0.5, mode: 'bus', area: 'Shivajinagar' },
    { id: 10, lat: 12.9716, lng: 77.5946, intensity: 0.45, mode: 'car', area: 'Vidhana Soudha' },
    { id: 11, lat: 12.9352, lng: 77.6245, intensity: 0.4, mode: 'two_wheeler', area: 'Rajajinagar' },
    { id: 12, lat: 12.9784, lng: 77.5713, intensity: 0.35, mode: 'metro', area: 'Trinity Station' },
  ];

  const filterOptions = [
    { id: 'all', label: 'All Areas' },
    { id: 'high', label: 'High Emission' },
    { id: 'medium', label: 'Medium Emission' },
    { id: 'low', label: 'Low Emission' },
  ];

  const modeOptions = [
    { id: 'all', label: 'All Modes' },
    { id: 'freight', label: 'Freight Vehicles' },
    { id: 'car', label: 'Passenger Cars' },
    { id: 'bus', label: 'Public Buses' },
    { id: 'metro', label: 'Metro Rail' },
    { id: 'two_wheeler', label: 'Two-Wheelers' },
  ];

  const getFilteredHotspots = () => {
    return emissionHotspots.filter(hotspot => {
      const filterMatch = selectedFilter === 'all' || 
        (selectedFilter === 'high' && hotspot.intensity >= 0.7) ||
        (selectedFilter === 'medium' && hotspot.intensity >= 0.4 && hotspot.intensity < 0.7) ||
        (selectedFilter === 'low' && hotspot.intensity < 0.4);
      
      const modeMatch = selectedMode === 'all' || hotspot.mode === selectedMode;
      
      return filterMatch && modeMatch;
    });
  };

  const getCircleColor = (intensity) => {
    if (intensity >= 0.8) return '#ef4444';
    if (intensity >= 0.6) return '#f97316';
    if (intensity >= 0.4) return '#eab308';
    return '#22c55e';
  };

  const getCircleRadius = (intensity) => {
    return 500 + (intensity * 1000);
  };

  const filteredHotspots = getFilteredHotspots();
  const bengaluruCenter = [12.9716, 77.5946];

  return (
    <div className="emission-heatmap">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="heatmap-container"
      >
        <div className="heatmap-header">
          <h2>Geographic Emission Heatmap</h2>
          <p>Visualize transportation emission hotspots across Bengaluru</p>
        </div>

        {/* Filters */}
        <div className="filters-section">
          <div className="filter-group">
            <label>Emission Level</label>
            <div className="filter-buttons">
              {filterOptions.map(option => (
                <motion.button
                  key={option.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`filter-button ${selectedFilter === option.id ? 'active' : ''}`}
                  onClick={() => setSelectedFilter(option.id)}
                >
                  {option.label}
                </motion.button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <label>Transport Mode</label>
            <div className="filter-buttons">
              {modeOptions.map(option => (
                <motion.button
                  key={option.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`filter-button ${selectedMode === option.id ? 'active' : ''}`}
                  onClick={() => setSelectedMode(option.id)}
                >
                  {option.label}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="map-section">
          <MapContainer
            center={bengaluruCenter}
            zoom={12}
            style={{ height: '500px', width: '100%', borderRadius: '12px' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            <LayerGroup>
              {filteredHotspots.map((hotspot) => (
                <CircleMarker
                  key={hotspot.id}
                  center={[hotspot.lat, hotspot.lng]}
                  radius={getCircleRadius(hotspot.intensity)}
                  pathOptions={{
                    color: getCircleColor(hotspot.intensity),
                    fillColor: getCircleColor(hotspot.intensity),
                    fillOpacity: 0.4,
                    weight: 2,
                  }}
                >
                  <Popup>
                    <div className="popup-content">
                      <h4>{hotspot.area}</h4>
                      <p><strong>Intensity:</strong> {(hotspot.intensity * 100).toFixed(0)}%</p>
                      <p><strong>Mode:</strong> {hotspot.mode.replace(/_/g, ' ')}</p>
                      <p><strong>Coordinates:</strong> {hotspot.lat.toFixed(4)}, {hotspot.lng.toFixed(4)}</p>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </LayerGroup>
          </MapContainer>
        </div>

        {/* Legend */}
        <div className="legend-section">
          <h3>Emission Intensity Legend</h3>
          <div className="legend-items">
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#ef4444' }}></div>
              <span>High (80-100%)</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#f97316' }}></div>
              <span>Medium-High (60-80%)</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#eab308' }}></div>
              <span>Medium (40-60%)</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#22c55e' }}></div>
              <span>Low (0-40%)</span>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="stats-section">
          <h3>Heatmap Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </span>
              <span className="stat-label">Total Hotspots</span>
              <span className="stat-value">{filteredHotspots.length}</span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <circle cx="12" cy="12" r="4"/>
                </svg>
              </span>
              <span className="stat-label">High Emission Areas</span>
              <span className="stat-value">
                {filteredHotspots.filter(h => h.intensity >= 0.7).length}
              </span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <circle cx="12" cy="12" r="4" fill="currentColor" opacity="0.5"/>
                </svg>
              </span>
              <span className="stat-label">Medium Emission Areas</span>
              <span className="stat-value">
                {filteredHotspots.filter(h => h.intensity >= 0.4 && h.intensity < 0.7).length}
              </span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <circle cx="12" cy="12" r="4" fill="currentColor" opacity="0.3"/>
                </svg>
              </span>
              <span className="stat-label">Low Emission Areas</span>
              <span className="stat-value">
                {filteredHotspots.filter(h => h.intensity < 0.4).length}
              </span>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="insights-section">
          <h3>🔍 Key Insights</h3>
          <div className="insights-grid">
            <div className="insight-card">
              <span className="insight-icon">🏭</span>
              <span className="insight-title">Industrial Corridors</span>
              <span className="insight-desc">
                Peenya and Yeshwanthpur show highest emissions due to heavy freight vehicle concentration.
              </span>
            </div>
            <div className="insight-card">
              <span className="insight-icon">🚌</span>
              <span className="insight-title">Transport Hubs</span>
              <span className="insight-desc">
                Majestic and Yeshwanthpur bus stations are significant emission hotspots from diesel buses.
              </span>
            </div>
            <div className="insight-card">
              <span className="insight-icon">🚇</span>
              <span className="insight-title">Metro Impact</span>
              <span className="insight-desc">
                Metro corridors show lower emissions, indicating positive impact of rail-based transport.
              </span>
            </div>
            <div className="insight-card">
              <span className="insight-icon">🚗</span>
              <span className="insight-title">Commercial Areas</span>
              <span className="insight-desc">
                MG Road and Indiranagar show moderate emissions from private vehicle congestion.
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        .emission-heatmap {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .heatmap-container {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .heatmap-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .heatmap-header h2 {
          font-size: 2rem;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .heatmap-header p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
        }

        .filters-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
        }

        .filter-group label {
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.8rem;
          font-size: 0.95rem;
        }

        .filter-buttons {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .filter-button {
          padding: 0.6rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          color: #fff;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .filter-button:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .filter-button.active {
          background: rgba(74, 222, 128, 0.2);
          border-color: #4ade80;
          color: #4ade80;
        }

        .map-section {
          margin-bottom: 2rem;
        }

        .legend-section {
          margin-bottom: 2rem;
        }

        .legend-section h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.2rem;
        }

        .legend-items {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .legend-color {
          width: 20px;
          height: 20px;
          border-radius: 50%;
        }

        .legend-item span {
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.9rem;
        }

        .stats-section {
          margin-bottom: 2rem;
        }

        .stats-section h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .stat-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
          text-align: center;
        }

        .stat-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          display: block;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
          margin-bottom: 0.3rem;
        }

        .stat-value {
          color: #fff;
          font-weight: 700;
          font-size: 1.5rem;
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

        .popup-content h4 {
          margin: 0 0 8px 0;
          color: #333;
          font-size: 14px;
        }

        .popup-content p {
          margin: 4px 0;
          color: #666;
          font-size: 12px;
        }
      `}</style>
    </div>
  );
};

export default EmissionHeatmap;
