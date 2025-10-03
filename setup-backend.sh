#!/bin/bash

echo "🚀 Setting up Nutrition pHirst Backend API"
echo "=========================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL v12 or higher."
    echo "   Visit: https://www.postgresql.org/download/"
    exit 1
fi

echo "✅ Prerequisites check passed"

# Navigate to backend directory
cd backend

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp env.example .env
    echo "⚠️  Please edit .env file with your database credentials before continuing"
    echo "   Press Enter when you're ready to continue..."
    read
else
    echo "✅ .env file already exists"
fi

# Check if database exists
echo "🗄️  Checking database connection..."
DB_NAME=$(grep DB_NAME .env | cut -d '=' -f2)
DB_USER=$(grep DB_USER .env | cut -d '=' -f2)
DB_PASSWORD=$(grep DB_PASSWORD .env | cut -d '=' -f2)

# Try to connect to database
if psql -h localhost -U $DB_USER -d $DB_NAME -c "SELECT 1;" > /dev/null 2>&1; then
    echo "✅ Database connection successful"
else
    echo "❌ Cannot connect to database. Please ensure:"
    echo "   1. PostgreSQL is running"
    echo "   2. Database '$DB_NAME' exists"
    echo "   3. User '$DB_USER' has proper permissions"
    echo "   4. Password in .env file is correct"
    echo ""
    echo "To create the database, run:"
    echo "   createdb -U $DB_USER $DB_NAME"
    echo ""
    echo "Press Enter when database is ready..."
    read
fi

# Run database migration
echo "🔄 Running database migration..."
npm run db:migrate

if [ $? -eq 0 ]; then
    echo "✅ Database migration completed"
else
    echo "❌ Database migration failed"
    exit 1
fi

# Seed database
echo "🌱 Seeding database with sample data..."
npm run db:seed

if [ $? -eq 0 ]; then
    echo "✅ Database seeding completed"
else
    echo "❌ Database seeding failed"
    exit 1
fi

echo ""
echo "🎉 Backend setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "   1. Start the backend server: npm run dev"
echo "   2. The API will be available at: http://localhost:5000"
echo "   3. Health check: http://localhost:5000/health"
echo ""
echo "🔐 Default credentials:"
echo "   Admin: admin@nutritionphirst.com / admin123"
echo "   Sample users: john.doe@example.com / password123"
echo ""
echo "📚 API Documentation: See backend/README.md"
echo ""
echo "🚀 To start the server, run: cd backend && npm run dev" 