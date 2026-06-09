# 🌾 AI Smart Farming System

An AI-powered crop yield prediction and optimization platform for farmers.
Predict crop yield, get smart recommendations for irrigation, fertilizer, and pest control — in English or Tamil.

---

## 📁 Project Structure

```
crop-yield-ai/
├── frontend/          # React.js + Tailwind CSS
│   ├── public/
│   └── src/
│       ├── pages/     # Home, Predict, Result, Dashboard, About
│       ├── components/# Navbar
│       ├── context/   # Language (EN/Tamil) context
│       └── utils/     # API calls
├── backend/           # FastAPI (Python)
│   ├── main.py        # API entry point
│   ├── models/        # Trained ML model files (auto-created)
│   ├── utils/
│   │   ├── train_model.py  # ML training script
│   │   ├── ml_model.py     # Prediction + recommendations
│   │   ├── weather.py      # OpenWeatherMap integration
│   │   └── database.py     # MongoDB + in-memory fallback
│   └── requirements.txt
└── dataset/
    └── crop_yield_data.csv  # Training dataset (50 samples, 10 crops)
```

---

## 🚀 Quick Setup

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm or yarn

---

### 1️⃣ Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (Mac/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env and add your OpenWeatherMap API key (optional - simulated weather used as fallback)

# Start the API server
uvicorn main:app --reload --port 8000
```

The API will auto-train the ML model on first startup.
Visit: http://localhost:8000/docs for Swagger UI

---

### 2️⃣ Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Visit: http://localhost:3000

---

### 3️⃣ MongoDB Setup (Optional)

The app works without MongoDB using in-memory fallback.
To enable persistent storage:

```bash
# Install MongoDB locally or use MongoDB Atlas (free)
# Add to backend/.env:
MONGODB_URI=mongodb://localhost:27017
DATABASE_NAME=crop_yield_db
```

---

## 🌐 API Documentation

### Base URL: `http://localhost:8000`

#### `POST /predict`
Run AI crop yield prediction.

**Request Body:**
```json
{
  "crop_type": "Rice",
  "location": "Chennai",
  "pH": 6.5,
  "nitrogen": 80,
  "phosphorus": 40,
  "potassium": 30
}
```

**Response:**
```json
{
  "predicted_yield": 3.2,
  "unit": "tons/acre",
  "recommendations": {
    "irrigation": "Moderate rainfall detected...",
    "fertilizer": "Soil nutrients are well-balanced...",
    "pest_control": "🟡 MODERATE risk. Watch for: Rice blast..."
  },
  "weather": {
    "temperature": 28.5,
    "humidity": 82,
    "rainfall": 195,
    "description": "partly cloudy",
    "city": "Chennai",
    "country": "IN"
  },
  "crop_type": "Rice",
  "location": "Chennai"
}
```

#### `GET /predictions?limit=20`
Fetch past predictions.

#### `GET /stats`
Get aggregated statistics (total, avg yield, top crop, crop distribution).

#### `GET /crops`
List all supported crops.

#### `GET /health`
Health check.

---

## 🌾 Supported Crops

Rice, Wheat, Maize, Tomato, Sugarcane, Cotton, Soybean, Groundnut, Banana, Onion

---

## 🤖 ML Model Details

- **Algorithm:** Random Forest Regressor (200 trees)
- **Features:** Crop type, pH, Nitrogen, Phosphorus, Potassium, Temperature, Humidity, Rainfall
- **Target:** Crop yield (tons/acre or quintals/acre)
- **Dataset:** 50 labeled samples, 10 crop types
- **Training:** Auto-triggered on first backend startup

---

## 🌦️ Weather Integration

- Uses **OpenWeatherMap API** for real-time weather
- Falls back to **simulated weather** if no API key is set
- Get a free API key at: https://openweathermap.org/api

---

## 🌐 Language Support

- Toggle between **English** and **தமிழ்** (Tamil) via the navbar button
- All UI text, labels, and navigation are translated

---

## ✨ Features

- ✅ AI-powered yield prediction (Random Forest ML)
- ✅ Real-time weather data integration
- ✅ Smart irrigation, fertilizer & pest control recommendations
- ✅ Interactive dashboard with Chart.js (Bar, Line, Donut)
- ✅ English + Tamil language toggle
- ✅ MongoDB storage with in-memory fallback
- ✅ FastAPI with Swagger auto-documentation
- ✅ Responsive mobile-friendly design
- ✅ Green agriculture theme

---

## 🛠️ Environment Variables

### `backend/.env`
```
OPENWEATHER_API_KEY=your_key_here   # Optional: from openweathermap.org
MONGODB_URI=mongodb://localhost:27017 # Optional: for persistent storage
DATABASE_NAME=crop_yield_db
```

### `frontend/.env` (optional)
```
REACT_APP_API_URL=http://localhost:8000
```

---

## 📱 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, features, stats |
| Predict | `/predict` | Input form for crop data |
| Result | `/result` | Prediction results + recommendations |
| Dashboard | `/dashboard` | Charts + past predictions |
| About | `/about` | Tech stack + API docs |

---

## 🏆 Built For

Tamil Nadu farmers + Hackathon project showcasing AI in agriculture.


How to run this ?

cd D:\Projects\crop-yield-ai\backend
\venv\Scripts\Activate.ps1
uvicorn main:app --reload --port 8000

in front end 