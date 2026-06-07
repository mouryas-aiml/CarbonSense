"""
Carbon Sense: Smarter Sustainable Transportation – Flask REST API
Provides ML-powered transportation emission prediction and route optimization.

Endpoints:
  GET  /api/health
  POST /api/predict/transport
  POST /api/predict/fleet
  POST /api/recommend/transport
  POST /api/route/optimize
  POST /api/public-transport/analyze
"""

import os
import sys
import json
import joblib
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS

# ─── Paths ────────────────────────────────────────────────────────
BASE_DIR     = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH   = os.path.join(BASE_DIR, 'model', 'carbon_model.pkl')
SCALER_PATH  = os.path.join(BASE_DIR, 'model', 'scaler.pkl')
ENCODER_PATH = os.path.join(BASE_DIR, 'model', 'encoders.pkl')

# ─── Constants ────────────────────────────────────────────────────
# Transportation Emission Factors (kg CO₂ per km) - Based on BCAP and IPCC
TRANSPORT_EMISSIONS = {
    'two_wheeler_petrol': 0.11,
    'two_wheeler_electric': 0.03,
    'car_petrol': 0.21,
    'car_diesel': 0.17,
    'car_cng': 0.13,
    'car_electric': 0.05,
    'bus_diesel': 0.04,
    'bus_electric': 0.02,
    'metro': 0.03,
    'freight_diesel': 0.35,
    'freight_electric': 0.12,
    'bicycle': 0.0,
    'walking': 0.0,
}

# Traffic condition multipliers
TRAFFIC_MULTIPLIERS = {
    'low': 1.0,
    'medium': 1.15,
    'high': 1.35,
}

# Occupancy efficiency factors (emissions divided by occupancy)
OCCUPANCY_FACTORS = {
    1: 1.0,
    2: 0.5,
    3: 0.33,
    4: 0.25,
}

# ─── App Init ─────────────────────────────────────────────────────
app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# ─── Load ML model artifacts ──────────────────────────────────────
_model    = None
_scaler   = None
_encoders = None

def load_model():
    global _model, _scaler, _encoders
    if not os.path.exists(MODEL_PATH):
        return False
    _model    = joblib.load(MODEL_PATH)
    _scaler   = joblib.load(SCALER_PATH)
    _encoders = joblib.load(ENCODER_PATH)
    return True

def predict_co2(transport_type, distance_km, weekly_frequency,
                occupancy, traffic_condition, fuel_type):
    """Run inference through the trained ML model for transportation."""
    if _model is None:
        # Fallback to calculation-based prediction
        return calculate_transport_emissions(transport_type, distance_km, 
                                               weekly_frequency, occupancy, 
                                               traffic_condition, fuel_type)
    
    # Encode categoricals
    t_enc = _encoders['transport_type'].transform([transport_type])[0]
    f_enc = _encoders['fuel_type'].transform([fuel_type])[0]
    tr_enc = _encoders['traffic_condition'].transform([traffic_condition])[0]

    features = np.array([[
        t_enc, distance_km, weekly_frequency, occupancy, tr_enc, f_enc
    ]], dtype=float)

    features_scaled = _scaler.transform(features)
    prediction = _model.predict(features_scaled)[0]
    return max(0.0, float(prediction))


def calculate_transport_emissions(transport_type, distance_km, weekly_frequency,
                                   occupancy, traffic_condition, fuel_type):
    """Calculate transportation emissions using emission factors."""
    base_emission = TRANSPORT_EMISSIONS.get(transport_type, 0.15)
    traffic_mult = TRAFFIC_MULTIPLIERS.get(traffic_condition, 1.0)
    occupancy_factor = OCCUPANCY_FACTORS.get(occupancy, 1.0)
    
    # Daily emissions
    daily_emission = base_emission * distance_km * traffic_mult * occupancy_factor
    
    # Monthly emissions (assuming 4.33 weeks per month)
    monthly_emission = daily_emission * weekly_frequency * 4.33
    
    return monthly_emission

