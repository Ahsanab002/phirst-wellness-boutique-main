# Nutrition pHirst Backend API

A comprehensive Node.js/Express backend API for the Nutrition pHirst wellness boutique e-commerce platform.

## Features

- **Authentication & Authorization**
  - JWT-based user authentication
  - Admin session management
  - Role-based access control (Customer/Admin)
  - Password hashing with bcrypt

- **Product Management**
  - CRUD operations for products
  - Category management
  - Product search and filtering
  - Featured products
  - Stock management

- **Order Management**
  - Order creation and processing
  - Order status tracking
  - Address management
  - Discount code support
  - Guest checkout support

- **User Management**
  - User registration and profiles
  - Admin user management
  - Newsletter subscriptions

- **Admin Dashboard**
  - Sales analytics and statistics
  - User management
  - Order management
  - Product management
  - Real-time dashboard data

- **Security Features**
  - Rate limiting
  - CORS protection
  - Helmet security headers
  - Input validation
  - SQL injection prevention

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT + bcrypt
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: Express Validator

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   cd phirst-wellness-boutique-main/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Database Configuration
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=nutrition_phirst
   DB_USER=postgres
   DB_PASSWORD=your_password

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
   JWT_EXPIRES_IN=7d

   # Admin Configuration
   ADMIN_EMAIL=admin@nutritionphirst.com
   ADMIN_PASSWORD=admin123

   # CORS Configuration
   CORS_ORIGIN=http://localhost:5173
   ```

4. **Set up PostgreSQL database**
   ```sql
   CREATE DATABASE nutrition_phirst;
   ```

5. **Run database migrations**
   ```bash
   npm run db:migrate
   ```

6. **Seed the database with sample data**
   ```bash
   npm run db:seed
   ```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login
- `POST /api/auth/admin/logout` - Admin logout
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/categories` - Get all categories
- `GET /api/products/:id` - Get product by ID/slug
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/my-orders/:id` - Get order details
- `GET /api/orders` - Get all orders (Admin)
- `PUT /api/orders/:id/status` - Update order status (Admin)

### Admin
- `GET /api/admin/dashboard/stats` - Get dashboard statistics
- `GET /api/admin/analytics` - Get analytics data
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/profile` - Get admin profile

## Database Schema

The application uses a comprehensive PostgreSQL schema with the following main tables:

- **users** - User accounts and profiles
- **categories** - Product categories
- **products** - Product information
- **orders** - Order data
- **order_items** - Individual items in orders
- **addresses** - Shipping and billing addresses
- **cart_sessions** - Shopping cart sessions
- **cart_items** - Items in shopping carts
- **discount_codes** - Promotional codes
- **admin_sessions** - Admin authentication sessions
- **analytics** - Analytics and tracking data

## Authentication

### User Authentication
- Uses JWT tokens for authentication
- Tokens expire after 7 days (configurable)
- Password hashing with bcrypt (12 rounds)

### Admin Authentication
- Separate admin session management
- Admin sessions stored in database
- Session-based authentication for admin routes

## Security Features

- **Rate Limiting**: Prevents abuse with configurable limits
- **CORS Protection**: Configured for frontend origin
- **Helmet**: Security headers for protection
- **Input Validation**: Request validation and sanitization
- **SQL Injection Prevention**: Parameterized queries
- **Password Security**: bcrypt hashing with salt rounds

## Development

### Scripts
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data
- `npm test` - Run tests (when implemented)

### Environment Variables
All configuration is handled through environment variables. See `env.example` for all available options.

## API Response Format

All API responses follow a consistent format:

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    // Response data
  }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Testing

The API includes comprehensive error handling and validation. For testing:

1. Use the health check endpoint: `GET /health`
2. Test authentication endpoints with sample credentials
3. Use the seeded sample data for testing

## Deployment

### Production Considerations
- Set `NODE_ENV=production`
- Use strong JWT secrets
- Configure proper CORS origins
- Set up SSL/TLS
- Use environment-specific database credentials
- Implement proper logging
- Set up monitoring and health checks

### Docker Support
The application can be containerized for deployment:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## Support

For issues or questions:
1. Check the logs for error details
2. Verify database connectivity
3. Ensure all environment variables are set
4. Check PostgreSQL service is running

## License

MIT License - see LICENSE file for details. 