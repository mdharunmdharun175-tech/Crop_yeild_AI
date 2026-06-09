#!/bin/bash

echo "========================================"
echo "  AI Smart Farming System - Setup"
echo "========================================"

# Backend
echo ""
echo "[1/4] Setting up Python backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
echo "✅ Backend dependencies installed"

# Start backend in background
echo ""
echo "[2/4] Starting backend server (port 8000)..."
uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!
echo "✅ Backend started (PID: $BACKEND_PID)"

# Frontend
echo ""
echo "[3/4] Setting up React frontend..."
cd ../frontend
npm install
echo "✅ Frontend dependencies installed"

# Start frontend
echo ""
echo "[4/4] Starting frontend (port 3000)..."
npm start &

echo ""
echo "========================================"
echo "  ✅ All services running!"
echo "  Frontend: http://localhost:3000"
echo "  Backend:  http://localhost:8000"
echo "  API Docs: http://localhost:8000/docs"
echo "========================================"
echo ""
echo "Press Ctrl+C to stop all services"
wait
