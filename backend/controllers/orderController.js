import { query, runTransaction } from '../config/database.js';

// Create new order
export const createOrder = async (req, res) => {
  try {
    const {
      items,
      shippingAddress,
      billingAddress,
      paymentMethod,
      discountCode,
      notes
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one item'
      });
    }

    // Validate items and calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const productResult = await query(
        'SELECT id, name, price, stock_quantity FROM products WHERE id = $1 AND is_active = true',
        [item.productId]
      );

      if (productResult.rows.length === 0) {
        return res.status(400).json({
          success: false,
          message: `Product with ID ${item.productId} not found`
        });
      }

      const product = productResult.rows[0];

      if (product.stock_quantity < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}`
        });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        productId: product.id,
        productName: product.name,
        productSku: product.sku,
        quantity: item.quantity,
        unitPrice: product.price,
        totalPrice: itemTotal
      });
    }

    // Calculate shipping and tax
    const shippingAmount = shippingAddress ? 4.99 : 0;
    const taxAmount = subtotal * 0.08; // 8% tax rate
    const discountAmount = 0; // Will be calculated if discount code is valid

    let totalAmount = subtotal + shippingAmount + taxAmount - discountAmount;

    // Validate discount code if provided
    if (discountCode) {
      const discountResult = await query(
        `SELECT * FROM discount_codes 
         WHERE code = $1 AND is_active = true 
         AND (valid_from IS NULL OR valid_from <= NOW())
         AND (valid_until IS NULL OR valid_until >= NOW())
         AND (usage_limit IS NULL OR used_count < usage_limit)`,
        [discountCode]
      );

      if (discountResult.rows.length > 0) {
        const discount = discountResult.rows[0];
        
        if (subtotal >= (discount.minimum_order_amount || 0)) {
          let discountValue = 0;
          
          if (discount.discount_type === 'percentage') {
            discountValue = subtotal * (discount.discount_value / 100);
          } else {
            discountValue = discount.discount_value;
          }

          if (discount.maximum_discount_amount) {
            discountValue = Math.min(discountValue, discount.maximum_discount_amount);
          }

          discountAmount = discountValue;
          totalAmount = subtotal + shippingAmount + taxAmount - discountAmount;
        }
      }
    }

    // Create order using transaction
    const orderData = await runTransaction(async (client) => {
      // Generate order number
      const orderNumberResult = await client.query('SELECT generate_order_number()');
      const orderNumber = orderNumberResult.rows[0].generate_order_number;

      // Create order
      const orderResult = await client.query(
        `INSERT INTO orders (
          order_number, user_id, guest_email, subtotal, tax_amount, 
          shipping_amount, discount_amount, total_amount, payment_method, notes
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING *`,
        [
          orderNumber,
          req.user?.id || null,
          req.user ? null : req.body.guestEmail,
          subtotal,
          taxAmount,
          shippingAmount,
          discountAmount,
          totalAmount,
          paymentMethod,
          notes
        ]
      );

      const order = orderResult.rows[0];

      // Create shipping address if provided
      let shippingAddressId = null;
      if (shippingAddress) {
        const addressResult = await client.query(
          `INSERT INTO addresses (
            user_id, address_type, first_name, last_name, company,
            address_line1, address_line2, city, state, postal_code, country, phone
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
          RETURNING id`,
          [
            req.user?.id || null,
            'shipping',
            shippingAddress.firstName,
            shippingAddress.lastName,
            shippingAddress.company,
            shippingAddress.addressLine1,
            shippingAddress.addressLine2,
            shippingAddress.city,
            shippingAddress.state,
            shippingAddress.postalCode,
            shippingAddress.country || 'United States',
            shippingAddress.phone
          ]
        );
        shippingAddressId = addressResult.rows[0].id;

        // Update order with shipping address
        await client.query(
          'UPDATE orders SET shipping_address_id = $1 WHERE id = $2',
          [shippingAddressId, order.id]
        );
      }

      // Create billing address if different from shipping
      let billingAddressId = null;
      if (billingAddress && JSON.stringify(billingAddress) !== JSON.stringify(shippingAddress)) {
        const addressResult = await client.query(
          `INSERT INTO addresses (
            user_id, address_type, first_name, last_name, company,
            address_line1, address_line2, city, state, postal_code, country, phone
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
          RETURNING id`,
          [
            req.user?.id || null,
            'billing',
            billingAddress.firstName,
            billingAddress.lastName,
            billingAddress.company,
            billingAddress.addressLine1,
            billingAddress.addressLine2,
            billingAddress.city,
            billingAddress.state,
            billingAddress.postalCode,
            billingAddress.country || 'United States',
            billingAddress.phone
          ]
        );
        billingAddressId = addressResult.rows[0].id;

        // Update order with billing address
        await client.query(
          'UPDATE orders SET billing_address_id = $1 WHERE id = $2',
          [billingAddressId, order.id]
        );
      } else if (shippingAddressId) {
        // Use shipping address as billing address
        await client.query(
          'UPDATE orders SET billing_address_id = $1 WHERE id = $2',
          [shippingAddressId, order.id]
        );
      }

      // Create order items
      for (const item of orderItems) {
        await client.query(
          `INSERT INTO order_items (
            order_id, product_id, product_name, product_sku, 
            quantity, unit_price, total_price
          ) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [
            order.id,
            item.productId,
            item.productName,
            item.productSku,
            item.quantity,
            item.unitPrice,
            item.totalPrice
          ]
        );

        // Update product stock
        await client.query(
          'UPDATE products SET stock_quantity = stock_quantity - $1 WHERE id = $2',
          [item.quantity, item.productId]
        );
      }

      // Record discount usage if applicable
      if (discountCode && discountAmount > 0) {
        const discountResult = await client.query(
          'SELECT id FROM discount_codes WHERE code = $1',
          [discountCode]
        );

        if (discountResult.rows.length > 0) {
          await client.query(
            'INSERT INTO order_discounts (order_id, discount_code_id, discount_amount) VALUES ($1, $2, $3)',
            [order.id, discountResult.rows[0].id, discountAmount]
          );

          await client.query(
            'UPDATE discount_codes SET used_count = used_count + 1 WHERE id = $1',
            [discountResult.rows[0].id]
          );
        }
      }

      return order;
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: {
        orderId: orderData.id,
        orderNumber: orderData.order_number,
        totalAmount: parseFloat(orderData.total_amount)
      }
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get user orders
export const getUserOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const result = await query(
      `SELECT 
        o.id, o.order_number, o.status, o.total_amount, o.created_at,
        COUNT(oi.id) as item_count
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      WHERE o.user_id = $1
      GROUP BY o.id, o.order_number, o.status, o.total_amount, o.created_at
      ORDER BY o.created_at DESC
      LIMIT $2 OFFSET $3`,
      [req.user.id, parseInt(limit), offset]
    );

    const orders = result.rows.map(row => ({
      id: row.id,
      orderNumber: row.order_number,
      status: row.status,
      totalAmount: parseFloat(row.total_amount),
      itemCount: parseInt(row.item_count),
      createdAt: row.created_at
    }));

    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    console.error('Get user orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get order details
export const getOrderDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const orderResult = await query(
      `SELECT 
        o.*,
        sa.first_name as shipping_first_name,
        sa.last_name as shipping_last_name,
        sa.company as shipping_company,
        sa.address_line1 as shipping_address_line1,
        sa.address_line2 as shipping_address_line2,
        sa.city as shipping_city,
        sa.state as shipping_state,
        sa.postal_code as shipping_postal_code,
        sa.country as shipping_country,
        sa.phone as shipping_phone,
        ba.first_name as billing_first_name,
        ba.last_name as billing_last_name,
        ba.company as billing_company,
        ba.address_line1 as billing_address_line1,
        ba.address_line2 as billing_address_line2,
        ba.city as billing_city,
        ba.state as billing_state,
        ba.postal_code as billing_postal_code,
        ba.country as billing_country,
        ba.phone as billing_phone
      FROM orders o
      LEFT JOIN addresses sa ON o.shipping_address_id = sa.id
      LEFT JOIN addresses ba ON o.billing_address_id = ba.id
      WHERE o.id = $1 AND (o.user_id = $2 OR $2 IS NULL)`,
      [id, req.user?.id]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    const order = orderResult.rows[0];

    // Get order items
    const itemsResult = await query(
      `SELECT 
        oi.id, oi.product_id, oi.product_name, oi.product_sku,
        oi.quantity, oi.unit_price, oi.total_price,
        p.image_url
      FROM order_items oi
      LEFT JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = $1`,
      [order.id]
    );

    const items = itemsResult.rows.map(row => ({
      id: row.id,
      productId: row.product_id,
      productName: row.product_name,
      productSku: row.product_sku,
      quantity: row.quantity,
      unitPrice: parseFloat(row.unit_price),
      totalPrice: parseFloat(row.total_price),
      imageUrl: row.image_url
    }));

    res.json({
      success: true,
      data: {
        id: order.id,
        orderNumber: order.order_number,
        status: order.status,
        paymentStatus: order.payment_status,
        subtotal: parseFloat(order.subtotal),
        taxAmount: parseFloat(order.tax_amount),
        shippingAmount: parseFloat(order.shipping_amount),
        discountAmount: parseFloat(order.discount_amount),
        totalAmount: parseFloat(order.total_amount),
        paymentMethod: order.payment_method,
        trackingNumber: order.tracking_number,
        notes: order.notes,
        createdAt: order.created_at,
        shippedAt: order.shipped_at,
        deliveredAt: order.delivered_at,
        shippingAddress: order.shipping_address_id ? {
          firstName: order.shipping_first_name,
          lastName: order.shipping_last_name,
          company: order.shipping_company,
          addressLine1: order.shipping_address_line1,
          addressLine2: order.shipping_address_line2,
          city: order.shipping_city,
          state: order.shipping_state,
          postalCode: order.shipping_postal_code,
          country: order.shipping_country,
          phone: order.shipping_phone
        } : null,
        billingAddress: order.billing_address_id ? {
          firstName: order.billing_first_name,
          lastName: order.billing_last_name,
          company: order.billing_company,
          addressLine1: order.billing_address_line1,
          addressLine2: order.billing_address_line2,
          city: order.billing_city,
          state: order.billing_state,
          postalCode: order.billing_postal_code,
          country: order.billing_country,
          phone: order.billing_phone
        } : null,
        items
      }
    });
  } catch (error) {
    console.error('Get order details error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Admin: Get all orders
export const getAllOrders = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, search } = req.query;
    const offset = (page - 1) * limit;
    const params = [];
    let paramCount = 0;

    let whereClause = 'WHERE 1=1';

    if (status) {
      paramCount++;
      whereClause += ` AND o.status = $${paramCount}`;
      params.push(status);
    }

    if (search) {
      paramCount++;
      whereClause += ` AND (o.order_number ILIKE $${paramCount} OR u.email ILIKE $${paramCount})`;
      params.push(`%${search}%`);
    }

    // Get total count
    const countQuery = `
      SELECT COUNT(*) 
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      ${whereClause}
    `;
    const countResult = await query(countQuery, params);
    const totalCount = parseInt(countResult.rows[0].count);

    // Get orders
    const ordersQuery = `
      SELECT 
        o.id, o.order_number, o.status, o.total_amount, o.created_at,
        u.first_name, u.last_name, u.email,
        COUNT(oi.id) as item_count
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      LEFT JOIN order_items oi ON o.id = oi.order_id
      ${whereClause}
      GROUP BY o.id, o.order_number, o.status, o.total_amount, o.created_at,
               u.first_name, u.last_name, u.email
      ORDER BY o.created_at DESC
      LIMIT $${paramCount + 1} OFFSET $${paramCount + 2}
    `;
    
    params.push(parseInt(limit), offset);
    const ordersResult = await query(ordersQuery, params);

    const orders = ordersResult.rows.map(row => ({
      id: row.id,
      orderNumber: row.order_number,
      status: row.status,
      totalAmount: parseFloat(row.total_amount),
      itemCount: parseInt(row.item_count),
      customerName: row.first_name ? `${row.first_name} ${row.last_name}` : 'Guest',
      customerEmail: row.email,
      createdAt: row.created_at
    }));

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          totalCount,
          totalPages: Math.ceil(totalCount / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Admin: Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, trackingNumber } = req.body;

    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status'
      });
    }

    const result = await query(
      `UPDATE orders 
       SET status = $1, 
           tracking_number = COALESCE($2, tracking_number),
           shipped_at = CASE WHEN $1 = 'shipped' AND shipped_at IS NULL THEN NOW() ELSE shipped_at END,
           delivered_at = CASE WHEN $1 = 'delivered' AND delivered_at IS NULL THEN NOW() ELSE delivered_at END,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING *`,
      [status, trackingNumber, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    const order = result.rows[0];

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: {
        id: order.id,
        orderNumber: order.order_number,
        status: order.status,
        trackingNumber: order.tracking_number
      }
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
}; 