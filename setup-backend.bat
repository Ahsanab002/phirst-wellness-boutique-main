@echo off
echo 🚀 Setting up Nutrition pHirst Backend API
echo ==========================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js v16 or higher.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

REM Navigate to backend directory
cd backend

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    copy env.example .env
    echo ⚠️  Please edit .env file with your database credentials before continuing
    echo    Press Enter when you're ready to continue...
    pause
) else (
    echo ✅ .env file already exists
)

REM Run database migration
echo 🔄 Running database migration...
call npm run db:migrate

if %errorlevel% neq 0 (
    echo ❌ Database migration failed
    echo Please ensure PostgreSQL is running and database credentials are correct
    pause
    exit /b 1
)

echo ✅ Database migration completed

REM Seed database
echo 🌱 Seeding database with sample data...
call npm run db:seed

if %errorlevel% neq 0 (
    echo ❌ Database seeding failed
    pause
    exit /b 1
)

echo ✅ Database seeding completed

echo.
echo 🎉 Backend setup completed successfully!
echo.
echo 📋 Next steps:
echo    1. Start the backend server: npm run dev
echo    2. The API will be available at: http://localhost:5000
echo    3. Health check: http://localhost:5000/health
echo.
echo 🔐 Default credentials:
echo    Admin: admin@nutritionphirst.com / admin123
echo    Sample users: john.doe@example.com / password123
echo.
echo 📚 API Documentation: See backend/README.md
echo.
echo 🚀 To start the server, run: cd backend ^&^& npm run dev
pause 