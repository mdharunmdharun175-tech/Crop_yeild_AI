from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))

from utils.weather import fetch_weather
from utils.ml_model import predict_yield, get_recommendations, get_supported_crops
from utils.database import save_prediction, get_predictions, get_stats

app = FastAPI(
    title="AI Crop Yield Prediction API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictionRequest(BaseModel):
    crop_type: str
    location: str
    pH: float
    nitrogen: float
    phosphorus: float
    potassium: float

class Recommendations(BaseModel):
    irrigation: str
    fertilizer: str
    pest_control: str

class PredictionResponse(BaseModel):
    predicted_yield: float
    unit: str
    recommendations: Recommendations
    weather: dict
    crop_type: str
    location: str

@app.get("/")
async def root():
    return {"message": "AI Crop Yield Prediction API", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/crops")
async def get_crops():
    return {"crops": get_supported_crops()}

@app.post("/predict", response_model=PredictionResponse)
async def predict(req: PredictionRequest):
    supported = get_supported_crops()
    if req.crop_type not in supported:
        raise HTTPException(status_code=400, detail=f"Unsupported crop. Supported: {supported}")

    weather = await fetch_weather(req.location)

    predicted = predict_yield(
        crop_type=req.crop_type,
        pH=req.pH,
        nitrogen=req.nitrogen,
        phosphorus=req.phosphorus,
        potassium=req.potassium,
        temperature=weather["temperature"],
        humidity=weather["humidity"],
        rainfall=weather["rainfall"]
    )

    recs = get_recommendations(
        crop_type=req.crop_type,
        pH=req.pH,
        nitrogen=req.nitrogen,
        phosphorus=req.phosphorus,
        potassium=req.potassium,
        temperature=weather["temperature"],
        humidity=weather["humidity"],
        rainfall=weather["rainfall"],
        predicted_yield=predicted
    )

    unit = "tons/acre" if req.crop_type not in ["Sugarcane", "Banana"] else "quintals/acre"

    await save_prediction({
        "crop_type": req.crop_type,
        "location": req.location,
        "pH": req.pH,
        "nitrogen": req.nitrogen,
        "phosphorus": req.phosphorus,
        "potassium": req.potassium,
        "predicted_yield": predicted,
        "unit": unit,
        "weather": weather
    })

    return PredictionResponse(
        predicted_yield=predicted,
        unit=unit,
        recommendations=Recommendations(**recs),
        weather=weather,
        crop_type=req.crop_type,
        location=req.location
    )

@app.get("/predictions")
async def list_predictions(limit: int = 20):
    predictions = await get_predictions(limit)
    return {"predictions": predictions, "count": len(predictions)}

@app.get("/stats")
async def statistics():
    stats = await get_stats()
    return stats

@app.on_event("startup")
async def startup_event():
    models_dir = os.path.join(os.path.dirname(__file__), "models")
    model_path = os.path.join(models_dir, "model.pkl")
    if not os.path.exists(model_path):
        print("Training ML model for the first time...")
        from utils.train_model import train_model
        train_model()
        print("Model trained and saved!")
    else:
        print("ML model loaded successfully.")
