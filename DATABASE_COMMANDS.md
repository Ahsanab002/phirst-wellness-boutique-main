# Database Content Check Guide

## 🔍 **Quick Database Inspection**

### **Method 1: Using Our Script (Recommended)**
```bash
# From the backend directory
node check-database.js
```

### **Method 2: Using psql Command Line (CMD)**
```bash
# Connect to database
psql -U postgres -d nutrition_phirst

# List all tables
\dt

# Check users
SELECT * FROM users;

# Check products
SELECT name, price, stock_quantity FROM products;

# Check categories
SELECT * FROM categories;

# Check orders
SELECT order_number, total_amount, status FROM orders;

# Exit psql
\q
```

### **Method 3: Direct SQL Commands (CMD)**
```bash
# Count all users
psql -U postgres -d nutrition_phirst -c "SELECT COUNT(*) FROM users;"

# Show sample products
psql -U postgres -d nutrition_phirst -c "SELECT name, price, sale_price FROM products LIMIT 5;"

# Show all categories
psql -U postgres -d nutrition_phirst -c "SELECT * FROM categories;"

# Check admin user
psql -U postgres -d nutrition_phirst -c "SELECT email, role FROM users WHERE role = 'admin';"
```

### **Method 4: Using pgAdmin (GUI)**
1. Open pgAdmin
2. Connect to your PostgreSQL server
3. Navigate to `nutrition_phirst` database
4. Right-click on tables and select "View/Edit Data"

## 📊 **Common Database Queries**

### **Check User Authentication**
```sql
-- Check if admin user exists
SELECT email, role FROM users WHERE role = 'admin';

-- Check all users
SELECT first_name, last_name, email, role, created_at FROM users;
```

### **Check Products**
```sql
-- All products with categories
SELECT p.name, p.price, p.sale_price, c.name as category 
FROM products p 
LEFT JOIN categories c ON p.category_id = c.id;

-- Featured products
SELECT name, price, is_featured FROM products WHERE is_featured = true;
```

### **Check Orders**
```sql
-- Recent orders
SELECT order_number, total_amount, status, created_at 
FROM orders 
ORDER BY created_at DESC 
LIMIT 10;
```

### **Check Database Schema**
```sql
-- List all tables
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';

-- Check table structure
\d users
\d products
\d categories
```

## 🛠️ **Troubleshooting Commands**

### **Reset Database (if needed)**
```bash
# Drop and recreate database
psql -U postgres -c "DROP DATABASE IF EXISTS nutrition_phirst;"
psql -U postgres -c "CREATE DATABASE nutrition_phirst;"

# Run migrations and seeding
npm run db:migrate
npm run db:seed
```

### **Check Database Connection**
```bash
# Test connection
psql -U postgres -d nutrition_phirst -c "SELECT NOW();"
```

### **Check Environment Variables**
```bash
# From backend directory
node -e "console.log(require('dotenv').config())"
```

## 📋 **Expected Database Content**

After running migrations and seeding, you should have:

### **Tables:**
- `users` - User accounts (admin + sample users)
- `categories` - Product categories
- `products` - Product inventory
- `product_reviews` - Product reviews
- `addresses` - User addresses
- `orders` - Customer orders
- `order_items` - Order line items
- `cart_sessions` - Shopping cart sessions
- `cart_items` - Cart items
- `discount_codes` - Promotional codes
- `order_discounts` - Applied discounts
- `admin_sessions` - Admin login sessions
- `analytics` - Analytics data

### **Sample Data:**
- **1 Admin user**: admin@nutritionphirst.com
- **5+ Sample users**: john@example.com, jane@example.com, etc.
- **6+ Categories**: wellness, skincare, supplements, etc.
- **20+ Products**: Vitamin C Serum, Collagen Peptides, etc.
- **Sample orders**: Test orders for demonstration

## 🚀 **Quick Start Commands**

```bash
# 1. Check if database exists
psql -U postgres -l | grep nutrition_phirst

# 2. Run our inspection script
node check-database.js

# 3. Check specific table
psql -U postgres -d nutrition_phirst -c "SELECT COUNT(*) FROM products;"

# 4. View sample data
psql -U postgres -d nutrition_phirst -c "SELECT name, price FROM products LIMIT 5;"
``` 