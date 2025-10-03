import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { query } from '../config/database.js';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function runMigrations() {
  try {
    console.log('🔄 Starting database migration...');

    // Read the schema file
    const schemaPath = join(__dirname, '../database/schema.sql');
    const schema = readFileSync(schemaPath, 'utf8');

    console.log('📖 Reading schema file...');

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
        await query(statement);
      } catch (error) {
        // Skip if extension already exists or table already exists
        if (error.message.includes('already exists') || 
            error.message.includes('extension "uuid-ossp" already exists')) {
          console.log(`⚠️  Skipping statement ${i + 1} (already exists)`);
          continue;
        }
        throw error;
      }
    }

    console.log('✅ Database migration completed successfully!');
    console.log('📊 Database schema has been created');
    console.log('👥 Default categories have been inserted');
    console.log('🔐 Default admin user has been created');

  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

// Run migrations if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runMigrations();
}

export default runMigrations; 