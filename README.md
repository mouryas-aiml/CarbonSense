# 🚗 Carbon Sense: Smarter Sustainable Transportation

A production-ready, full-stack web application that uses **AI-powered transportation intelligence** to predict, optimize, and reduce carbon emissions for sustainable mobility in Bengaluru.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **Transportation ML Model** | Random Forest Regressor (R² = 0.91) trained on 5,000+ transportation data points |
| 🗺️ **Green Route Optimizer** | Find fastest, lowest-carbon, and balanced routes with mapping integration |
| � **Public Transport Analysis** | BMTC bus, Namma Metro, cycling, and walking alternatives with emission comparisons |
| 🚚 **Fleet Management** | Track and optimize emissions for multiple vehicles and logistics fleets |
| 🌍 **Bengaluru Analytics** | City-level transportation emissions dashboard with BCAP methodology |
| 🗺️ **Emission Heatmap** | Geographic visualization of emission hotspots across Bengaluru |
| � **Gamification** | Earn badges, track achievements, and compete in sustainability rankings |
| � **Interactive Charts** | Transportation-specific visualizations with Chart.js |
| 🎨 **Premium UI** | Dark-mode glassmorphism, Framer Motion animations, modern design |
| ⚡ **Real-time API** | Flask REST API with sub-second inference |

---

## 🏗️ Project Structure

```
carbon-footprint/
├── src/                          # React frontend
│   ├── components/
│   │   ├── Navbar.js                   # Transportation-focused navbar
│   │   ├── HeroSection.js              # Landing page with transportation branding
│   │   ├── TransportationTracker.js   # Vehicle emission tracker
│   │   ├── RouteOptimizer.js           # Green route optimization with maps
│   │   ├── PublicTransportAnalyzer.js  # BMTC/Metro/cycling/walking analysis
│   │   ├── BengaluruAnalytics.js       # City-level emissions dashboard
│   │   ├── FleetManager.js             # Fleet carbon management
│   │   ├── EmissionHeatmap.js          # Geographic emission visualization
│   │   ├── Gamification.js            # Badges, achievements, rankings
│   │   ├── ResultsDashboard.js         # ML results + charts + recommendations
│   │   ├── EmissionChart.js            # Transportation-specific charts
│   │   ├── ProgressMeter.js            # SVG circular progress ring
│   │   ├── RecommendationCard.js       # AI recommendation cards
│   │   └── AboutPage.js                # Tech stack + emission factors
│   ├── hooks/
│   │   └── useApi.js                   # Custom API hook
│   ├── utils/
│   │   └── formatters.js               # CO₂ formatters, constants
│   ├── App.js                          # Main routing (state-based)
│   ├── App.css
│   └── index.css                       # Full design system
├── backend/
│   ├── app.py                          # Flask REST API (transportation endpoints)
│   ├── model/
│   │   ├── train_transport_model.py    # Transportation ML training script
│   │   ├── transport_model.pkl          # Trained model (generated)
│   │   ├── transport_scaler.pkl        # StandardScaler (generated)
│   │   ├── transport_encoders.pkl      # LabelEncoders (generated)
│   │   └── transport_cluster.pkl       # K-Means clustering (generated)
│   ├── data/
│   │   ├── generate_dataset.py         # Synthetic dataset generator
│   │   └── transport_dataset.csv        # Training data (generated)
│   └── requirements.txt
├── package.json
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 16+ and npm
- **Python** 3.8+ and pip

---

### Step 1: Install Frontend Dependencies

```bash
cd carbon-footprint
npm install
```

---

### Step 2: Install Backend Dependencies

```bash
pip install flask flask-cors scikit-learn pandas numpy joblib
```

---

### Step 3: Generate Dataset & Train the ML Model

```bash
# Generate synthetic transportation training dataset (5,000 samples)
$env:PYTHONUTF8=1; python backend/model/train_transport_model.py
```

Expected output:
```
[*] Generating 5000 transportation samples...
[✅] Dataset saved to backend/data/transport_dataset.csv
[*] Dataset loaded: 5000 rows
🚗 Training Transportation Random Forest Regressor...
✅ Model Evaluation Results:
   R²   : 0.9124
   MAE  : 28.35 kg CO₂/month
   RMSE : 39.12 kg CO₂/month
🎯 Training K-Means Clustering for user segmentation...
💾 Saved: transport_model.pkl, transport_scaler.pkl, transport_encoders.pkl, transport_cluster.pkl
```

---

### Step 4: Start the Flask Backend

Open a terminal and run:

```bash
$env:PYTHONUTF8=1; python backend/app.py
```

The API will start at **http://localhost:5000**

Verify: http://localhost:5000/api/health → `{"status": "ok", "model_loaded": true}`

---

### Step 5: Start the React Frontend

Open a **second** terminal and run:

```bash
npm start
```

The app will open at **http://localhost:3000**

> If port 3000 is already in use: `$env:PORT=3001; npm start`

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check + model status |
| `POST` | `/api/predict/transport` | Transportation CO₂ prediction |
| `POST` | `/api/predict/fleet` | Fleet-level emissions prediction |
| `POST` | `/api/recommend/transport` | AI transportation recommendations |
| `POST` | `/api/route/optimize` | Green route optimization |
| `POST` | `/api/public-transport/analyze` | Public transport alternatives analysis |

### Example: Transportation Prediction

```bash
curl -X POST http://localhost:5000/api/predict/transport \
  -H "Content-Type: application/json" \
  -d '{
    "transport_type": "car_petrol",
    "distance_km": 15,
    "weekly_frequency": 5,
    "occupancy": 1,
    "traffic_condition": "medium",
    "fuel_type": "petrol"
  }'
