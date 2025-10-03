import { query } from '../config/database.js';
import { AppError, catchAsync } from '../middleware/errorHandler.js';

// Get dashboard statistics with comprehensive data
export const getDashboardStats = catchAsync(async (req, res) => {
  try {
    // Get comprehensive sales data
    const salesResult = await query(`
      SELECT 
        COALESCE(SUM(total_amount), 0) as total_sales,
        COUNT(*) as total_orders,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
        COUNT(CASE WHEN status = 'confirmed' THEN 1 END) as confirmed_orders,
        COUNT(CASE WHEN status = 'processing' THEN 1 END) as processing_orders,
        COUNT(CASE WHEN status = 'shipped' THEN 1 END) as shipped_orders,
        COUNT(CASE WHEN status = 'delivered' THEN 1 END) as delivered_orders,
        COUNT(CASE WHEN status = 'cancelled' THEN 1 END) as cancelled_orders,
        AVG(total_amount) as avg_order_value,
        COUNT(CASE WHEN payment_status = 'paid' THEN 1 END) as paid_orders,
        COUNT(CASE WHEN payment_status = 'pending' THEN 1 END) as pending_payments
      FROM orders 
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
    `);

    // Get user statistics
    const userResult = await query(`
      SELECT 
        COUNT(*) as total_users,
        COUNT(CASE WHEN created_at >= CURRENT_DATE - INTERVAL '30 days' THEN 1 END) as new_users,
        COUNT(CASE WHEN created_at >= CURRENT_DATE - INTERVAL '7 days' THEN 1 END) as new_users_week,
        COUNT(CASE WHEN role = 'admin' THEN 1 END) as admin_users,
        COUNT(CASE WHEN email_verified = true THEN 1 END) as verified_users,
        COUNT(CASE WHEN newsletter_subscribed = true THEN 1 END) as newsletter_subscribers
      FROM users 
      WHERE is_active = true
    `);

    // Get product statistics
    const productResult = await query(`
      SELECT 
        COUNT(*) as total_products,
        COUNT(CASE WHEN is_active = true THEN 1 END) as active_products,
        COUNT(CASE WHEN is_featured = true THEN 1 END) as featured_products,
        COUNT(CASE WHEN stock_quantity <= min_stock_alert THEN 1 END) as low_stock_products,
        COUNT(CASE WHEN stock_quantity = 0 THEN 1 END) as out_of_stock_products,
        AVG(price) as avg_product_price,
        SUM(stock_quantity) as total_inventory
      FROM products
    `);

    // Get recent orders with customer details
    const recentOrdersResult = await query(`
      SELECT 
        o.id, o.order_number, o.status, o.total_amount, o.payment_status, o.created_at,
        u.first_name, u.last_name, u.email
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
      LIMIT 10
    `);

    // Get top selling products with revenue
    const topProductsResult = await query(`
      SELECT 
        p.id, p.name, p.price, p.sale_price, p.image_url, p.stock_quantity
      FROM products p
      ORDER BY p.name
      LIMIT 10
    `);

    // Get monthly sales data for chart
    const monthlySalesResult = await query(`
      SELECT 
        DATE_TRUNC('day', created_at) as date,
        SUM(total_amount) as daily_sales,
        COUNT(*) as daily_orders,
        AVG(total_amount) as avg_order_value,
        COUNT(CASE WHEN status = 'delivered' THEN 1 END) as delivered_orders
      FROM orders 
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
      GROUP BY DATE_TRUNC('day', created_at)
      ORDER BY date
    `);

    // Get inventory alerts
    const inventoryAlertsResult = await query(`
      SELECT 
        id, name, stock_quantity, min_stock_alert, price, image_url
      FROM products 
      WHERE stock_quantity <= min_stock_alert AND is_active = true
      ORDER BY stock_quantity ASC
      LIMIT 5
    `);

    // Get revenue by category (if categories exist)
    const categoryRevenueResult = await query(`
      SELECT 
        c.name as category_name,
        COUNT(oi.id) as order_count,
        SUM(oi.total_price) as total_revenue,
        SUM(oi.quantity) as total_quantity
      FROM categories c
      LEFT JOIN products p ON c.id = p.category_id
      LEFT JOIN order_items oi ON p.id = oi.product_id
      LEFT JOIN orders o ON oi.order_id = o.id
      WHERE o.created_at >= CURRENT_DATE - INTERVAL '30 days' AND o.status != 'cancelled'
      GROUP BY c.id, c.name
      ORDER BY total_revenue DESC NULLS LAST
      LIMIT 5
    `);

    const sales = salesResult.rows[0];
    const users = userResult.rows[0];
    const products = productResult.rows[0];
    
    const recentOrders = recentOrdersResult.rows.map(row => ({
      id: row.id,
      orderNumber: row.order_number,
      status: row.status,
      paymentStatus: row.payment_status,
      totalAmount: parseFloat(row.total_amount),
      customerName: row.first_name ? `${row.first_name} ${row.last_name}` : 'Guest',
      customerEmail: row.email,
      createdAt: row.created_at
    }));

    const topProducts = topProductsResult.rows.map(row => ({
      id: row.id,
      name: row.name,
      price: parseFloat(row.price),
      salePrice: row.sale_price ? parseFloat(row.sale_price) : null,
      imageUrl: row.image_url,
      stockQuantity: parseInt(row.stock_quantity)
    }));

    const monthlySales = monthlySalesResult.rows.map(row => ({
      date: row.date,
      dailySales: parseFloat(row.daily_sales),
      dailyOrders: parseInt(row.daily_orders),
      avgOrderValue: parseFloat(row.avg_order_value),
      deliveredOrders: parseInt(row.delivered_orders)
    }));

    const inventoryAlerts = inventoryAlertsResult.rows.map(row => ({
      id: row.id,
      name: row.name,
      stockQuantity: parseInt(row.stock_quantity),
      minStockAlert: parseInt(row.min_stock_alert),
      price: parseFloat(row.price),
      imageUrl: row.image_url
    }));

    const categoryRevenue = categoryRevenueResult.rows.map(row => ({
      categoryName: row.category_name,
      orderCount: parseInt(row.order_count),
      totalRevenue: parseFloat(row.total_revenue),
      totalQuantity: parseInt(row.total_quantity)
    }));

    res.json({
      success: true,
      data: {
        sales: {
          totalSales: parseFloat(sales.total_sales),
          totalOrders: parseInt(sales.total_orders),
          pendingOrders: parseInt(sales.pending_orders),
          confirmedOrders: parseInt(sales.confirmed_orders),
          processingOrders: parseInt(sales.processing_orders),
          shippedOrders: parseInt(sales.shipped_orders),
          deliveredOrders: parseInt(sales.delivered_orders),
          cancelledOrders: parseInt(sales.cancelled_orders),
          avgOrderValue: parseFloat(sales.avg_order_value),
          paidOrders: parseInt(sales.paid_orders),
          pendingPayments: parseInt(sales.pending_payments)
        },
        users: {
          totalUsers: parseInt(users.total_users),
          newUsers: parseInt(users.new_users),
          newUsersWeek: parseInt(users.new_users_week),
          adminUsers: parseInt(users.admin_users),
          verifiedUsers: parseInt(users.verified_users),
          newsletterSubscribers: parseInt(users.newsletter_subscribers)
        },
        products: {
          totalProducts: parseInt(products.total_products),
          activeProducts: parseInt(products.active_products),
          featuredProducts: parseInt(products.featured_products),
          lowStockProducts: parseInt(products.low_stock_products),
          outOfStockProducts: parseInt(products.out_of_stock_products),
          avgProductPrice: parseFloat(products.avg_product_price),
          totalInventory: parseInt(products.total_inventory)
        },
        recentOrders,
        topProducts,
        monthlySales,
        inventoryAlerts,
        categoryRevenue
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    throw new AppError('Failed to fetch dashboard statistics', 500);
  }
});

// Get all users with advanced filtering and pagination
export const getAllUsers = catchAsync(async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      search, 
      role, 
      isActive, 
      emailVerified,
      sortBy = 'created_at',
      sortOrder = 'DESC'
    } = req.query;

    const offset = (page - 1) * limit;
    const params = [];
    let paramCount = 0;

    let whereClause = 'WHERE 1=1';

    if (search) {
      paramCount++;
      whereClause += ` AND (first_name ILIKE $${paramCount} OR last_name ILIKE $${paramCount} OR email ILIKE $${paramCount})`;
      params.push(`%${search}%`);
    }

    if (role) {
      paramCount++;
      whereClause += ` AND role = $${paramCount}`;
      params.push(role);
    }

    if (isActive !== undefined) {
      paramCount++;
      whereClause += ` AND is_active = $${paramCount}`;
      params.push(isActive === 'true');
    }

    if (emailVerified !== undefined) {
      paramCount++;
      whereClause += ` AND email_verified = $${paramCount}`;
      params.push(emailVerified === 'true');
    }

    // Validate sort parameters
    const allowedSortFields = ['created_at', 'first_name', 'last_name', 'email', 'role'];
    const allowedSortOrders = ['ASC', 'DESC'];
    
    const finalSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'created_at';
    const finalSortOrder = allowedSortOrders.includes(sortOrder.toUpperCase()) ? sortOrder.toUpperCase() : 'DESC';

    // Get total count
    const countQuery = `SELECT COUNT(*) FROM users ${whereClause}`;
    const countResult = await query(countQuery, params);
    const totalCount = parseInt(countResult.rows[0].count);

    // Get users with additional statistics
    const usersQuery = `
      SELECT 
        u.id, u.first_name, u.last_name, u.email, u.role, u.is_active, 
        u.email_verified, u.newsletter_subscribed, u.created_at,
        COUNT(o.id) as total_orders,
        COALESCE(SUM(o.total_amount), 0) as total_spent
      FROM users u
      LEFT JOIN orders o ON u.id = o.user_id
      ${whereClause}
      GROUP BY u.id, u.first_name, u.last_name, u.email, u.role, u.is_active, 
               u.email_verified, u.newsletter_subscribed, u.created_at
      ORDER BY u.${finalSortBy} ${finalSortOrder}
      LIMIT $${paramCount + 1} OFFSET $${paramCount + 2}
    `;
    
    params.push(parseInt(limit), offset);
    const usersResult = await query(usersQuery, params);

    const users = usersResult.rows.map(row => ({
      id: row.id,
      firstName: row.first_name,
      lastName: row.last_name,
      email: row.email,
      role: row.role,
      isActive: row.is_active,
      emailVerified: row.email_verified,
      newsletterSubscribed: row.newsletter_subscribed,
      createdAt: row.created_at,
      totalOrders: parseInt(row.total_orders),
      totalSpent: parseFloat(row.total_spent)
    }));

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          totalCount,
          totalPages: Math.ceil(totalCount / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all users error:', error);
    throw new AppError('Failed to fetch users', 500);
  }
});

// Update user with validation
export const updateUser = catchAsync(async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      firstName, 
      lastName, 
      email, 
      role, 
      isActive, 
      emailVerified, 
      newsletterSubscribed 
    } = req.body;

    // Validate input
    if (email && !email.includes('@')) {
      throw new AppError('Invalid email format', 400);
    }

    if (role && !['admin', 'customer'].includes(role)) {
      throw new AppError('Invalid role. Must be admin or customer', 400);
    }

    // Check if user exists
    const existingUser = await query(
      'SELECT id, role FROM users WHERE id = $1',
      [id]
    );

    if (existingUser.rows.length === 0) {
      throw new AppError('User not found', 404);
    }

    // Check if email is already taken by another user
    if (email) {
      const emailExists = await query(
        'SELECT id FROM users WHERE email = $1 AND id != $2',
        [email, id]
      );

      if (emailExists.rows.length > 0) {
        throw new AppError('Email is already taken', 409);
      }
    }

    // Prevent changing the last admin to customer
    if (role === 'customer' && existingUser.rows[0].role === 'admin') {
      const adminCount = await query(
        'SELECT COUNT(*) FROM users WHERE role = $1',
        ['admin']
      );

      if (parseInt(adminCount.rows[0].count) <= 1) {
        throw new AppError('Cannot change the last admin to customer', 400);
      }
    }

    const result = await query(
      `UPDATE users SET
        first_name = COALESCE($1, first_name),
        last_name = COALESCE($2, last_name),
        email = COALESCE($3, email),
        role = COALESCE($4, role),
        is_active = COALESCE($5, is_active),
        email_verified = COALESCE($6, email_verified),
        newsletter_subscribed = COALESCE($7, newsletter_subscribed),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $8
      RETURNING *`,
      [firstName, lastName, email, role, isActive, emailVerified, newsletterSubscribed, id]
    );

    const user = result.rows[0];

    res.json({
      success: true,
      message: 'User updated successfully',
      data: {
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        email: user.email,
        role: user.role,
        isActive: user.is_active,
        emailVerified: user.email_verified,
        newsletterSubscribed: user.newsletter_subscribed
      }
    });
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    console.error('Update user error:', error);
    throw new AppError('Failed to update user', 500);
  }
});

