@echo off
echo =============================================
echo   IE(I) Student Chapter Portal - Startup
echo =============================================
echo.

:: Check if MongoDB is running
netstat -ano | findstr :27017 > nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] MongoDB does not appear to be running on port 27017.
    echo Please start MongoDB before continuing.
    echo.
    echo  Option A - Start MongoDB Service:
    echo    net start MongoDB
    echo.
    echo  Option B - Run mongod manually:
    echo    mongod --dbpath "C:\data\db"
    echo.
    pause
)

echo [1/2] Starting Backend Server on port 5000...
start "IE(I) Backend" cmd /k "cd /d %~dp0server && node server.js"

echo [2/2] Starting React Frontend on port 5173...
start "IE(I) Frontend" cmd /k "cd /d %~dp0client && npm run dev"

echo.
echo =============================================
echo  Servers are starting...
echo  Frontend: http://localhost:5173
echo  Backend API: http://localhost:5000
echo  Admin Login: http://localhost:5173/admin/login
echo    Username: admin
echo    Password: Admin@123
echo =============================================
echo.
pause