def transport_breakdown(transport_type, distance_km, weekly_frequency,
                        occupancy, traffic_condition, fuel_type):
    """Return transportation emission breakdown."""
    monthly_emission = calculate_transport_emissions(
        transport_type, distance_km, weekly_frequency, 
        occupancy, traffic_condition, fuel_type
    )
    
    return {
        'transport_monthly': round(monthly_emission, 2),
        'transport_annual': round(monthly_emission * 12, 2),
        'daily_average': round(monthly_emission / 30, 2),
        'fuel_efficiency': round(distance_km / (monthly_emission / 30), 2) if monthly_emission > 0 else 0,
    }


# ─── Routes ───────────────────────────────────────────────────────

@app.route('/api/health', methods=['GET'])
def health():
    model_loaded = _model is not None
    return jsonify({
        'status': 'ok',
        'model_loaded': model_loaded,
        'version': '1.0.0'
    })


@app.route('/api/predict/transport', methods=['POST'])
def predict_transport():
    """Predict transportation carbon emissions."""
    data = request.get_json()
    try:
        transport_type = data['transport_type']
        distance_km = float(data['distance_km'])
        weekly_frequency = int(data['weekly_frequency'])
        occupancy = int(data.get('occupancy', 1))
        traffic_condition = data.get('traffic_condition', 'medium')
        fuel_type = data.get('fuel_type', 'petrol')

        total_co2 = predict_co2(
            transport_type, distance_km, weekly_frequency,
            occupancy, traffic_condition, fuel_type
        )
        
        breakdown_data = transport_breakdown(
            transport_type, distance_km, weekly_frequency,
            occupancy, traffic_condition, fuel_type
        )

        # Transportation carbon rating
        annual = total_co2 * 12
        if annual < 1000:
            rating = 'Excellent'
        elif annual < 2000:
            rating = 'Good'
        elif annual < 3500:
            rating = 'Average'
        else:
            rating = 'High Impact'

        return jsonify({
            'total_co2_monthly': round(total_co2, 2),
            'total_co2_annual': round(annual, 2),
            'rating': rating,
            'breakdown': breakdown_data,
            'benchmark_monthly': 150,  # Sustainable transport benchmark
        })

    except (KeyError, ValueError, Exception) as e:
        return jsonify({'error': str(e)}), 400


@app.route('/api/predict/fleet', methods=['POST'])
def predict_fleet():
    """Predict fleet-level transportation emissions."""
    data = request.get_json()
    try:
        vehicles = data['vehicles']  # List of vehicle objects
        
        fleet_total_monthly = 0
        fleet_breakdown = []
        
        for vehicle in vehicles:
            vehicle_co2 = calculate_transport_emissions(
                vehicle['transport_type'],
                vehicle['distance_km'],
                vehicle['weekly_frequency'],
                vehicle.get('occupancy', 1),
                vehicle.get('traffic_condition', 'medium'),
                vehicle.get('fuel_type', 'petrol')
            )
            fleet_total_monthly += vehicle_co2
            
            fleet_breakdown.append({
                'vehicle_id': vehicle.get('vehicle_id', 'unknown'),
                'transport_type': vehicle['transport_type'],
                'monthly_emissions': round(vehicle_co2, 2),
                'annual_emissions': round(vehicle_co2 * 12, 2),
            })
        
        # Sort by emissions for optimization insights
        fleet_breakdown.sort(key=lambda x: x['monthly_emissions'], reverse=True)
        
        return jsonify({
            'fleet_total_monthly': round(fleet_total_monthly, 2),
            'fleet_total_annual': round(fleet_total_monthly * 12, 2),
            'vehicle_count': len(vehicles),
            'breakdown': fleet_breakdown,
            'optimization_potential': round(fleet_total_monthly * 0.25, 2),  # 25% potential reduction
        })

    except (KeyError, ValueError, Exception) as e:
        return jsonify({'error': str(e)}), 400


