import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from '../database/schema';

const poolConnection = mysql.createPool({
  uri: process.env.DATABASE_URL || useRuntimeConfig().databaseUrl,
  connectionLimit: 10
});

export const db = drizzle(poolConnection, { schema, mode: 'default' });

