@echo off
echo 🔧 Quick Fix - Clearing Name Conflicts
echo.

echo Step 1: Stopping any existing Node processes...
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Step 2: Starting fresh backend server...
start "Backend Server" cmd /k "cd server && npm start"
timeout /t 3 /nobreak >nul

echo Step 3: Starting fresh frontend client...
start "Frontend Client" cmd /k "cd client && npm start"

echo.
echo ✅ Fresh servers started!
echo ✅ All previous participants cleared
echo.
echo Now try the flow again:
echo 1. Teacher: http://localhost:3000 - Create poll
echo 2. Student: http://localhost:3000 - Join with any name
echo.
echo The name conflict should be resolved!
pause