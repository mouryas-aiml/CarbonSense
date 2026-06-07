"""
Carbon Sense: Smarter Sustainable Transportation – ML Model Training Script
Trains a Random Forest Regressor to predict transportation carbon emissions.
Run: python backend/model/train_transport_model.py
"""

import os
import sys
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.cluster import KMeans
import joblib

# ─── Paths ────────────────────────────────────────────────────────
BASE_DIR    = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH   = os.path.join(BASE_DIR, 'data', 'transport_dataset.csv')
MODEL_PATH  = os.path.join(BASE_DIR, 'model', 'transport_model.pkl')
SCALER_PATH = os.path.join(BASE_DIR, 'model', 'transport_scaler.pkl')
ENCODER_PATH = os.path.join(BASE_DIR, 'model', 'transport_encoders.pkl')
CLUSTER_PATH = os.path.join(BASE_DIR, 'model', 'transport_cluster.pkl')

# ─── Transportation Emission Factors (kg CO₂ per km) ─────────────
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

TRAFFIC_MULTIPLIERS = {
    'low': 1.0,
    'medium': 1.15,
    'high': 1.35,
}

OCCUPANCY_FACTORS = {
    1: 1.0,
    2: 0.5,
    3: 0.33,
    4: 0.25,
}

# ─── Feature columns used for training ───────────────────────────
FEATURE_COLS = [
    'transport_type_enc',
    'distance_km',
    'weekly_frequency',
    'occupancy',
    'traffic_condition_enc',
    'fuel_type_enc',
]
TARGET_COL = 'monthly_co2_kg'


def generate_transportation_dataset(n_samples=5000):
    """Generate synthetic transportation dataset for training."""
    print(f"[*] Generating {n_samples} transportation samples...")
    
    np.random.seed(42)
    
    # Transportation types with realistic probabilities
    transport_types = list(TRANSPORT_EMISSIONS.keys())
    transport_probs = [0.15, 0.05, 0.25, 0.10, 0.05, 0.10, 0.08, 0.02, 0.10, 0.03, 0.02, 0.03, 0.02]
    
    # Generate samples
    data = []
    for _ in range(n_samples):
        transport_type = np.random.choice(transport_types, p=transport_probs)
        distance_km = np.random.exponential(scale=15)  # Average 15 km trips
        distance_km = np.clip(distance_km, 1, 100)  # Clip to reasonable range
        
        weekly_frequency = np.random.randint(1, 7)  # 1-7 trips per week
        occupancy = np.random.choice([1, 2, 3, 4], p=[0.6, 0.25, 0.10, 0.05])
        traffic_condition = np.random.choice(['low', 'medium', 'high'], p=[0.3, 0.5, 0.2])
        
        # Determine fuel type based on transport
        if 'electric' in transport_type or transport_type == 'metro':
            fuel_type = 'electric'
        elif 'diesel' in transport_type:
            fuel_type = 'diesel'
        elif 'cng' in transport_type:
            fuel_type = 'cng'
        elif transport_type in ['bicycle', 'walking']:
            fuel_type = 'none'
        else:
            fuel_type = 'petrol'
        
        # Calculate ground truth emissions
        base_emission = TRANSPORT_EMISSIONS[transport_type]
        traffic_mult = TRAFFIC_MULTIPLIERS[traffic_condition]
        occupancy_factor = OCCUPANCY_FACTORS[occupancy]
        
        daily_emission = base_emission * distance_km * traffic_mult * occupancy_factor
        monthly_emission = daily_emission * weekly_frequency * 4.33  # 4.33 weeks/month
        
        # Add realistic noise (±8%)
        noise = np.random.normal(0, 0.08 * monthly_emission)
        monthly_emission = max(0, monthly_emission + noise)
        
        data.append({
            'transport_type': transport_type,
            'distance_km': round(distance_km, 2),
            'weekly_frequency': weekly_frequency,
            'occupancy': occupancy,
            'traffic_condition': traffic_condition,
            'fuel_type': fuel_type,
            'monthly_co2_kg': round(monthly_emission, 2),
        })
    
    df = pd.DataFrame(data)
    
    # Save dataset
    os.makedirs(os.path.dirname(DATA_PATH), exist_ok=True)
    df.to_csv(DATA_PATH, index=False)
    print(f"[✅] Dataset saved to {DATA_PATH}")
    print(f"    Total samples: {len(df)}")
    print(f"    CO₂ range: {df['monthly_co2_kg'].min():.2f} - {df['monthly_co2_kg'].max():.2f} kg/month")
    
    return df


