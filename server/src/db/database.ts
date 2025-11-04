import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync } from 'fs';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Get the directory of this file
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Database configuration
const DATABASE_PATH = process.env.DATABASE_PATH || './assessments.db';

// Create database connection
const db = new Database(DATABASE_PATH, {
  verbose: process.env.NODE_ENV === 'development' ? console.log : undefined,
});

// Enable foreign keys and WAL mode for better performance
db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');

/**
 * Initialize the database by creating tables from schema.sql
 */
export function initializeDatabase(): void {
  try {
    const schemaPath = join(__dirname, 'schema.sql');
    const schema = readFileSync(schemaPath, 'utf-8');

    // Execute the schema SQL
    db.exec(schema);

    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

/**
 * Get the database instance
 */
export function getDatabase(): Database.Database {
  return db;
}

/**
 * Close the database connection
 */
export function closeDatabase(): void {
  db.close();
}

/**
 * Execute a SQL query with parameters
 */
export function query<T = unknown>(sql: string, params?: unknown[]): T[] {
  const stmt = db.prepare(sql);
  return stmt.all(params) as T[];
}

/**
 * Execute a SQL query and return the first result
 */
export function queryOne<T = unknown>(sql: string, params?: unknown[]): T | undefined {
  const stmt = db.prepare(sql);
  return stmt.get(params) as T | undefined;
}

/**
 * Execute a SQL statement (INSERT, UPDATE, DELETE)
 */
export function execute(sql: string, params?: unknown[]): Database.RunResult {
  const stmt = db.prepare(sql);
  return stmt.run(params);
}

// Export the database instance as default
export default db;
