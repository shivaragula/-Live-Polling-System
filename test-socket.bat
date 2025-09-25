@echo off
echo 🔍 Socket.io Debug Test
echo.
echo Step 1: Checking if servers are running...
netstat -an | findstr :5000 >nul
if %errorlevel%==0 (
    echo ✅ Backend server detected on port 5000
) else (
    echo ❌ Backend server not running on port 5000
    echo Please start: cd server && npm start
    pause
    exit
)

netstat -an | findstr :3000 >nul
if %errorlevel%==0 (
    echo ✅ Frontend server detected on port 3000
) else (
    echo ❌ Frontend server not running on port 3000
    echo Please start: cd client && npm start
    pause
    exit
)

echo.
echo Step 2: Opening Socket Test Page...
start http://localhost:3000/socket-test

echo.
echo Step 3: Test Instructions:
echo 1. Check if connection status shows "Connected"
echo 2. Click "Test Join as Student"
echo 3. Click "Test Create Poll"
echo 4. Watch the messages log
echo.
echo If all tests pass, try the real teacher-student flow!
echo.
pause