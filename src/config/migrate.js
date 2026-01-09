const fs = require('fs');
const path = require('path');
const { pool } = require('./database');

// Run database migrations
async function runMigrations() {
  const migrationsDir = path.join(__dirname, '../../migrations');

  try {
    // Read all migration files
    const files = fs.readdirSync(migrationsDir).sort();

    console.log('Starting database migrations...\n');

    for (const file of files) {
      if (file.endsWith('.sql')) {
        console.log(`Running migration: ${file}`);
        const filePath = path.join(migrationsDir, file);
        const sql = fs.readFileSync(filePath, 'utf8');

        await pool.query(sql);
        console.log(`✓ Completed: ${file}\n`);
      }
    }

    console.log('All migrations completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

runMigrations();
