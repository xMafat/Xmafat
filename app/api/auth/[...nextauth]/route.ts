import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth';

// NextAuth handler for Next.js 16 App Router
// NextAuth automatically detects it's in a Route Handler and handles Request/Response
const handler = NextAuth(authOptions);

// Export the handler as both GET and POST
export { handler as GET, handler as POST };