// Delete user with safety checks
export const deleteUser = catchAsync(async (req, res) => {
  try {
    const { id } = req.params;

    // Check if user exists
    const existingUser = await query(
      'SELECT id, role, email FROM users WHERE id = $1',
      [id]
    );

    if (existingUser.rows.length === 0) {
      throw new AppError('User not found', 404);
    }

    const user = existingUser.rows[0];

    // Prevent deleting the last admin
    if (user.role === 'admin') {
      const adminCount = await query(
        'SELECT COUNT(*) FROM users WHERE role = $1',
        ['admin']
      );

      if (parseInt(adminCount.rows[0].count) <= 1) {
        throw new AppError('Cannot delete the last admin user', 400);
      }
    }

    // Check if user has orders
    const orderCount = await query(
      'SELECT COUNT(*) FROM orders WHERE user_id = $1',
      [id]
    );

    if (parseInt(orderCount.rows[0].count) > 0) {
      throw new AppError('Cannot delete user with existing orders. Consider deactivating instead.', 400);
    }

    // Delete user (this will cascade to related records)
    await query('DELETE FROM users WHERE id = $1', [id]);

    res.json({
      success: true,
      message: `User ${user.email} deleted successfully`
    });
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    console.error('Delete user error:', error);
    throw new AppError('Failed to delete user', 500);
  }
});

