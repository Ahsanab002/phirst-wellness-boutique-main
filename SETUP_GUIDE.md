# Nutrition pHirst - Complete Setup Guide

This guide will help you set up the complete Nutrition pHirst wellness boutique application with both frontend and backend components.

## 🏗️ Architecture Overview

- **Frontend**: React + TypeScript + Vite + Tailwind CSS + Shadcn/ui
- **Backend**: Node.js + Express + PostgreSQL + JWT Authentication
- **Database**: PostgreSQL with comprehensive schema
- **Authentication**: JWT for users, session-based for admin

## 📋 Prerequisites

Before starting, ensure you have the following installed:

### Required Software
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **Git** - [Download](https://git-scm.com/)

### Optional but Recommended
- **VS Code** - [Download](https://code.visualstudio.com/)
- **Postman** or **Insomnia** for API testing

## 🚀 Quick Setup (Automated)

### For Windows Users
1. Open Command Prompt in the project directory
2. Run: `setup-backend.bat`
3. Follow the prompts

### For Mac/Linux Users
1. Open Terminal in the project directory
2. Run: `chmod +x setup-backend.sh && ./setup-backend.sh`
3. Follow the prompts

## 📝 Manual Setup

### Step 1: Database Setup

1. **Install PostgreSQL**
   - Download and install PostgreSQL from the official website
   - Remember the password you set for the postgres user

2. **Create Database**
   ```sql
   CREATE DATABASE nutrition_phirst;
   ```

3. **Verify Connection**
   ```bash
   psql -U postgres -d nutrition_phirst -c "SELECT version();"
   ```

### Step 2: Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp env.example .env
   ```

4. **Edit .env file** with your database credentials:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Database Configuration
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=nutrition_phirst
   DB_USER=postgres
   DB_PASSWORD=your_postgres_password

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
   JWT_EXPIRES_IN=7d

   # Admin Configuration
   ADMIN_EMAIL=admin@nutritionphirst.com
   ADMIN_PASSWORD=admin123

   # CORS Configuration
   CORS_ORIGIN=http://localhost:5173
   ```

5. **Run database migration**
   ```bash
   npm run db:migrate
   ```

6. **Seed database with sample data**
   ```bash
   npm run db:seed
   ```

7. **Start the backend server**
   ```bash
   npm run dev
   ```

The backend API will be available at `http://localhost:5000`

### Step 3: Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd ..  # Go back to project root
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the frontend development server**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

## 🔐 Default Credentials

### Admin Access
- **Email**: admin@nutritionphirst.com
- **Password**: admin123
- **Access**: http://localhost:5173/admin

### Sample Users
- **Email**: john.doe@example.com
- **Password**: password123

- **Email**: jane.smith@example.com
- **Password**: password123

- **Email**: alice.johnson@example.com
- **Password**: password123

## 🧪 Testing the Setup

### 1. Health Check
Visit: `http://localhost:5000/health`
Expected response:
```json
{
  "success": true,
  "message": "Nutrition pHirst API is running",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development"
}
```

### 2. Frontend
Visit: `http://localhost:5173`
- Should display the Nutrition pHirst homepage
- Navigation should work
- Products should be visible

### 3. Admin Dashboard
Visit: `http://localhost:5173/admin`
- Login with admin credentials
- Dashboard should show statistics
- All admin features should be accessible

### 4. API Endpoints
Test these endpoints with Postman or similar:

**Authentication:**
- `POST http://localhost:5000/api/auth/login`
- `POST http://localhost:5000/api/auth/admin/login`

**Products:**
- `GET http://localhost:5000/api/products`
- `GET http://localhost:5000/api/products/featured`

**Admin:**
- `GET http://localhost:5000/api/admin/dashboard/stats`

## 📊 Database Schema

The application includes a comprehensive PostgreSQL schema with:

- **Users**: Customer and admin accounts
- **Products**: Product catalog with categories
- **Orders**: Order management and tracking
- **Cart**: Shopping cart functionality
- **Addresses**: Shipping and billing addresses
- **Discount Codes**: Promotional codes
- **Analytics**: Usage tracking and statistics

## 🔧 Configuration Options

### Environment Variables

All configuration is handled through environment variables in the `.env` file:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nutrition_phirst
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d

# Admin
ADMIN_EMAIL=admin@nutritionphirst.com
ADMIN_PASSWORD=admin123

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Frontend Configuration

The frontend is configured to connect to the backend API at `http://localhost:5000`. If you change the backend port, update the API base URL in the frontend code.

## 🚀 Development Workflow

### Backend Development
```bash
cd backend
npm run dev  # Start development server with auto-reload
```

### Frontend Development
```bash
npm run dev  # Start Vite development server
```

### Database Management
```bash
cd backend
npm run db:migrate  # Run database migrations
npm run db:seed     # Seed with sample data
```

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Ensure PostgreSQL is running
   - Check database credentials in `.env`
   - Verify database exists: `createdb -U postgres nutrition_phirst`

2. **Port Already in Use**
   - Change PORT in `.env` file
   - Kill process using the port: `lsof -ti:5000 | xargs kill`

3. **CORS Errors**
   - Ensure CORS_ORIGIN in `.env` matches frontend URL
   - Check that both servers are running

4. **JWT Errors**
   - Ensure JWT_SECRET is set in `.env`
   - Restart server after changing JWT configuration

5. **Admin Login Issues**
   - Verify admin user exists in database
   - Check admin credentials in `.env`
   - Run database seed again if needed

### Getting Help

1. Check the console logs for error messages
2. Verify all environment variables are set correctly
3. Ensure PostgreSQL service is running
4. Check that all dependencies are installed
5. Try restarting both frontend and backend servers

## 📚 Additional Resources

- **Backend Documentation**: `backend/README.md`
- **API Endpoints**: See backend routes for complete list
- **Database Schema**: `backend/database/schema.sql`
- **Sample Data**: `backend/scripts/seed.js`

## 🎯 Next Steps

After successful setup:

1. **Explore the Application**
   - Browse products on the frontend
   - Test user registration and login
   - Access admin dashboard

2. **Customize the Application**
   - Add your own products
   - Modify the design and branding
   - Configure payment processing

3. **Deploy to Production**
   - Set up production database
   - Configure environment variables
   - Deploy to your preferred hosting platform

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review the console logs for error messages
3. Verify all prerequisites are installed
4. Ensure database connection is working
5. Test individual components separately

---

**Happy coding! 🚀** 