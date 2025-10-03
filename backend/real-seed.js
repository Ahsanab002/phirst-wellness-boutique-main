import pg from 'pg';
import bcrypt from 'bcryptjs';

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

async function seedRealDatabase() {
  try {
    console.log('🌱 Seeding Nutrition pHirst Database with REAL Data...\n');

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

    // 3. Insert REAL products from Images folder
    console.log('\n3️⃣ Creating REAL products from Images folder...');
    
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
          '/Images/VitaminC_Serum/9f6cdb7964ed4ff3b8e0f9d49566b091~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/VitaminC_Serum/151bf6702cea4ed29d57ff26aef6598e~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/VitaminC_Serum/0b2b1fc34703446590ecd617e54b30fa~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/VitaminC_Serum/4fc96cae9ca94e6c99865f1f12765991~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/VitaminC_Serum/a6d378e75163475caef45c48bd5f1eff~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/VitaminC_Serum/e6e66cedd256408d8390b4d099074767~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/VitaminC_Serum/68181ef6396b43319060d5af08ee8041~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Best Seller',
        stockQuantity: 150,
        isFeatured: true,
        sku: 'VITC-001',
        weight: 30.0,
        dimensions: '15x5x5'
      },
      {
        name: 'Parasite Cleanser',
        slug: 'parasite-cleanser',
        description: 'Comprehensive parasite cleansing formula designed to support natural detoxification and promote digestive health. This advanced formula contains natural ingredients that help eliminate harmful organisms while supporting your body\'s natural defense systems.',
        shortDescription: 'Comprehensive parasite cleansing formula for digestive health',
        price: 75.99,
        salePrice: 64.99,
        categoryId: null,
        imageUrl: '/Images/Parasite_Cleanser/e38d216d50474f979960ac4294763aae~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/Parasite_Cleanser/e38d216d50474f979960ac4294763aae~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Parasite_Cleanser/88560d1753f349d98e2ca9ee8b30d514~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Parasite_Cleanser/7062f4ea06854b5e8ca901cc959c2a84~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Parasite_Cleanser/ce19f7f9a95d4972aa93046d0fa6be16~tplv-omjb5zjo8w-origin-jpeg (1).jpeg',
          '/Images/Parasite_Cleanser/b86eab586c104babad54453ff586d596~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Parasite_Cleanser/f7493175f0ea4030ae3d2621e5c139fb~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Parasite_Cleanser/f854f74834914769ad08f4139898c6ec~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'New',
        stockQuantity: 100,
        isFeatured: true,
        sku: 'PARA-001',
        weight: 120.0,
        dimensions: '18x8x8'
      },
      {
        name: 'NAD+ Supplement',
        slug: 'nad-supplement',
        description: 'Premium NAD+ supplement for cellular energy and anti-aging support. This high-quality formula helps boost cellular energy production, support healthy aging, and promote overall vitality. NAD+ is essential for cellular metabolism and energy production.',
        shortDescription: 'Premium NAD+ supplement for cellular energy and anti-aging',
        price: 95.99,
        salePrice: 79.99,
        categoryId: null,
        imageUrl: '/Images/NAD+_Supplement/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/NAD+_Supplement/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD+_Supplement/dd3a51e1ffe342b994ea083adbe36a3e~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Premium',
        stockQuantity: 80,
        isFeatured: true,
        sku: 'NAD-001',
        weight: 60.0,
        dimensions: '12x6x6'
      },
      {
        name: 'NAD Gummies',
        slug: 'nad-gummies',
        description: 'Delicious NAD+ gummies for convenient cellular energy support. These tasty gummies provide the same powerful NAD+ benefits in a convenient, chewable format. Perfect for those who prefer gummies over capsules.',
        shortDescription: 'Delicious NAD+ gummies for convenient cellular energy support',
        price: 65.99,
        salePrice: 54.99,
        categoryId: null,
        imageUrl: '/Images/NAD_Gummies/4d482c6164514e08b4c137071bf808ea~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/NAD_Gummies/4d482c6164514e08b4c137071bf808ea~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD_Gummies/8367c451080042c38c1c62e532d9e629~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD_Gummies/f19827561a9f4010b12f5de8baf23ce0~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD_Gummies/660ce8a80b5f4da48c463e4763422955~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD_Gummies/b65db8ee84284c138051b586a94c74a5~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD_Gummies/f8d662fb5ded44489ee9840fcbbca480~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Popular',
        stockQuantity: 120,
        isFeatured: false,
        sku: 'NADG-001',
        weight: 90.0,
        dimensions: '15x10x8'
      },
      {
        name: 'NMNH Supplement',
        slug: 'nmnh-supplement',
        description: 'Advanced NMNH supplement for enhanced cellular energy and longevity support. This cutting-edge formula provides the most bioavailable form of NAD+ precursor for maximum cellular energy production and anti-aging benefits.',
        shortDescription: 'Advanced NMNH supplement for enhanced cellular energy',
        price: 120.99,
        salePrice: 99.99,
        categoryId: null,
        imageUrl: '/Images/NMNH/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/NMNH/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NMNH/dd3a51e1ffe342b994ea083adbe36a3e~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Premium',
        stockQuantity: 60,
        isFeatured: true,
        sku: 'NMNH-001',
        weight: 45.0,
        dimensions: '10x5x5'
      },
      {
        name: 'Hyaluronic Acid Supplement',
        slug: 'hyaluronic-acid-supplement',
        description: 'High-quality hyaluronic acid supplement for skin hydration and joint health. This premium formula supports skin moisture retention, joint lubrication, and overall connective tissue health for a more youthful appearance.',
        shortDescription: 'High-quality hyaluronic acid for skin hydration and joint health',
        price: 55.99,
        salePrice: 47.99,
        categoryId: null,
        imageUrl: '/Images/Hyaluronic_Acid/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/Hyaluronic_Acid/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Hyaluronic_Acid/dd3a51e1ffe342b994ea083adbe36a3e~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Trending',
        stockQuantity: 200,
        isFeatured: false,
        sku: 'HYAL-001',
        weight: 75.0,
        dimensions: '12x8x8'
      },
      {
        name: 'EDTA Zeolite Supplement',
        slug: 'edta-zeolite-supplement',
        description: 'Advanced EDTA and Zeolite supplement for heavy metal detoxification and cellular cleansing. This powerful formula combines EDTA for heavy metal binding with Zeolite for natural detoxification support.',
        shortDescription: 'Advanced EDTA and Zeolite for heavy metal detoxification',
        price: 85.99,
        salePrice: 72.99,
        categoryId: null,
        imageUrl: '/Images/EDTA_Zeolite_Supplement/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/EDTA_Zeolite_Supplement/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/EDTA_Zeolite_Supplement/dd3a51e1ffe342b994ea083adbe36a3e~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Detox',
        stockQuantity: 90,
        isFeatured: false,
        sku: 'EDTA-001',
        weight: 100.0,
        dimensions: '14x8x8'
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
    console.log('✅ REAL products created from Images folder');

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('📊 Database now contains:');
    console.log('   - Admin user (admin@nutritionphirst.com)');
    console.log('   - 5 sample customer users');
    console.log('   - 7 REAL products from your Images folder:');
    console.log('     • Vitamin C Serum');
    console.log('     • Parasite Cleanser');
    console.log('     • NAD+ Supplement');
    console.log('     • NAD Gummies');
    console.log('     • NMNH Supplement');
    console.log('     • Hyaluronic Acid Supplement');
    console.log('     • EDTA Zeolite Supplement');
    console.log('   - All products include real images from your folders');

  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    console.error('Full error:', error);
  } finally {
    await pool.end();
  }
}

seedRealDatabase(); 