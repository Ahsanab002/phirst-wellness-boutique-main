import { query } from '../config/database.js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // Hash the admin password
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const adminPasswordHash = await bcrypt.hash(adminPassword, 12);

    // Update admin user with proper password hash
    await query(
      'UPDATE users SET password_hash = $1 WHERE email = $2',
      [adminPasswordHash, 'admin@nutritionphirst.com']
    );

    console.log('✅ Admin password updated');

    // Insert real products based on the Images folder structure with all their images
    const realProducts = [
      {
        name: 'Vitamin C Serum',
        slug: 'vitamin-c-serum',
        description: 'Advanced Vitamin C serum for brightening and anti-aging benefits. This potent formula contains stabilized Vitamin C that helps reduce dark spots, even skin tone, and promote collagen production for firmer, more radiant skin. Our proprietary blend includes additional antioxidants and skin-nourishing ingredients for maximum effectiveness.',
        shortDescription: 'Advanced Vitamin C serum for brightening and anti-aging',
        price: 89.99,
        salePrice: 74.99,
        categoryId: null, // Will be set after getting category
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
        description: 'Natural parasite cleansing supplement designed to support digestive health and immune function. This comprehensive formula uses traditional herbs and natural compounds to help maintain a healthy gut environment. Formulated with clinically studied ingredients that have been used for centuries in traditional medicine.',
        shortDescription: 'Natural parasite cleansing supplement for digestive health',
        price: 69.99,
        salePrice: 59.99,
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
        stockQuantity: 80,
        isFeatured: true,
        sku: 'PARA-001',
        weight: 60.0,
        dimensions: '12x8x4'
      },
      {
        name: 'NMNH Supplement',
        slug: 'nmnh-supplement',
        description: 'Premium NMNH (Nicotinamide Mononucleotide) supplement for cellular energy and anti-aging support. This cutting-edge supplement helps boost NAD+ levels naturally, supporting cellular repair and energy metabolism. Our pharmaceutical-grade NMNH is the most bioavailable form available, ensuring maximum absorption and effectiveness.',
        shortDescription: 'Premium NMNH supplement for cellular energy and anti-aging',
        price: 129.99,
        salePrice: 109.99,
        categoryId: null,
        imageUrl: '/Images/NMNH/fd4932bd4d79409bb88ebd209c12eeca~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/NMNH/fd4932bd4d79409bb88ebd209c12eeca~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NMNH/1dcf0760564248189b3663f801d95f7d~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NMNH/51194ef2c707473ead674fe1106c4ac9~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NMNH/07cfa7e463ed4c50911f67f627f01a2c~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NMNH/a14d39e72aa84c6b9d1d1d3cea6b1d4c~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NMNH/d510eb32a281427c85409958c815d271~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NMNH/2b80c3cd303343e5ad6c5271e35b6589~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Premium',
        stockQuantity: 60,
        isFeatured: true,
        sku: 'NMNH-001',
        weight: 45.0,
        dimensions: '10x6x3'
      },
      {
        name: 'NAD+ Gummies',
        slug: 'nad-gummies',
        description: 'Delicious NAD+ gummies for cellular energy and vitality. These tasty gummies provide essential coenzymes that support cellular energy production, helping you feel more energetic and youthful. Made with natural flavors and colors, these gummies are perfect for those who prefer a more enjoyable way to take their supplements.',
        shortDescription: 'Delicious NAD+ gummies for cellular energy and vitality',
        price: 79.99,
        salePrice: 69.99,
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
        isFeatured: true,
        sku: 'NADG-001',
        weight: 75.0,
        dimensions: '18x12x6'
      },
      {
        name: 'NAD+ Supplement',
        slug: 'nad-supplement',
        description: 'High-potency NAD+ supplement for cellular energy and anti-aging benefits. This advanced formula supports cellular energy production, DNA repair, and overall cellular health for optimal vitality. Our NAD+ is the most bioavailable form available, ensuring maximum absorption and effectiveness for cellular rejuvenation.',
        shortDescription: 'High-potency NAD+ supplement for cellular energy',
        price: 149.99,
        salePrice: 129.99,
        categoryId: null,
        imageUrl: '/Images/NAD+_Supplement/62c396ba69c1441bb071cfcea3f99078~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/NAD+_Supplement/62c396ba69c1441bb071cfcea3f99078~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD+_Supplement/2beba04b3f7149b383efd806864881e1~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD+_Supplement/6e0483a31c82456f9b8267169b6b3777~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD+_Supplement/5c98722a9c4b4386b1c53e73ab853f90~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD+_Supplement/4d553232ae4144fea03aec5f98db81f0~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD+_Supplement/1671202ce21e441eabdcb9d79dde28e6~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD+_Supplement/de90556f1ab0481bb6e3679b0ee68a3e~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD+_Supplement/4d553232ae4144fea03aec5f98db81f0~tplv-omjb5zjo8w-origin-jpeg (1).jpeg',
          '/Images/NAD+_Supplement/c8ccac40abd74488ac4e33a62187f376~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD+_Supplement/f0b45887ca6c4997a6568e6346165af6~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Premium',
        stockQuantity: 75,
        isFeatured: true,
        sku: 'NADS-001',
        weight: 50.0,
        dimensions: '12x8x4'
      },
      {
        name: 'Hyaluronic Acid Supplement',
        slug: 'hyaluronic-acid-supplement',
        description: 'Advanced Hyaluronic Acid supplement for joint health and skin hydration. This premium formula supports joint lubrication, skin moisture retention, and overall connective tissue health. Our high-molecular-weight hyaluronic acid is specifically formulated for maximum bioavailability and effectiveness.',
        shortDescription: 'Advanced Hyaluronic Acid supplement for joint and skin health',
        price: 59.99,
        salePrice: 49.99,
        categoryId: null,
        imageUrl: '/Images/Hyaluronic_Acid/2b699031b38c43b0b41227c23ee0d1a7~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/Hyaluronic_Acid/2b699031b38c43b0b41227c23ee0d1a7~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Hyaluronic_Acid/6f1c3dec61284e69be79929a91394246~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Hyaluronic_Acid/74790177e47149f783166164c90dc5c0~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Hyaluronic_Acid/51b2b1c0f7214bd48801b9cb0df5eaf3~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Hyaluronic_Acid/4885c7c1ef1a4bf3a5052ed460f8e149~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Hyaluronic_Acid/09d6c849510442aeae4e7fbfa063abf4~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Hyaluronic_Acid/52e7c85e5b354e94be47e4177a6ce670~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Hyaluronic_Acid/ae4ae24222394ea0b275283bc274b239~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Trending',
        stockQuantity: 100,
        isFeatured: false,
        sku: 'HYAL-001',
        weight: 40.0,
        dimensions: '10x6x3'
      },
      {
        name: 'EDTA Zeolite Supplement',
        slug: 'edta-zeolite-supplement',
        description: 'Natural EDTA Zeolite supplement for detoxification and heavy metal support. This unique formula combines EDTA with natural zeolite to help support the body\'s natural detoxification processes. Our carefully sourced zeolite is activated and micronized for maximum effectiveness and safety.',
        shortDescription: 'Natural EDTA Zeolite supplement for detoxification support',
        price: 99.99,
        salePrice: 84.99,
        categoryId: null,
        imageUrl: '/Images/EDTA_Zeolite_Supplement/3e31cd1940cb4ed6a71689f6b1db87d0~tplv-omjb5zjo8w-origin-jpeg.jpeg',
        galleryImages: [
          '/Images/EDTA_Zeolite_Supplement/3e31cd1940cb4ed6a71689f6b1db87d0~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/EDTA_Zeolite_Supplement/4ead646a3e234d80bdc0aa6a6f2d1501~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/EDTA_Zeolite_Supplement/7f3c1ffaecfb40beb1f446fa67d0941a~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/EDTA_Zeolite_Supplement/0df51b3f595344cfbb40224e3c064307~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/EDTA_Zeolite_Supplement/e0c39893fda8459eb7ec893e34329b68~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ],
        badge: 'Detox',
        stockQuantity: 65,
        isFeatured: false,
        sku: 'EDTA-001',
        weight: 55.0,
        dimensions: '15x8x5'
      }
    ];

    // Get category IDs
    const categoriesResult = await query('SELECT id, slug FROM categories');
    const categories = categoriesResult.rows;

    // Map products to categories
    const categoryMap = {
      'vitamins': categories.find(c => c.slug === 'vitamins')?.id,
      'protein': categories.find(c => c.slug === 'protein')?.id,
      'supplements': categories.find(c => c.slug === 'supplements')?.id,
      'wellness': categories.find(c => c.slug === 'wellness')?.id
    };

    // Assign categories to products based on their nature
    realProducts[0].categoryId = categoryMap.vitamins; // Vitamin C Serum
    realProducts[1].categoryId = categoryMap.wellness; // Parasite Cleanser
    realProducts[2].categoryId = categoryMap.supplements; // NMNH
    realProducts[3].categoryId = categoryMap.supplements; // NAD+ Gummies
    realProducts[4].categoryId = categoryMap.supplements; // NAD+ Supplement
    realProducts[5].categoryId = categoryMap.wellness; // Hyaluronic Acid
    realProducts[6].categoryId = categoryMap.wellness; // EDTA Zeolite

    // Insert products
    for (const product of realProducts) {
      await query(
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

    console.log('✅ Real products inserted with actual image paths and gallery images');

    // Insert sample users
    const sampleUsers = [
      {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        password: 'password123',
        role: 'customer'
      },
      {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        password: 'password123',
        role: 'customer'
      },
      {
        firstName: 'Alice',
        lastName: 'Johnson',
        email: 'alice.johnson@example.com',
        password: 'password123',
        role: 'customer'
      }
    ];

    for (const user of sampleUsers) {
      const passwordHash = await bcrypt.hash(user.password, 12);
      
      await query(
        `INSERT INTO users (first_name, last_name, email, password_hash, role)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (email) DO NOTHING`,
        [user.firstName, user.lastName, user.email, passwordHash, user.role]
      );
    }

    console.log('✅ Sample users inserted');

    // Insert sample discount codes
    const discountCodes = [
      {
        code: 'WELCOME10',
        description: 'Welcome discount for new customers',
        discountType: 'percentage',
        discountValue: 10,
        minimumOrderAmount: 50,
        usageLimit: 100
      },
      {
        code: 'SAVE20',
        description: 'Save 20% on your first order',
        discountType: 'percentage',
        discountValue: 20,
        minimumOrderAmount: 100,
        maximumDiscountAmount: 50,
        usageLimit: 50
      }
    ];

    for (const discount of discountCodes) {
      await query(
        `INSERT INTO discount_codes (
          code, description, discount_type, discount_value,
          minimum_order_amount, maximum_discount_amount, usage_limit
        ) VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (code) DO NOTHING`,
        [
          discount.code,
          discount.description,
          discount.discountType,
          discount.discountValue,
          discount.minimumOrderAmount,
          discount.maximumDiscountAmount,
          discount.usageLimit
        ]
      );
    }

    console.log('✅ Sample discount codes inserted');

    console.log('🎉 Database seeding completed successfully!');
    console.log('📝 Real product data has been inserted with actual image paths and gallery images');
    console.log('🔐 Admin credentials: admin@nutritionphirst.com / admin123');
    console.log('👥 Sample users created with password: password123');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

// Run seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase();
}

export default seedDatabase; 

seedDatabase();
