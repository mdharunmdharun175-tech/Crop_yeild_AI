@echo off
echo ========================================
echo   AI Smart Farming System - Setup
echo ========================================

echo.
echo [1/4] Setting up Python backend...
cd backend
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
echo Backend setup complete!

echo.
echo [2/4] Starting backend server...
start cmd /k "cd backend && venv\Scripts\activate && uvicorn main:app --reload --port 8000"

echo.
echo [3/4] Setting up React frontend...
cd ..\frontend
npm install
echo Frontend setup complete!

echo.
echo [4/4] Starting frontend...
start cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo   Setup complete!
echo   Backend:  http://localhost:8000
echo   Frontend: http://localhost:3000
echo   API Docs: http://localhost:8000/docs
echo ========================================
pause
