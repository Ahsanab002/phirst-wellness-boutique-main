import { query } from './config/database.js';

async function testAPIResponse() {
  try {
    console.log('🧪 Testing API Response Structure...\n');

    // Test the exact query from the controller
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
      WHERE 1=1
      ORDER BY p.created_at DESC
      LIMIT 12 OFFSET 0
    `;
    
    const productsResult = await query(productsQuery, [12, 0]);
    
    console.log('📊 Query Results:');
    console.log(`Total products found: ${productsResult.rows.length}`);
    
    if (productsResult.rows.length > 0) {
      console.log('\n🔍 First product structure:');
      console.log(JSON.stringify(productsResult.rows[0], null, 2));
      
      console.log('\n📋 All products:');
      productsResult.rows.forEach((product, index) => {
        console.log(`${index + 1}. ${product.name} - $${product.price} (Active: ${product.is_active})`);
      });
    } else {
      console.log('❌ No products found in query');
    }

  } catch (error) {
    console.error('❌ Error:', error);
  }
}

testAPIResponse(); 