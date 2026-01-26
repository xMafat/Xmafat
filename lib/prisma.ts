import { PrismaClient } from '.prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  pgPool: Pool | undefined;
};

const connectionString = process.env.DATABASE_URL;

// Validate DATABASE_URL in production
if (process.env.NODE_ENV === 'production') {
  if (!connectionString) {
    console.error('❌ [PRISMA] DATABASE_URL is not set in production! Database operations will fail.');
  } else if (connectionString.includes('localhost') || connectionString.includes('127.0.0.1')) {
    console.error('❌ [PRISMA] DATABASE_URL points to localhost in production! This will not work on Vercel.');
    console.error('❌ [PRISMA] DATABASE_URL should point to a remote database (e.g., Vercel Postgres, Supabase, etc.)');
  } else {
    console.log('✅ [PRISMA] DATABASE_URL is set and appears valid');
  }
} else if (!connectionString) {
  console.warn('⚠️ [PRISMA] DATABASE_URL is not set. Using placeholder for development.');
}

// Use placeholder during build if DATABASE_URL is not available
// This allows the build to complete; runtime will use the actual connection
const effectiveConnectionString = connectionString || 'postgresql://placeholder@localhost:5432/placeholder';

// Create a connection pool for Prisma adapter
const pool = globalForPrisma.pgPool ?? new Pool({
  connectionString: effectiveConnectionString,
  max: 10, // Maximum number of connections in the pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.pgPool = pool;
}

const adapter = new PrismaPg(pool);

// Enhanced logging configuration
// In production, log errors and warnings for debugging
// In development, also log queries for detailed debugging
const prismaLogConfig: Array<'query' | 'info' | 'warn' | 'error'> = 
  process.env.NODE_ENV === 'development' 
    ? ['query', 'error', 'warn']
    : ['error', 'warn'];

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: prismaLogConfig,
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
