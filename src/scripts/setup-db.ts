import fs from 'fs';
import path from 'path';
import pool from '../lib/db';

async function setup() {
  try {
    const schemaPath = path.join(process.cwd(), 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    console.log('Running schema setup...');
    await pool.query(schema);
    console.log('Schema setup complete.');
  } catch (error) {
    console.error('Error setting up schema:', error);
  } finally {
    await pool.end();
  }
}

setup();
