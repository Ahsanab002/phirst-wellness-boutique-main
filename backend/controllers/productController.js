import { query } from '../config/database.js';

// Get all products with filtering and pagination
export const getProducts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      search,
      minPrice,
      maxPrice,
      sortBy = 'created_at',
      sortOrder = 'DESC',
      featured,
      active
    } = req.query;

    const offset = (page - 1) * limit;
    const params = [];
    let paramCount = 0;

    // Build WHERE clause
    let whereClause = 'WHERE 1=1';

    if (category) {
      paramCount++;
      whereClause += ` AND c.slug = $${paramCount}`;
      params.push(category);
    }

    if (search) {
      paramCount++;
      whereClause += ` AND (p.name ILIKE $${paramCount} OR p.description ILIKE $${paramCount})`;
      params.push(`%${search}%`);
    }

    if (minPrice) {
      paramCount++;
      whereClause += ` AND p.price >= $${paramCount}`;
      params.push(parseFloat(minPrice));
    }

    if (maxPrice) {
      paramCount++;
      whereClause += ` AND p.price <= $${paramCount}`;
      params.push(parseFloat(maxPrice));
    }

    if (featured !== undefined) {
      paramCount++;
      whereClause += ` AND p.is_featured = $${paramCount}`;
      params.push(featured === 'true');
    }

    // Only filter by active if explicitly requested
    if (active !== undefined) {
      paramCount++;
      whereClause += ` AND p.is_active = $${paramCount}`;
      params.push(active === 'true');
    }

    // Validate sort parameters
    const allowedSortFields = ['name', 'price', 'rating', 'created_at', 'review_count'];
    const allowedSortOrders = ['ASC', 'DESC'];
    
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'created_at';
    const sortDirection = allowedSortOrders.includes(sortOrder.toUpperCase()) ? sortOrder.toUpperCase() : 'DESC';

    // Get total count
    const countQuery = `
      SELECT COUNT(*) 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      ${whereClause}
    `;
    const countResult = await query(countQuery, params);
    const totalCount = parseInt(countResult.rows[0].count);

    // Get products
    const productsQuery = `
      SELECT 
        p.id,
        p.name,
        p.slug,
        p.description,
        p.short_description,
        p.price,
        p.sale_price,
        p.image_url,
        p.gallery_images,
        p.badge,
        p.rating,
        p.review_count,
        p.stock_quantity,
        p.is_featured,
        p.is_active,
        c.id as category_id,
        c.name as category_name,
        c.slug as category_slug,
        p.created_at
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      ${whereClause}
      ORDER BY p.${sortField} ${sortDirection}
      LIMIT $${paramCount + 1} OFFSET $${paramCount + 2}
    `;
    
    params.push(parseInt(limit), offset);
    const productsResult = await query(productsQuery, params);

    const products = productsResult.rows.map(row => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      description: row.description,
      shortDescription: row.short_description,
      price: parseFloat(row.price),
      salePrice: row.sale_price ? parseFloat(row.sale_price) : null,
      imageUrl: row.image_url || null,
      galleryImages: row.gallery_images || [],
      badge: row.badge,
      rating: parseFloat(row.rating),
      reviewCount: parseInt(row.review_count),
      stockQuantity: parseInt(row.stock_quantity),
      isFeatured: row.is_featured,
      isActive: row.is_active,
      category: row.category_id ? {
        id: row.category_id,
        name: row.category_name,
        slug: row.category_slug
      } : null,
      createdAt: row.created_at
    }));

    res.json({
      success: true,
      data: {
        products,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          totalCount,
          totalPages: Math.ceil(totalCount / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get single product by ID or slug
export const getProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    let productQuery;
    let params;

    if (isUUID) {
      productQuery = `
        SELECT 
          p.*,
          c.id as category_id,
          c.name as category_name,
          c.slug as category_slug
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.id = $1 AND p.is_active = true
      `;
      params = [id];
    } else {
      productQuery = `
        SELECT 
          p.*,
          c.id as category_id,
          c.name as category_name,
          c.slug as category_slug
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.slug = $1 AND p.is_active = true
      `;
      params = [id];
    }

    const result = await query(productQuery, params);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const product = result.rows[0];

    // Get related products
    const relatedQuery = `
      SELECT id, name, slug, price, image_url, rating, review_count
      FROM products
      WHERE category_id = $1 AND id != $2 AND is_active = true
      ORDER BY rating DESC, review_count DESC
      LIMIT 4
    `;
    const relatedResult = await query(relatedQuery, [product.category_id, product.id]);

    const relatedProducts = relatedResult.rows.map(row => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      price: parseFloat(row.price),
      imageUrl: row.image_url || null,
      rating: parseFloat(row.rating),
      reviewCount: parseInt(row.review_count)
    }));

    res.json({
      success: true,
      data: {
        id: product.id,
        name: product.name,
        slug: product.slug,
        description: product.description,
        shortDescription: product.short_description,
        price: parseFloat(product.price),
        salePrice: product.sale_price ? parseFloat(product.sale_price) : null,
        imageUrl: product.image_url || null,
        galleryImages: product.gallery_images || [],
        badge: product.badge,
        rating: parseFloat(product.rating),
        reviewCount: parseInt(product.review_count),
        stockQuantity: parseInt(product.stock_quantity),
        weight: product.weight ? parseFloat(product.weight) : null,
        dimensions: product.dimensions,
        category: product.category_id ? {
          id: product.category_id,
          name: product.category_name,
          slug: product.category_slug
        } : null,
        createdAt: product.created_at,
        relatedProducts
      }
    });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Create new product (admin only)
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      shortDescription,
      price,
      salePrice,
      categoryId,
      imageUrl,
      galleryImages,
      badge,
      stockQuantity,
      weight,
      dimensions,
      isFeatured,
      isActive,
      metaTitle,
      metaDescription
    } = req.body;

    // Validate required fields
    if (!name || !price) {
      return res.status(400).json({
        success: false,
        message: 'Name and price are required'
      });
    }

    // Generate slug from name
    const slug = name.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    // Check if slug already exists
    const existingProduct = await query(
      'SELECT id FROM products WHERE slug = $1',
      [slug]
    );

    if (existingProduct.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'A product with this name already exists'
      });
    }

    const result = await query(
      `INSERT INTO products (
        name, slug, description, short_description, price, sale_price,
        category_id, image_url, gallery_images, badge, stock_quantity,
        weight, dimensions, is_featured, is_active, meta_title, meta_description
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
      RETURNING *`,
      [
        name, slug, description, shortDescription, price, salePrice,
        categoryId, imageUrl, galleryImages, badge, stockQuantity,
        weight, dimensions, isFeatured, isActive, metaTitle, metaDescription
      ]
    );

    const product = result.rows[0];

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: {
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: parseFloat(product.price)
      }
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Update product (admin only)
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      shortDescription,
      price,
      salePrice,
      categoryId,
      imageUrl,
      galleryImages,
      badge,
      stockQuantity,
      weight,
      dimensions,
      isFeatured,
      isActive,
      metaTitle,
      metaDescription
    } = req.body;

    // Check if product exists
    const existingProduct = await query(
      'SELECT id, name, slug FROM products WHERE id = $1',
      [id]
    );

    if (existingProduct.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Generate new slug if name changed
    let slug = existingProduct.rows[0].slug;
    if (name && name !== existingProduct.rows[0].name) {
      slug = name.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      // Check if new slug already exists
      const slugExists = await query(
        'SELECT id FROM products WHERE slug = $1 AND id != $2',
        [slug, id]
      );

      if (slugExists.rows.length > 0) {
        return res.status(409).json({
          success: false,
          message: 'A product with this name already exists'
        });
      }
    }

    const result = await query(
      `UPDATE products SET
        name = COALESCE($1, name),
        slug = COALESCE($2, slug),
        description = COALESCE($3, description),
        short_description = COALESCE($4, short_description),
        price = COALESCE($5, price),
        sale_price = COALESCE($6, sale_price),
        category_id = COALESCE($7, category_id),
        image_url = COALESCE($8, image_url),
        gallery_images = COALESCE($9, gallery_images),
        badge = COALESCE($10, badge),
        stock_quantity = COALESCE($11, stock_quantity),
        weight = COALESCE($12, weight),
        dimensions = COALESCE($13, dimensions),
        is_featured = COALESCE($14, is_featured),
        is_active = COALESCE($15, is_active),
        meta_title = COALESCE($16, meta_title),
        meta_description = COALESCE($17, meta_description),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $18
      RETURNING *`,
      [
        name, slug, description, shortDescription, price, salePrice,
        categoryId, imageUrl, galleryImages, badge, stockQuantity,
        weight, dimensions, isFeatured, isActive, metaTitle, metaDescription, id
      ]
    );

    const product = result.rows[0];

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: {
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: parseFloat(product.price)
      }
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Delete product (admin only)
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if product exists
    const existingProduct = await query(
      'SELECT id, name FROM products WHERE id = $1',
      [id]
    );

    if (existingProduct.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Delete product
    await query('DELETE FROM products WHERE id = $1', [id]);

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get categories
export const getCategories = async (req, res) => {
  try {
    const result = await query(
      'SELECT id, name, slug, description, image_url, sort_order FROM categories WHERE is_active = true ORDER BY sort_order, name'
    );

    const categories = result.rows.map(row => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      description: row.description,
      imageUrl: row.image_url,
      sortOrder: row.sort_order
    }));

    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get featured products
export const getFeaturedProducts = async (req, res) => {
  try {
    const { limit = 6 } = req.query;

    const result = await query(
      `SELECT 
        p.id, p.name, p.slug, p.price, p.sale_price, p.image_url,
        p.badge, p.rating, p.review_count, c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.is_featured = true AND p.is_active = true
      ORDER BY p.created_at DESC
      LIMIT $1`,
      [parseInt(limit)]
    );

    const products = result.rows.map(row => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      price: parseFloat(row.price),
      salePrice: row.sale_price ? parseFloat(row.sale_price) : null,
      imageUrl: row.image_url || null,
      badge: row.badge,
      rating: parseFloat(row.rating),
      reviewCount: parseInt(row.review_count),
      categoryName: row.category_name
    }));

    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Get featured products error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
}; 