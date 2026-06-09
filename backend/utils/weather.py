import httpx
import os
from dotenv import load_dotenv

load_dotenv()

OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "")
OPENWEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

async def fetch_weather(city: str) -> dict:
    """
    Fetch real-time weather data for a given city.
    Returns dict with temperature, humidity, rainfall.
    Falls back to defaults if API key not set or request fails.
    """
    if not OPENWEATHER_API_KEY or OPENWEATHER_API_KEY == "your_openweathermap_api_key_here":
        # Return simulated weather data for demo
        return _get_simulated_weather(city)

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(
                OPENWEATHER_BASE_URL,
                params={
                    "q": city,
                    "appid": OPENWEATHER_API_KEY,
                    "units": "metric"
                }
            )
            if response.status_code == 200:
                data = response.json()
                return {
                    "temperature": data["main"]["temp"],
                    "humidity": data["main"]["humidity"],
                    "rainfall": data.get("rain", {}).get("1h", 0) * 30 * 24,  # Monthly estimate
                    "description": data["weather"][0]["description"],
                    "city": data["name"],
                    "country": data["sys"]["country"]
                }
            else:
                return _get_simulated_weather(city)
    except Exception as e:
        print(f"Weather API error: {e}")
        return _get_simulated_weather(city)

def _get_simulated_weather(city: str) -> dict:
    """Return simulated weather data based on city name hash."""
    import hashlib
    h = int(hashlib.md5(city.lower().encode()).hexdigest(), 16)
    temp = 20 + (h % 20)       # 20-40°C
    humidity = 50 + (h % 45)   # 50-95%
    rainfall = 60 + (h % 180)  # 60-240 mm
    return {
        "temperature": temp,
        "humidity": humidity,
        "rainfall": rainfall,
        "description": "partly cloudy (simulated)",
        "city": city,
        "country": "IN",
        "simulated": True
    }
