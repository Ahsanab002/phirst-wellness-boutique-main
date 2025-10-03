import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import pg from 'pg';

const { Pool } = pg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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

async function setupDatabase() {
  try {
    console.log('🔄 Setting up Nutrition pHirst Database...\n');

    // Test connection first
    console.log('1️⃣ Testing database connection...');
    const connectionTest = await pool.query('SELECT NOW() as current_time');
    console.log('✅ Connected to database at:', connectionTest.rows[0].current_time);

    // Read the schema file
    console.log('\n2️⃣ Reading schema file...');
    const schemaPath = join(__dirname, 'database/schema.sql');
    const schema = readFileSync(schemaPath, 'utf8');

    // Split the schema into individual statements
    const statements = schema
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

    console.log(`📝 Found ${statements.length} SQL statements to execute`);

    // Execute each statement
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      
      try {
        console.log(`⚡ Executing statement ${i + 1}/${statements.length}...`);
        await pool.query(statement);
        console.log(`✅ Statement ${i + 1} executed successfully`);
      } catch (error) {
        // Skip if extension already exists or table already exists
        if (error.message.includes('already exists') || 
            error.message.includes('extension "uuid-ossp" already exists')) {
          console.log(`⚠️  Skipping statement ${i + 1} (already exists)`);
          continue;
        }
        console.error(`❌ Error in statement ${i + 1}:`, error.message);
        throw error;
      }
    }

    console.log('\n✅ Database schema created successfully!');
    
    // Verify tables were created
    console.log('\n3️⃣ Verifying tables...');
    const tablesResult = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    
    console.log('📋 Created tables:');
    tablesResult.rows.forEach(table => {
      console.log(`   - ${table.table_name}`);
    });

    console.log('\n🎉 Database setup completed!');
    console.log('💡 Next step: Run seeding with: node scripts/seed.js');

  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    console.error('Full error:', error);
  } finally {
    await pool.end();
  }
}

setupDatabase(); 