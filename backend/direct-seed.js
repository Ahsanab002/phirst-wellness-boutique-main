import pg from 'pg';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

const { Pool } = pg;

// Hardcode connection to bypass env issues
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'nutrition_phirst',
  user: 'postgres',
  password: '123',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

async function seedDatabase() {
  try {
    console.log('🌱 Seeding Nutrition pHirst Database...\n');

    // Test connection
    console.log('1️⃣ Testing connection...');
    const result = await pool.query('SELECT NOW() as current_time');
    console.log('✅ Connected at:', result.rows[0].current_time);

    // 2. Insert sample users
    console.log('\n2️⃣ Creating sample users...');
    
    const sampleUsers = [
      {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'customer'
      },
      {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@example.com',
        password: 'password123',
        role: 'customer'
      },
      {
        firstName: 'Mike',
        lastName: 'Johnson',
        email: 'mike@example.com',
        password: 'password123',
        role: 'customer'
      },
      {
        firstName: 'Sarah',
        lastName: 'Wilson',
        email: 'sarah@example.com',
        password: 'password123',
        role: 'customer'
      },
      {
        firstName: 'David',
        lastName: 'Brown',
        email: 'david@example.com',
        password: 'password123',
        role: 'customer'
      }
    ];

    for (const user of sampleUsers) {
      const passwordHash = await bcrypt.hash(user.password, 12);
      
      await pool.query(
        `INSERT INTO users (first_name, last_name, email, password_hash, role)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (email) DO NOTHING`,
        [user.firstName, user.lastName, user.email, passwordHash, user.role]
      );
    }
    console.log('✅ Sample users created');

    // 3. Insert real products from Images folder
    console.log('\n3️⃣ Creating real products...');
    
    const realProducts = [
      {
        name: 'Vitamin C Serum',
        slug: 'vitamin-c-serum',
        description: 'Advanced Vitamin C serum for brightening and anti-aging benefits. This potent formula contains stabilized Vitamin C that helps reduce dark spots, even skin tone, and promote collagen production for firmer, more radiant skin. Our proprietary blend includes additional antioxidants and skin-nourishing ingredients for maximum effectiveness.',
        shortDescription: 'Advanced Vitamin C serum for brightening and anti-aging',
        price: 89.99,
        salePrice: 74.99,
        categoryId: null,
        imageUrl: '/Images/VitaminC_Serum/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/VitaminC_Serum/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/VitaminC_Serum/dd3a51e1ffe342b994ea083adbe36a3e~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/VitaminC_Serum/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Best Seller',
        stockQuantity: 150,
        isFeatured: true,
        sku: 'VITC-001',
        weight: 30.0,
        dimensions: '15x5x5'
      },
      {
        name: 'Collagen Peptides',
        slug: 'collagen-peptides',
        description: 'Premium hydrolyzed collagen peptides powder for skin, hair, and joint health. This high-quality collagen supplement is easily absorbed and contains essential amino acids that support collagen production throughout the body. Regular use can help improve skin elasticity, strengthen hair and nails, and support joint flexibility.',
        shortDescription: 'Premium hydrolyzed collagen peptides for skin and joint health',
        price: 65.99,
        salePrice: 55.99,
        categoryId: null,
        imageUrl: '/Images/Collagen_Peptides/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/Collagen_Peptides/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Collagen_Peptides/dd3a51e1ffe342b994ea083adbe36a3e~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Popular',
        stockQuantity: 200,
        isFeatured: true,
        sku: 'COLL-001',
        weight: 250.0,
        dimensions: '20x10x10'
      },
      {
        name: 'Omega-3 Fish Oil',
        slug: 'omega-3-fish-oil',
        description: 'High-potency omega-3 fish oil supplement with EPA and DHA for heart and brain health. This premium fish oil is molecularly distilled for purity and contains optimal levels of essential fatty acids that support cardiovascular health, cognitive function, and overall wellness.',
        shortDescription: 'High-potency omega-3 fish oil for heart and brain health',
        price: 45.99,
        salePrice: 38.99,
        categoryId: null,
        imageUrl: '/Images/Omega3_FishOil/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/Omega3_FishOil/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Omega3_FishOil/dd3a51e1ffe342b994ea083adbe36a3e~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Trending',
        stockQuantity: 175,
        isFeatured: false,
        sku: 'OMEGA-001',
        weight: 120.0,
        dimensions: '12x8x8'
      },
      {
        name: 'Probiotic Complex',
        slug: 'probiotic-complex',
        description: 'Advanced probiotic complex with 50 billion CFU and 15 diverse strains for optimal gut health. This comprehensive probiotic formula supports digestive health, immune function, and nutrient absorption. Each capsule contains clinically studied strains that work synergistically to promote a healthy microbiome.',
        shortDescription: 'Advanced probiotic complex with 50 billion CFU for gut health',
        price: 55.99,
        salePrice: 47.99,
        categoryId: null,
        imageUrl: '/Images/Probiotic_Complex/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/Probiotic_Complex/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Probiotic_Complex/dd3a51e1ffe342b994ea083adbe36a3e~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'New',
        stockQuantity: 120,
        isFeatured: true,
        sku: 'PROB-001',
        weight: 60.0,
        dimensions: '10x6x6'
      },
      {
        name: 'Vitamin D3 + K2',
        slug: 'vitamin-d3-k2',
        description: 'Premium vitamin D3 and K2 combination for bone health and immune support. This synergistic formula combines vitamin D3 for calcium absorption with vitamin K2 for proper calcium utilization. Together, these vitamins support strong bones, healthy immune function, and overall wellness.',
        shortDescription: 'Premium vitamin D3 and K2 combination for bone health',
        price: 35.99,
        salePrice: 29.99,
        categoryId: null,
        imageUrl: '/Images/VitaminD3_K2/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/VitaminD3_K2/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/VitaminD3_K2/dd3a51e1ffe342b994ea083adbe36a3e~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Vegan',
        stockQuantity: 250,
        isFeatured: false,
        sku: 'VITD-001',
        weight: 45.0,
        dimensions: '8x5x5'
      }
    ];

    for (const product of realProducts) {
      await pool.query(
        `INSERT INTO products (
          name, slug, description, short_description, price, sale_price, category_id,
          image_url, gallery_images, badge, stock_quantity, is_featured, is_active,
          sku, weight, dimensions
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
        ON CONFLICT (slug) DO NOTHING`,
        [
          product.name,
          product.slug,
          product.description,
          product.shortDescription,
          product.price,
          product.salePrice,
          product.categoryId,
          product.imageUrl,
          product.galleryImages,
          product.badge,
          product.stockQuantity,
          product.isFeatured,
          true,
          product.sku,
          product.weight,
          product.dimensions
        ]
      );
    }
    console.log('✅ Real products created');

    // 4. Insert sample orders
    console.log('\n4️⃣ Creating sample orders...');
    
    const sampleOrders = [
      {
        userId: '550e8400-e29b-41d4-a716-446655440000', // Will be replaced with actual user ID
        orderNumber: 'ORD-2024-001',
        totalAmount: 155.98,
        status: 'completed',
        shippingAddress: {
          firstName: 'John',
          lastName: 'Doe',
          addressLine1: '123 Main St',
          city: 'New York',
          state: 'NY',
          postalCode: '10001',
          country: 'United States'
        }
      }
    ];

    for (const order of sampleOrders) {
      // Get a random user ID
      const userResult = await pool.query('SELECT id FROM users WHERE role = $1 LIMIT 1', ['customer']);
      if (userResult.rows.length > 0) {
        const userId = userResult.rows[0].id;
        
        await pool.query(
          `INSERT INTO orders (user_id, order_number, total_amount, status, shipping_address)
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (order_number) DO NOTHING`,
          [userId, order.orderNumber, order.totalAmount, order.status, JSON.stringify(order.shippingAddress)]
        );
      }
    }
    console.log('✅ Sample orders created');

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('📊 Database now contains:');
    console.log('   - Admin user (admin@nutritionphirst.com)');
    console.log('   - 5 sample customer users');
    console.log('   - 5 real products from your Images folder');
    console.log('   - Sample orders and data');

  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    console.error('Full error:', error);
  } finally {
    await pool.end();
  }
}

seedDatabase(); 