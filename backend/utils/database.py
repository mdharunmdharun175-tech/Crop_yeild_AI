import os
from datetime import datetime
from typing import List
from dotenv import load_dotenv

load_dotenv()

_in_memory_predictions = []

def _get_db():
    try:
        from pymongo import MongoClient
        uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
        db_name = os.getenv("DATABASE_NAME", "crop_yield_db")
        client = MongoClient(uri, serverSelectionTimeoutMS=2000)
        client.server_info()
        return client[db_name]
    except Exception:
        return None

async def save_prediction(data: dict) -> str:
    record = {
        **data,
        "timestamp": datetime.utcnow().isoformat(),
        "id": str(len(_in_memory_predictions) + 1)
    }
    db = _get_db()
    if db is not None:
        try:
            result = db.predictions.insert_one(record)
            record["id"] = str(result.inserted_id)
        except Exception:
            pass
    _in_memory_predictions.append(record)
    return record["id"]

async def get_predictions(limit: int = 50) -> List[dict]:
    db = _get_db()
    if db is not None:
        try:
            cursor = db.predictions.find({}, {"_id": 0}).sort("timestamp", -1).limit(limit)
            results = list(cursor)
            if results:
                return results
        except Exception:
            pass
    return list(reversed(_in_memory_predictions[-limit:]))

async def get_stats() -> dict:
    predictions = await get_predictions(1000)
    if not predictions:
        return {"total": 0, "avg_yield": 0, "top_crop": "N/A", "crops": {}}
    total = len(predictions)
    avg_yield = sum(p.get("predicted_yield", 0) for p in predictions) / total
    crop_counts = {}
    for p in predictions:
        crop = p.get("crop_type", "Unknown")
        crop_counts[crop] = crop_counts.get(crop, 0) + 1
    top_crop = max(crop_counts, key=crop_counts.get) if crop_counts else "N/A"
    return {
        "total": total,
        "avg_yield": round(avg_yield, 2),
        "top_crop": top_crop,
        "crops": crop_counts
    }
