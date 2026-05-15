@echo off
REM E-Commerce App - Quick Start Script for Windows
REM This script will help you set up and run the application

echo.
echo ========================================
echo   E-Commerce App - Quick Start
echo ========================================
echo.

echo [Step 1] Setting up Backend...
cd server
call npm install
if exist .env (
    echo .env file found
) else (
    echo Creating .env file...
    copy .env.example .env
    echo .env created - please edit with your MongoDB URI
)

echo.
echo [Step 2] Running database seed...
call npm run seed

echo.
echo [Step 3] Starting Backend Server...
echo Backend will run on http://localhost:5000
start cmd /k "npm run dev"

echo.
echo [Step 4] Setting up Frontend...
cd ..\client
call npm install

echo.
echo [Step 5] Starting Frontend...
echo Frontend will open on http://localhost:3000
start cmd /k "npm start"

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Demo Credentials:
echo Admin:  admin@shop.com / admin123
echo User:   user@shop.com / user123
echo.
echo Make sure MongoDB is running on localhost:27017
echo.
