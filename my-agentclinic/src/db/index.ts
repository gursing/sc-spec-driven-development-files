import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Ensure data directory exists
const dbDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, 'clinic.db');

// Initialize database
const db = new Database(dbPath, {
  // Option to log queries in development if desired
  verbose: process.env.NODE_ENV === 'development' ? console.log : undefined
});

// Configure WAL mode for better write-ahead performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

export { db };
export default db;