@app.route('/api/recommend/transport', methods=['POST'])
def recommend_transport():
    """AI Transportation Recommendation Engine."""
    data = request.get_json()
    
    base = {
        'transport_type': data['transport_type'],
        'distance_km': float(data['distance_km']),
        'weekly_frequency': int(data['weekly_frequency']),
        'occupancy': int(data.get('occupancy', 1)),
        'traffic_condition': data.get('traffic_condition', 'medium'),
        'fuel_type': data.get('fuel_type', 'petrol'),
    }

    base_co2 = predict_co2(**base)

    # Generate transportation-focused scenarios
    scenarios = [
        {
            'id': 'switch_ev',
            'label': 'Switch to Electric Vehicle',
            'description': 'Replace your current vehicle with an electric car to reduce emissions by 76%',
            'params': {**base, 'transport_type': 'car_electric', 'fuel_type': 'electric'},
        },
        {
            'id': 'use_bmtc_bus',
            'label': 'Use BMTC Bus',
            'description': 'Switch to Bengaluru public bus service for significant emission reduction',
            'params': {**base, 'transport_type': 'bus_diesel', 'fuel_type': 'diesel'},
        },
        {
            'id': 'use_namma_metro',
            'label': 'Use Namma Metro',
            'description': 'Switch to Bengaluru metro rail for zero-emission commute',
            'params': {**base, 'transport_type': 'metro', 'fuel_type': 'electric'},
        },
        {
            'id': 'carpool',
            'label': 'Carpool with Colleagues',
            'description': 'Share rides to reduce per-person emissions by 50%',
            'params': {**base, 'occupancy': min(base['occupancy'] + 2, 4)},
        },
        {
            'id': 'cycle_short',
            'label': 'Cycle for Short Distances',
            'description': 'Use bicycle for trips under 5 km for zero emissions',
            'params': {**base, 'transport_type': 'bicycle', 'distance_km': max(0, base['distance_km'] - 2)},
        },
        {
            'id': 'walk_short',
            'label': 'Walk for Short Distances',
            'description': 'Walk for trips under 2 km for zero emissions and health benefits',
            'params': {**base, 'transport_type': 'walking', 'distance_km': max(0, base['distance_km'] - 1)},
        },
        {
            'id': 'reduce_frequency',
            'label': 'Reduce Travel Frequency',
            'description': 'Work from home 2 days a week to reduce commute emissions',
            'params': {**base, 'weekly_frequency': max(1, base['weekly_frequency'] - 2)},
        },
        {
            'id': 'off_peak_travel',
            'label': 'Travel During Off-Peak Hours',
            'description': 'Avoid rush hour traffic to reduce fuel consumption',
            'params': {**base, 'traffic_condition': 'low'},
        },
    ]

    results = []
    for sc in scenarios:
        try:
            sc_co2 = predict_co2(**sc['params'])
            savings = base_co2 - sc_co2
            pct = (savings / base_co2 * 100) if base_co2 > 0 else 0

            if savings > 0.1:
                results.append({
                    'id': sc['id'],
                    'label': sc['label'],
                    'description': sc['description'],
                    'current_co2': round(base_co2, 2),
                    'new_co2': round(sc_co2, 2),
                    'savings_kg': round(savings, 2),
                    'reduction_pct': round(pct, 1),
                    'annual_savings': round(savings * 12, 2),
                })
        except Exception:
            continue

    results.sort(key=lambda x: x['reduction_pct'], reverse=True)
    top_recommendations = results[:5]

    return jsonify({
        'base_co2': round(base_co2, 2),
        'recommendations': top_recommendations,
        'total_scenarios_evaluated': len(results),
    })

@app.route('/api/route/optimize', methods=['POST'])
def route_optimize():
    """Green Route Optimization Engine."""
    data = request.get_json()
    try:
        source = data['source']
        destination = data['destination']
        transport_type = data.get('transport_type', 'car_petrol')
        
        # Simulate route options (in production, integrate with Google Maps/OSRM API)
        routes = [
            {
                'route_type': 'fastest',
                'name': 'Fastest Route',
                'distance_km': round(data.get('distance', 15) * 1.0, 2),
                'time_minutes': round(data.get('distance', 15) * 3.5, 0),
                'emissions_kg': round(TRANSPORT_EMISSIONS.get(transport_type, 0.15) * data.get('distance', 15), 2),
                'traffic_level': 'high',
            },
            {
                'route_type': 'lowest_carbon',
                'name': 'Lowest Carbon Route',
                'distance_km': round(data.get('distance', 15) * 1.15, 2),
                'time_minutes': round(data.get('distance', 15) * 4.2, 0),
                'emissions_kg': round(TRANSPORT_EMISSIONS.get(transport_type, 0.15) * data.get('distance', 15) * 0.85, 2),
                'traffic_level': 'low',
            },
            {
                'route_type': 'balanced',
                'name': 'Balanced Route',
                'distance_km': round(data.get('distance', 15) * 1.08, 2),
                'time_minutes': round(data.get('distance', 15) * 3.8, 0),
                'emissions_kg': round(TRANSPORT_EMISSIONS.get(transport_type, 0.15) * data.get('distance', 15) * 0.92, 2),
                'traffic_level': 'medium',
            },
        ]
        
        # Calculate savings
        baseline = routes[0]['emissions_kg']
        for route in routes:
            route['savings_kg'] = round(baseline - route['emissions_kg'], 2)
            route['savings_pct'] = round((route['savings_kg'] / baseline * 100), 1) if baseline > 0 else 0
        
        return jsonify({
            'source': source,
            'destination': destination,
            'routes': routes,
            'recommended_route': routes[1],  # Lowest carbon
        })

    except (KeyError, ValueError, Exception) as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/public-transport/analyze', methods=['POST'])
