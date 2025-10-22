@echo off
echo ============================================
echo    Starting SEO Peek
echo ============================================
echo.

REM Check if backend node_modules exists
if not exist "%~dp0backend\node_modules\" (
    echo Backend dependencies not found. Installing...
    cd /d "%~dp0backend"
    call npm install
    if %errorlevel% neq 0 (
        echo Failed to install backend dependencies.
        pause
        exit /b 1
    )
    echo Backend dependencies installed successfully!
    echo.
)

REM Check if frontend node_modules exists
if not exist "%~dp0frontend\node_modules\" (
    echo Frontend dependencies not found. Installing...
    cd /d "%~dp0frontend"
    call npm install
    if %errorlevel% neq 0 (
        echo Failed to install frontend dependencies.
        pause
        exit /b 1
    )
    echo Frontend dependencies installed successfully!
    echo.
)

echo All dependencies are ready!
echo.
echo Starting servers...
echo.

REM Start backend server in a new window
echo [1/2] Starting backend server on port 3001...
start "SEO Peek - Backend" cmd /k "cd /d "%~dp0backend" && npm start"

REM Wait for backend to initialize
timeout /t 3 /nobreak >nul

REM Start frontend server in a new window
echo [2/2] Starting frontend server on port 3000...
start "SEO Peek - Frontend" cmd /k "cd /d "%~dp0frontend" && npm start"

echo.
echo ============================================
echo    SEO Peek is starting!
echo ============================================
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:3000
echo.
echo The browser will open automatically.
echo Close the two command windows to stop the servers.
echo.
pause
