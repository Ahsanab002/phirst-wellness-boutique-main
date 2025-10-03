import { query } from './config/database.js';

async function testProducts() {
  try {
    console.log('🧪 Simple Product Test...\n');

    // Test 1: Check all products
    console.log('1️⃣ Testing all products...');
    const allProducts = await query('SELECT * FROM products');
    console.log(`Found ${allProducts.rows.length} products in database`);
    
    if (allProducts.rows.length > 0) {
      console.log('First product:', allProducts.rows[0].name);
      console.log('Is active:', allProducts.rows[0].is_active);
    }

    // Test 2: Check active products only
    console.log('\n2️⃣ Testing active products...');
    const activeProducts = await query('SELECT * FROM products WHERE is_active = true');
    console.log(`Found ${activeProducts.rows.length} active products`);
    
    if (activeProducts.rows.length > 0) {
      console.log('First active product:', activeProducts.rows[0].name);
    }

    // Test 3: Check the exact query from controller
    console.log('\n3️⃣ Testing controller query...');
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
      WHERE 1=1
      ORDER BY p.created_at DESC
      LIMIT 12 OFFSET 0
    `;
    
    const controllerResult = await query(controllerQuery);
    console.log(`Found ${controllerResult.rows.length} products with controller query`);
    
    if (controllerResult.rows.length > 0) {
      console.log('First product from controller query:', controllerResult.rows[0].name);
    }

  } catch (error) {
    console.error('❌ Error:', error);
  }
}

testProducts(); 