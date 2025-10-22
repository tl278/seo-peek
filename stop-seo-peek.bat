@echo off
echo Stopping SEO Peek servers...
echo.

REM Kill all node processes (stops both backend and frontend)
taskkill /F /IM node.exe 2>nul

if %errorlevel% equ 0 (
    echo SEO Peek servers stopped successfully.
) else (
    echo No SEO Peek servers were running.
)

echo.
pause
