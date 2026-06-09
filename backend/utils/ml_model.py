import pickle
import numpy as np
import os

_model = None
_scaler = None
_label_encoder = None

MODELS_DIR = os.path.join(os.path.dirname(__file__), '../models')

def _load_models():
    global _model, _scaler, _label_encoder
    if _model is None:
        with open(os.path.join(MODELS_DIR, 'model.pkl'), 'rb') as f:
            _model = pickle.load(f)
        with open(os.path.join(MODELS_DIR, 'scaler.pkl'), 'rb') as f:
            _scaler = pickle.load(f)
        with open(os.path.join(MODELS_DIR, 'label_encoder.pkl'), 'rb') as f:
            _label_encoder = pickle.load(f)

def predict_yield(crop_type: str, pH: float, nitrogen: float, phosphorus: float,
                  potassium: float, temperature: float, humidity: float, rainfall: float) -> float:
    _load_models()

    # Encode crop type
    try:
        crop_encoded = _label_encoder.transform([crop_type])[0]
    except ValueError:
        # Unknown crop — use mean encoding
        crop_encoded = len(_label_encoder.classes_) // 2

    import pandas as pd
    feature_names = ['crop_encoded', 'pH', 'nitrogen', 'phosphorus', 'potassium',
                     'temperature', 'humidity', 'rainfall']
    features = pd.DataFrame([[crop_encoded, pH, nitrogen, phosphorus, potassium,
                               temperature, humidity, rainfall]], columns=feature_names)
    features_scaled = _scaler.transform(features)
    predicted = _model.predict(features_scaled)[0]
    return round(float(predicted), 2)

def get_recommendations(crop_type: str, pH: float, nitrogen: float, phosphorus: float,
                        potassium: float, temperature: float, humidity: float,
                        rainfall: float, predicted_yield: float) -> dict:
    """Generate smart recommendations based on soil and weather data."""

    irrigation = _irrigation_advice(crop_type, humidity, rainfall, temperature)
    fertilizer = _fertilizer_advice(nitrogen, phosphorus, potassium, pH, crop_type)
    pest_control = _pest_control_advice(crop_type, humidity, temperature, rainfall)

    return {
        "irrigation": irrigation,
        "fertilizer": fertilizer,
        "pest_control": pest_control
    }

def _irrigation_advice(crop_type: str, humidity: float, rainfall: float, temperature: float) -> str:
    if rainfall > 200:
        return f"Adequate rainfall detected ({rainfall:.0f} mm). Reduce irrigation frequency. Use drip irrigation during dry spells to prevent waterlogging."
    elif rainfall > 100:
        if humidity > 75:
            return f"Moderate rainfall with high humidity. Supplement irrigation every 5–7 days. Monitor for drainage issues."
        else:
            return f"Moderate rainfall ({rainfall:.0f} mm). Irrigate every 3–4 days. Consider mulching to retain soil moisture."
    else:
        if temperature > 30:
            return f"Low rainfall ({rainfall:.0f} mm) + high temperature ({temperature:.0f}°C). Irrigate every 2 days. Use drip irrigation for water efficiency. Water during early morning or evening."
        else:
            return f"Low rainfall. Regular irrigation required every 3 days. Ensure even water distribution. Consider micro-sprinklers for {crop_type}."

def _fertilizer_advice(nitrogen: float, phosphorus: float, potassium: float, pH: float, crop: str) -> str:
    issues = []
    if nitrogen < 40:
        issues.append("low nitrogen — apply Urea (46-0-0) at 50 kg/acre")
    elif nitrogen > 100:
        issues.append("excess nitrogen — reduce N-fertilizers, risk of leaf burn")

    if phosphorus < 30:
        issues.append("phosphorus deficiency — apply DAP (18-46-0) at 25 kg/acre")

    if potassium < 25:
        issues.append("potassium deficiency — apply MOP (0-0-60) at 20 kg/acre")

    if pH < 5.5:
        issues.append("acidic soil (pH {:.1f}) — apply agricultural lime at 200 kg/acre".format(pH))
    elif pH > 7.5:
        issues.append("alkaline soil (pH {:.1f}) — apply sulfur at 50 kg/acre or use acidic fertilizers".format(pH))

    if not issues:
        return f"Soil nutrients are well-balanced for {crop}. Maintain with a balanced NPK (15-15-15) at 30 kg/acre monthly. Add organic compost to improve soil structure."
    return f"Detected: {'; '.join(issues)}. Apply corrections in split doses and retest soil after 4 weeks."

def _pest_control_advice(crop_type: str, humidity: float, temperature: float, rainfall: float) -> str:
    crop_pests = {
        "Rice": "Rice blast (fungal), Brown Plant Hopper, Stem Borer",
        "Wheat": "Aphids, Rust disease, Armyworm",
        "Maize": "Fall Armyworm, Corn Borer, Leaf Blight",
        "Tomato": "Tomato Leaf Curl Virus, Whitefly, Early Blight",
        "Sugarcane": "Internode Borer, Pyrilla, Red Rot",
        "Cotton": "Bollworm, Whitefly, Aphids",
        "Soybean": "Soybean Aphid, Pod Borer, Rust",
        "Groundnut": "Leaf Miner, Thrips, Early/Late Leaf Spot",
        "Banana": "Panama Wilt, Banana Weevil, Sigatoka Leaf Spot",
        "Onion": "Thrips, Purple Blotch, Stemphylium Blight"
    }

    pests = crop_pests.get(crop_type, "Common pests and fungal diseases")
    risk = "HIGH" if humidity > 80 and temperature > 28 else "MODERATE" if humidity > 65 else "LOW"
    color = "🔴" if risk == "HIGH" else "🟡" if risk == "MODERATE" else "🟢"

    advice = f"{color} Risk Level: {risk}. Watch for: {pests}. "
    if risk == "HIGH":
        advice += "Spray recommended fungicide/pesticide every 7 days. Ensure good field ventilation. Remove infected plant material immediately."
    elif risk == "MODERATE":
        advice += "Monitor weekly. Use neem oil spray (5 ml/L) as organic preventive. Set pheromone traps for early detection."
    else:
        advice += "Low pest pressure. Practice crop rotation and maintain field hygiene. Use bio-agents like Trichoderma for soil protection."

    return advice

def get_supported_crops():
    return ["Rice", "Wheat", "Maize", "Tomato", "Sugarcane", "Cotton", "Soybean", "Groundnut", "Banana", "Onion"]
