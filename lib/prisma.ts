import { PrismaClient } from '.prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const connectionString = process.env.DATABASE_URL;

// At runtime, DATABASE_URL must be set
if (!connectionString && process.env.NODE_ENV !== 'production') {
  console.warn('⚠️ DATABASE_URL is not set. Using placeholder for development.');
}

// Use placeholder during build if DATABASE_URL is not available
// This allows the build to complete; runtime will use the actual connection
const effectiveConnectionString = connectionString || 'postgresql://placeholder@localhost:5432/placeholder';

const adapter = new PrismaPg({ connectionString: effectiveConnectionString });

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