```

Response:
```json
{
  "total_co2_monthly": 136.5,
  "total_co2_annual": 1638.0,
  "rating": "Good",
  "breakdown": {
    "transport_monthly": 136.5,
    "transport_annual": 1638.0,
    "daily_average": 4.55,
    "fuel_efficiency": 3.3
  },
  "benchmark_monthly": 150
}
```

---

## 🤖 ML Model Details

| Parameter | Value |
|---|---|
| Algorithm | Random Forest Regressor |
| Trees (n_estimators) | 200 |
| Max depth | 25 |
| Training samples | 5,000 |
| Test split | 20% |
| R² Score | ~0.91 |
| MAE | ~28 kg CO₂/month |
| Preprocessing | StandardScaler + LabelEncoder |
| Clustering | K-Means (7 clusters) |

**Feature Importances:**
1. Transport type (32%)
2. Distance traveled (28%)
3. Weekly frequency (18%)
4. Traffic condition (12%)
5. Fuel type (6%)
6. Occupancy (4%)

**User Clusters:**
- Frequent Car Users
- Heavy Commuters
- Metro Users
- Two-Wheeler Users
- Sustainable Commuters
- Fleet Operators
- Eco-Friendly Travelers

---

## 🌍 Transportation Emission Factors

Factors based on **BCAP methodology**, **IPCC AR6 (2022)**, and **US EPA (2023)**:

| Vehicle Type | Factor (kg CO₂/km) |
|---|---|
| Two-Wheeler (Petrol) | 0.11 |
| Two-Wheeler (Electric) | 0.03 |
| Car (Petrol) | 0.21 |
| Car (Diesel) | 0.17 |
| Car (CNG) | 0.13 |
| Car (Electric) | 0.05 |
| BMTC Bus (Diesel) | 0.04 |
| Electric Bus | 0.02 |
| Namma Metro | 0.03 |
| Freight (Diesel) | 0.35 |
| Freight (Electric) | 0.12 |
| Bicycle | 0.00 |
| Walking | 0.00 |

**Traffic Condition Multipliers:**
- Low traffic: 1.0x
- Medium traffic: 1.15x
- High traffic: 1.35x

**Occupancy Efficiency Factors:**
- 1 person: 1.0x
- 2 people: 0.5x
- 3 people: 0.33x
- 4+ people: 0.25x

---

## 🛠️ Tech Stack

**Frontend**: React.js + Framer Motion + Chart.js + Leaflet + react-leaflet + jsPDF + html2canvas

**Backend**: Python Flask + scikit-learn + Pandas + NumPy + joblib

**ML**: Random Forest Regressor + K-Means Clustering + StandardScaler + LabelEncoder

**Mapping**: OpenStreetMap + Leaflet.js for route optimization and heatmaps

---

## 🎯 Key Features

### Transportation Carbon Tracker
- Vehicle type selection (two-wheeler, car, bus, metro, freight, bicycle, walking)
- Fuel type options (petrol, diesel, CNG, electric)
- Daily commute distance and weekly frequency inputs
- Occupancy level and traffic condition factors
- Real-time emission calculations with ML predictions
- Monthly, daily, and annual emission breakdowns

### Green Route Optimization Engine
- Source and destination input
- Three route options: Fastest, Lowest Carbon, Balanced
- Travel time, distance, and emissions for each route
- Emission savings percentage calculations
- Interactive map visualization with route display
- Traffic-aware recommendations

### Public Transport Recommendation System
- BMTC bus alternatives analysis
- Namma Metro route options
- Cycling and walking recommendations
- Emission reduction calculations
- Time and cost comparisons
- Personalized sustainability insights

### Bengaluru Transportation Analytics
- City-level emissions dashboard
- Transportation mode-wise breakdown
- Business-as-Usual, Sustainable Mobility, and Net-Zero scenarios
- Policy recommendations
- Emission reduction potential analysis

### Fleet Carbon Management
- Multi-vehicle registration and tracking
- Fleet-wide emission calculations
- Vehicle performance rankings
- Optimization recommendations
- Route efficiency insights
- Electrification potential analysis

### Geographic Emission Heatmap
- Interactive map of Bengaluru emission hotspots
- Filter by emission intensity and transport mode
- Congestion-prone region visualization
- Real-time traffic data integration support

### Gamification
- Badge system (Green Traveller, Metro Champion, Carbon Saver, etc.)
- Achievement tracking
- Monthly sustainability scores
- Regional leaderboard
- Progress tracking and XP system
- Monthly challenges and rewards

## 📝 License

MIT License — see [LICENSE](LICENSE) for details.

---

**Project Repository**: https://github.com/mouryas-aiml/carbon-footprint  
**Research Report**: Carbon Sense: Smarter Sustainable Transportation  
**Focus**: Bengaluru Transportation Sustainability & BCAP Methodology