// Get admin profile
export const getAdminProfile = catchAsync(async (req, res) => {
  try {
    const result = await query(
      `SELECT id, first_name, last_name, email, role, created_at
       FROM users WHERE id = $1`,
      [req.adminUser.id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Admin user not found', 404);
    }

    const user = result.rows[0];

    res.json({
      success: true,
      data: {
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        email: user.email,
        role: user.role,
        createdAt: user.created_at
      }
    });
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    console.error('Get admin profile error:', error);
    throw new AppError('Failed to fetch admin profile', 500);
  }
});

// Get comprehensive analytics data
export const getAnalytics = catchAsync(async (req, res) => {
  try {
    const { period = '30', type = 'all' } = req.query; // days

    let analyticsData = {};

    if (type === 'all' || type === 'sales') {
      // Get sales analytics
      const salesResult = await query(`
        SELECT 
          DATE_TRUNC('day', created_at) as date,
          SUM(total_amount) as daily_sales,
          COUNT(*) as daily_orders,
          AVG(total_amount) as avg_order_value,
          COUNT(CASE WHEN status = 'delivered' THEN 1 END) as delivered_orders,
          COUNT(CASE WHEN payment_status = 'paid' THEN 1 END) as paid_orders
        FROM orders 
        WHERE created_at >= CURRENT_DATE - INTERVAL '${period} days'
        GROUP BY DATE_TRUNC('day', created_at)
        ORDER BY date
      `);

      analyticsData.sales = salesResult.rows.map(row => ({
        date: row.date,
        dailySales: parseFloat(row.daily_sales),
        dailyOrders: parseInt(row.daily_orders),
        avgOrderValue: parseFloat(row.avg_order_value),
        deliveredOrders: parseInt(row.delivered_orders),
        paidOrders: parseInt(row.paid_orders)
      }));
    }

    if (type === 'all' || type === 'products') {
      // Get top products
      const topProductsResult = await query(`
        SELECT 
          p.id, p.name, p.price, p.sale_price, p.image_url, p.stock_quantity,
          COUNT(oi.id) as order_count,
          SUM(oi.quantity) as total_quantity,
          SUM(oi.total_price) as total_revenue,
          AVG(oi.unit_price) as avg_unit_price
        FROM products p
        LEFT JOIN order_items oi ON p.id = oi.product_id
        LEFT JOIN orders o ON oi.order_id = o.id
        WHERE o.created_at >= CURRENT_DATE - INTERVAL '${period} days' AND o.status != 'cancelled'
        GROUP BY p.id, p.name, p.price, p.sale_price, p.image_url, p.stock_quantity
        ORDER BY total_revenue DESC NULLS LAST
        LIMIT 10
      `);

      analyticsData.topProducts = topProductsResult.rows.map(row => ({
        id: row.id,
        name: row.name,
        price: parseFloat(row.price),
        salePrice: row.sale_price ? parseFloat(row.sale_price) : null,
        imageUrl: row.image_url,
        stockQuantity: parseInt(row.stock_quantity),
        orderCount: parseInt(row.order_count),
        totalQuantity: parseInt(row.total_quantity),
        totalRevenue: parseFloat(row.total_revenue),
        avgUnitPrice: parseFloat(row.avg_unit_price)
      }));
    }

    if (type === 'all' || type === 'users') {
      // Get user registration trends
      const userTrendsResult = await query(`
        SELECT 
          DATE_TRUNC('day', created_at) as date,
          COUNT(*) as new_users,
          COUNT(CASE WHEN role = 'customer' THEN 1 END) as new_customers,
          COUNT(CASE WHEN email_verified = true THEN 1 END) as verified_users
        FROM users 
        WHERE created_at >= CURRENT_DATE - INTERVAL '${period} days'
        GROUP BY DATE_TRUNC('day', created_at)
        ORDER BY date
      `);

      analyticsData.userTrends = userTrendsResult.rows.map(row => ({
        date: row.date,
        newUsers: parseInt(row.new_users),
        newCustomers: parseInt(row.new_customers),
        verifiedUsers: parseInt(row.verified_users)
      }));
    }

    if (type === 'all' || type === 'categories') {
      // Get revenue by category
      const categoryRevenueResult = await query(`
        SELECT 
          c.name as category_name,
          COUNT(oi.id) as order_count,
          SUM(oi.total_price) as total_revenue,
          SUM(oi.quantity) as total_quantity,
          AVG(oi.unit_price) as avg_unit_price
        FROM categories c
        LEFT JOIN products p ON c.id = p.category_id
        LEFT JOIN order_items oi ON p.id = oi.product_id
        LEFT JOIN orders o ON oi.order_id = o.id
        WHERE o.created_at >= CURRENT_DATE - INTERVAL '${period} days' AND o.status != 'cancelled'
        GROUP BY c.id, c.name
        ORDER BY total_revenue DESC NULLS LAST
      `);

      analyticsData.categoryRevenue = categoryRevenueResult.rows.map(row => ({
        categoryName: row.category_name,
        orderCount: parseInt(row.order_count),
        totalRevenue: parseFloat(row.total_revenue),
        totalQuantity: parseInt(row.total_quantity),
        avgUnitPrice: parseFloat(row.avg_unit_price)
      }));
    }

    res.json({
      success: true,
      data: analyticsData
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    throw new AppError('Failed to fetch analytics data', 500);
  }
}); 