import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import mean_squared_error, r2_score
import pickle
import os

def train_model():
    # Load dataset
    data_path = os.path.join(os.path.dirname(__file__), '../../dataset/crop_yield_data.csv')
    df = pd.read_csv(data_path)

    # Encode crop type
    le = LabelEncoder()
    df['crop_encoded'] = le.fit_transform(df['crop_type'])

    # Features and target
    features = ['crop_encoded', 'pH', 'nitrogen', 'phosphorus', 'potassium',
                'temperature', 'humidity', 'rainfall']
    X = df[features]
    y = df['yield']

    # Split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # Scale
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    # Train Random Forest
    model = RandomForestRegressor(
        n_estimators=200,
        max_depth=10,
        min_samples_split=2,
        min_samples_leaf=1,
        random_state=42,
        n_jobs=-1
    )
    model.fit(X_train_scaled, y_train)

    # Evaluate
    y_pred = model.predict(X_test_scaled)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2 = r2_score(y_test, y_pred)
    print(f"Model RMSE: {rmse:.4f}")
    print(f"Model R2 Score: {r2:.4f}")

    # Save model, scaler, and encoder
    models_dir = os.path.join(os.path.dirname(__file__), '../models')
    os.makedirs(models_dir, exist_ok=True)

    with open(os.path.join(models_dir, 'model.pkl'), 'wb') as f:
        pickle.dump(model, f)
    with open(os.path.join(models_dir, 'scaler.pkl'), 'wb') as f:
        pickle.dump(scaler, f)
    with open(os.path.join(models_dir, 'label_encoder.pkl'), 'wb') as f:
        pickle.dump(le, f)

    print("Model saved successfully!")
    return model, scaler, le

if __name__ == '__main__':
    train_model()
