import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth';
import { NextRequest } from 'next/server';

const handler = NextAuth(authOptions);

// Wrap handlers with error handling for production database issues
export async function GET(req: NextRequest, context: { params: Promise<{ nextauth: string[] }> }) {
  try {
    const params = await context.params;
    return handler(req, { params });
  } catch (error) {
    const errorObj = error instanceof Error ? error : new Error(String(error));
    console.error('[NextAuth] GET handler error:', {
      message: errorObj.message,
      name: errorObj.name,
      stack: errorObj.stack,
      cause: errorObj.cause,
    });
    // Let NextAuth handle the error response
    throw error;
  }
}

export async function POST(req: NextRequest, context: { params: Promise<{ nextauth: string[] }> }) {
  try {
    const params = await context.params;
    return handler(req, { params });
  } catch (error) {
    const errorObj = error instanceof Error ? error : new Error(String(error));
    console.error('[NextAuth] POST handler error:', {
      message: errorObj.message,
      name: errorObj.name,
      stack: errorObj.stack,
      cause: errorObj.cause,
    });
    // Let NextAuth handle the error response
    throw error;
  }
}

