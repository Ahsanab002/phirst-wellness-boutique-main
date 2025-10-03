# Quick Setup Guide for Testing

## Prerequisites

### 1. Install PostgreSQL
You need to install PostgreSQL first. Here are the options:

**Option A: Download from Official Website**
- Go to: https://www.postgresql.org/download/windows/
- Download the latest version for Windows
- Install with default settings
- Remember the password you set for the `postgres` user

**Option B: Using Chocolatey (if you have it)**
```powershell
choco install postgresql
```

**Option C: Using Homebrew (if you have WSL)**
```bash
brew install postgresql
```

### 2. Verify PostgreSQL Installation
After installation, you should be able to run:
```powershell
psql --version
```

## Database Setup

### 1. Create Database
Once PostgreSQL is installed, create the database:

```powershell
# Connect to PostgreSQL as superuser
psql -U postgres

# In the PostgreSQL prompt, create the database
CREATE DATABASE nutrition_phirst;

# Exit PostgreSQL
\q
```

### 2. Update .env File
Edit the `.env` file in the `backend` folder with your PostgreSQL password:

```env
DB_PASSWORD=your_actual_postgres_password
```

## Running the Application

### 1. Start the Backend
```powershell
cd backend
npm run db:migrate
npm run db:seed
npm run dev
```

The backend will start on `http://localhost:5000`

### 2. Start the Frontend
In a new terminal:
```powershell
cd phirst-wellness-boutique-main
npm run dev
```

The frontend will start on `http://localhost:5173`

## Testing the Application

### Default Credentials
- **Admin Login**: admin@nutritionphirst.com / admin123
- **Sample Users**: 
  - john.doe@example.com / password123
  - jane.smith@example.com / password123
  - alice.johnson@example.com / password123

### Test Cases to Verify

1. **Frontend Loading**
   - Open http://localhost:5173
   - Verify the homepage loads with products

2. **Product Display**
   - Check that all 7 products are displayed
   - Verify images load correctly
   - Test product filtering and search

3. **User Authentication**
   - Test sign up functionality
   - Test sign in with sample users
   - Test admin login

4. **Shopping Cart**
   - Add products to cart
   - Update quantities
   - Remove items

5. **Admin Dashboard**
   - Login as admin
   - Check dashboard statistics
   - View products, orders, users

6. **API Endpoints**
   - Test backend health: http://localhost:5000/health
   - Test products API: http://localhost:5000/api/products
   - Test categories API: http://localhost:5000/api/products/categories

## Troubleshooting

### Common Issues

1. **PostgreSQL Connection Error**
   - Verify PostgreSQL is running
   - Check password in .env file
   - Ensure database exists

2. **Port Already in Use**
   - Change PORT in .env file
   - Kill existing processes on the port

3. **Image Loading Issues**
   - Ensure Images folder is in the correct location
   - Check image paths in database

4. **CORS Errors**
   - Verify CORS_ORIGIN in .env matches frontend URL

## Quick Commands Reference

```powershell
# Install PostgreSQL (if using Chocolatey)
choco install postgresql

# Create database
psql -U postgres -c "CREATE DATABASE nutrition_phirst;"

# Setup backend
cd backend
npm install
npm run db:migrate
npm run db:seed
npm run dev

# Setup frontend
cd ..
npm install
npm run dev
```

## Expected Results

After setup, you should have:
- ✅ Backend running on port 5000
- ✅ Frontend running on port 5173
- ✅ Database with 7 real products and images
- ✅ Admin dashboard accessible
- ✅ User authentication working
- ✅ Shopping cart functionality
- ✅ Product filtering and search

Let me know if you encounter any issues during setup! 