@echo off
echo 🚀 MindDo MongoDB Setup
echo.

REM Check if Docker Desktop is running
docker info >nul 2>&1
if %errorlevel% == 0 (
    echo ✅ Docker Desktop is running, starting MongoDB with Docker...
    docker-compose up -d mongodb
    if %errorlevel% == 0 (
        echo ✅ MongoDB started successfully with Docker
        echo 📊 MongoDB is available at: mongodb://localhost:27017
        echo 🔗 Mongo Express will be available at: http://localhost:8081
        goto :success
    )
)

echo ⚠️  Docker Desktop is not running or not available
echo.
echo 📋 Alternative MongoDB Setup Options:
echo.
echo 🔧 Option 1: Install MongoDB Community Server locally
echo    1. Download from: https://www.mongodb.com/try/download/community
echo    2. Install and start MongoDB service
echo    3. MongoDB will be available at: mongodb://localhost:27017
echo.
echo ☁️  Option 2: Use MongoDB Atlas (Cloud)
echo    1. Go to: https://www.mongodb.com/cloud/atlas
echo    2. Create a free cluster
echo    3. Get your connection string
echo    4. Update DATABASE_URL in .env file
echo.
echo 🐳 Option 3: Start Docker Desktop
echo    1. Open Docker Desktop application
echo    2. Wait for it to start completely
echo    3. Run this script again
echo.

:success
echo.
echo 📚 Next steps:
echo    1. Make sure MongoDB is running
echo    2. Run: npm run prisma:push
echo    3. Run: npm run prisma:seed
echo    4. Run: npm run dev
echo.
pause