def load_and_preprocess(path: str):
    """Load dataset, encode categoricals, and return features + target."""
    df = pd.read_csv(path)
    print(f"[*] Dataset loaded: {len(df)} rows")

    # Encode categorical columns
    le_transport = LabelEncoder()
    le_fuel = LabelEncoder()
    le_traffic = LabelEncoder()

    df['transport_type_enc'] = le_transport.fit_transform(df['transport_type'])
    df['fuel_type_enc'] = le_fuel.fit_transform(df['fuel_type'])
    df['traffic_condition_enc'] = le_traffic.fit_transform(df['traffic_condition'])

    X = df[FEATURE_COLS].values
    y = df[TARGET_COL].values

    encoders = {
        'transport_type': le_transport,
        'fuel_type': le_fuel,
        'traffic_condition': le_traffic,
    }
    return X, y, encoders


def train_clustering(X_scaled, encoders):
    """Train K-Means clustering for user segmentation."""
    print("\n🎯 Training K-Means Clustering for user segmentation...")
    
    # Determine optimal clusters (using elbow method heuristic)
    n_clusters = 7
    kmeans = KMeans(n_clusters=n_clusters, random_state=42, n_init=10)
    clusters = kmeans.fit_predict(X_scaled)
    
    # Cluster labels based on typical transportation patterns
    cluster_labels = {
        0: 'Frequent Car Users',
        1: 'Heavy Commuters',
        2: 'Metro Users',
        3: 'Two-Wheeler Users',
        4: 'Sustainable Commuters',
        5: 'Fleet Operators',
        6: 'Eco-Friendly Travelers',
    }
    
    print(f"   Clusters: {n_clusters}")
    print(f"   Cluster distribution:")
    unique, counts = np.unique(clusters, return_counts=True)
    for u, c in zip(unique, counts):
        print(f"     {cluster_labels.get(u, f'Cluster {u}')}: {c} samples ({c/len(clusters)*100:.1f}%)")
    
    return kmeans, cluster_labels


def train():
    # ── 1. Generate or load data ─────────────────────────────────────
    if not os.path.exists(DATA_PATH):
        print("[*] Dataset not found. Generating new transportation dataset...")
        generate_transportation_dataset(n_samples=5000)
    
    X, y, encoders = load_and_preprocess(DATA_PATH)

    # ── 2. Train/test split ──────────────────────────────────────────
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    # ── 3. Scale features ────────────────────────────────────────────
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    # ── 4. Train Random Forest ───────────────────────────────────────
    print("\n🚗 Training Transportation Random Forest Regressor...")
    model = RandomForestRegressor(
        n_estimators=200,
        max_depth=25,
        min_samples_split=4,
        min_samples_leaf=2,
        random_state=42,
        n_jobs=-1
    )
    model.fit(X_train_scaled, y_train)

    # ── 5. Evaluate ──────────────────────────────────────────────────
    y_pred = model.predict(X_test_scaled)
    r2 = r2_score(y_test, y_pred)
    mae = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))

    print(f"\n✅ Model Evaluation Results:")
    print(f"   R²   : {r2:.4f}")
    print(f"   MAE  : {mae:.2f} kg CO₂/month")
    print(f"   RMSE : {rmse:.2f} kg CO₂/month")

    # Feature importances
    importance = sorted(
        zip(FEATURE_COLS, model.feature_importances_),
        key=lambda x: x[1], reverse=True
    )
    print("\n📌 Feature Importances:")
    for feat, imp in importance:
        bar = '█' * int(imp * 40)
        print(f"   {feat:<25} {imp:.4f}  {bar}")

    # ── 6. Train clustering model ─────────────────────────────────────
    kmeans, cluster_labels = train_clustering(X_train_scaled, encoders)

    # ── 7. Save artifacts ────────────────────────────────────────────
    os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
    joblib.dump(model, MODEL_PATH)
    joblib.dump(scaler, SCALER_PATH)
    joblib.dump(encoders, ENCODER_PATH)
    joblib.dump({'kmeans': kmeans, 'labels': cluster_labels}, CLUSTER_PATH)

    print(f"\n💾 Saved:")
    print(f"   Model    → {MODEL_PATH}")
    print(f"   Scaler   → {SCALER_PATH}")
    print(f"   Encoders → {ENCODER_PATH}")
    print(f"   Clusters → {CLUSTER_PATH}")

    return model, scaler, encoders, kmeans, cluster_labels


if __name__ == '__main__':
    train()