def public_transport_analyze():
    """Analyze public transport alternatives for a given route."""
    data = request.get_json()
    try:
        distance_km = float(data['distance_km'])
        current_transport = data['current_transport']
        weekly_frequency = int(data.get('weekly_frequency', 5))
        
        # Calculate current emissions
        current_emission_factor = TRANSPORT_EMISSIONS.get(current_transport, 0.15)
        current_monthly = current_emission_factor * distance_km * weekly_frequency * 4.33
        
        # Public transport alternatives
        alternatives = [
            {
                'mode': 'BMTC Bus',
                'transport_type': 'bus_diesel',
                'emission_factor': 0.04,
                'monthly_emissions': round(0.04 * distance_km * weekly_frequency * 4.33, 2),
                'savings_kg': round(current_monthly - (0.04 * distance_km * weekly_frequency * 4.33), 2),
                'time_factor': 1.3,  # 30% slower
                'cost_factor': 0.4,  # 60% cheaper
            },
            {
                'mode': 'Namma Metro',
                'transport_type': 'metro',
                'emission_factor': 0.03,
                'monthly_emissions': round(0.03 * distance_km * weekly_frequency * 4.33, 2),
                'savings_kg': round(current_monthly - (0.03 * distance_km * weekly_frequency * 4.33), 2),
                'time_factor': 0.8,  # 20% faster
                'cost_factor': 0.5,  # 50% cheaper
            },
            {
                'mode': 'Cycling',
                'transport_type': 'bicycle',
                'emission_factor': 0.0,
                'monthly_emissions': 0.0,
                'savings_kg': round(current_monthly, 2),
                'time_factor': 2.0,  # 2x slower
                'cost_factor': 0.0,  # Free
            },
            {
                'mode': 'Walking',
                'transport_type': 'walking',
                'emission_factor': 0.0,
                'monthly_emissions': 0.0,
                'savings_kg': round(current_monthly, 2),
                'time_factor': 4.0,  # 4x slower
                'cost_factor': 0.0,  # Free
            },
        ]
        
        # Calculate savings percentages
        for alt in alternatives:
            alt['savings_pct'] = round((alt['savings_kg'] / current_monthly * 100), 1) if current_monthly > 0 else 0
            alt['annual_savings'] = round(alt['savings_kg'] * 12, 2)
        
        return jsonify({
            'current_transport': current_transport,
            'current_monthly_emissions': round(current_monthly, 2),
            'current_annual_emissions': round(current_monthly * 12, 2),
            'alternatives': alternatives,
            'best_alternative': max(alternatives, key=lambda x: x['savings_kg']),
        })

    except (KeyError, ValueError, Exception) as e:
        return jsonify({'error': str(e)}), 400


# ─── Start ────────────────────────────────────────────────────────
if __name__ == '__main__':
    print("🚗 Carbon Sense: Smarter Sustainable Transportation API starting...")
    if load_model():
        print("✅ ML model loaded successfully")
    else:
        print("⚠️  Model not found. Run: python backend/model/train_transport_model.py")
        print("   API will start with calculation-based predictions.")
    app.run(debug=True, port=5000, host='0.0.0.0')
