import { query } from './config/database.js';

async function checkProducts() {
  try {
    console.log('🔍 Checking products in database...');
    
    // Check if products table exists and has data
    const result = await query('SELECT COUNT(*) as count FROM products');
    console.log('Total products in database:', result.rows[0].count);
    
    if (result.rows[0].count > 0) {
      // Get first few products
      const products = await query('SELECT id, name, price, is_active FROM products LIMIT 5');
      console.log('Sample products:');
      products.rows.forEach(product => {
        console.log(`- ${product.name} (ID: ${product.id}, Price: $${product.price}, Active: ${product.is_active})`);
      });
    } else {
      console.log('❌ No products found in database!');
    }
    
    // Check categories
    const categories = await query('SELECT COUNT(*) as count FROM categories');
    console.log('Total categories in database:', categories.rows[0].count);
    
  } catch (error) {
    console.error('Error checking products:', error);
  } finally {
    process.exit(0);
  }
}

checkProducts(); 