import pg from 'pg';
import { config } from '../config/env.js';
import { Logger } from '../common/logger.js';

const { Pool } = pg;

export class DatabaseService {
  private static pool: pg.Pool | null = null;
  private static isConnected = false;
  private static hasPostGis = false;

  static async initialize(): Promise<boolean> {
    try {
      this.pool = new Pool({
        connectionString: config.databaseUrl,
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 2000,
      });

      const client = await this.pool.connect();
      try {
        const res = await client.query('SELECT NOW() as current_time');
        this.isConnected = true;
        Logger.info('PostgreSQL connected successfully', { time: res.rows[0].current_time });

        // Check PostGIS
        const gisRes = await client.query(
          "SELECT 1 FROM pg_extension WHERE extname = 'postgis'"
        );
        this.hasPostGis = gisRes.rows.length > 0;
        Logger.info(`PostGIS Extension: ${this.hasPostGis ? 'ENABLED' : 'NOT FOUND (Using Haversine Fallback)'}`);
        return true;
      } finally {
        client.release();
      }
    } catch (err: any) {
      this.isConnected = false;
      this.hasPostGis = false;
      Logger.warn('PostgreSQL connection offline. Activating In-Memory Persistence Engine for local development/preview.', {
        reason: err.message,
      });
      return false;
    }
  }

  static getPool(): pg.Pool | null {
    return this.pool;
  }

  static isDbConnected(): boolean {
    return this.isConnected;
  }

  static isPostGisAvailable(): boolean {
    return this.hasPostGis;
  }

  static async query<T = any>(sql: string, params: any[] = []): Promise<T[]> {
    if (!this.pool || !this.isConnected) {
      throw new Error('Database is not connected');
    }
    const start = Date.now();
    try {
      const result = await this.pool.query(sql, params);
      const duration = Date.now() - start;
      if (duration > 500) {
        Logger.warn('Slow query detected', { sql, durationMs: duration });
      }
      return result.rows;
    } catch (err: any) {
      Logger.error('Database query error', err, { sql, params });
      throw err;
    }
  }

  static async transaction<T>(callback: (client: pg.PoolClient) => Promise<T>): Promise<T> {
    if (!this.pool || !this.isConnected) {
      throw new Error('Database is not connected for transaction');
    }
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const result = await callback(client);
      await client.query('COMMIT');
      return result;
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
  }
}
