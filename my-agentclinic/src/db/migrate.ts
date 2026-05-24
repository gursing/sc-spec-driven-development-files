import fs from 'fs';
import path from 'path';
import { db } from './index';

export function runMigrations() {
  console.log('🔄 Running migrations...');

  // Create schema_migrations table if it doesn't exist
  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name TEXT PRIMARY KEY,
      applied_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const migrationsDir = path.join(__dirname, 'migrations');
  if (!fs.existsSync(migrationsDir)) {
    console.error(`❌ Migrations directory not found: ${migrationsDir}`);
    return;
  }

  // Get all SQL files and sort them to guarantee sequential execution
  const files = fs.readdirSync(migrationsDir)
    .filter(file => file.endsWith('.sql'))
    .sort();

  for (const file of files) {
    // Check if migration has already been applied
    const row = db.prepare('SELECT 1 FROM schema_migrations WHERE name = ?').get(file);
    
    if (row) {
      // Already applied
      continue;
    }

    console.log(`  Applying migration: ${file}...`);
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');

    // Run within a transaction for safety
    const transaction = db.transaction(() => {
      db.exec(sql);
      db.prepare('INSERT INTO schema_migrations (name) VALUES (?)').run(file);
    });

    try {
      transaction();
      console.log(`  ✅ Migration ${file} applied successfully.`);
    } catch (err) {
      console.error(`  ❌ Error applying migration ${file}:`, err);
      throw err;
    }
  }

  console.log('✅ Migrations applied successfully!');
}
