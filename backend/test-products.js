import pg from 'pg';

const { Pool } = pg;

// Hardcode connection to bypass env issues
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'nutrition_phirst',
  user: 'postgres',
  password: 'Ebraheem03',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

async function testProducts() {
  try {
    console.log('🛍️ Testing Products Database Query...\n');

    // Test connection
    console.log('1️⃣ Testing connection...');
    const result = await pool.query('SELECT NOW() as current_time');
    console.log('✅ Connected at:', result.rows[0].current_time);

    // Check products directly
    console.log('\n2️⃣ Checking products in database...');
    const productsResult = await pool.query('SELECT id, name, price, is_active FROM products ORDER BY name');
    
    console.log('📦 Products found:', productsResult.rows.length);
    productsResult.rows.forEach(product => {
      console.log(`   - ${product.name} - $${product.price} (Active: ${product.is_active})`);
    });

    // Test the exact query from productController
    console.log('\n3️⃣ Testing product controller query...');
    const controllerQuery = `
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
      WHERE p.is_active = true
      ORDER BY p.created_at DESC
      LIMIT 20 OFFSET 0
    `;
    
    const controllerResult = await pool.query(controllerQuery);
    console.log('🎯 Controller query result:', controllerResult.rows.length, 'products');
    
    if (controllerResult.rows.length > 0) {
      const firstProduct = controllerResult.rows[0];
      console.log('   First product:', {
        id: firstProduct.id,
        name: firstProduct.name,
        price: firstProduct.price,
        isActive: firstProduct.is_active
      });
    }

    // Check if products are active
    console.log('\n4️⃣ Checking product status...');
    const statusResult = await pool.query('SELECT is_active, COUNT(*) FROM products GROUP BY is_active');
    statusResult.rows.forEach(row => {
      console.log(`   - Active: ${row.is_active}, Count: ${row.count}`);
    });

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.error('Full error:', error);
  } finally {
    await pool.end();
  }
}

testProducts(); 