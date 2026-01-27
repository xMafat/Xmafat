import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import EmailProvider from 'next-auth/providers/email';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import { prisma } from './prisma';
import bcrypt from 'bcryptjs';

// Only use PrismaAdapter if DATABASE_URL is valid (not localhost/placeholder)
// Since we're using JWT strategy, the adapter is mainly for EmailProvider magic links
const isDatabaseAvailable = () => {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) return false;
  // Check if it's not the placeholder or localhost
  if (dbUrl.includes('localhost') || dbUrl.includes('127.0.0.1') || dbUrl.includes('placeholder')) {
    return false;
  }
  return true;
};

// Validate NextAuth configuration
const validateNextAuthConfig = () => {
  const issues: string[] = [];
  
  if (!process.env.NEXTAUTH_SECRET) {
    issues.push('NEXTAUTH_SECRET is not set');
  }
  
  if (!process.env.NEXTAUTH_URL) {
    issues.push('NEXTAUTH_URL is not set');
  }
  
  if (issues.length > 0) {
    console.error('[NextAuth] Configuration issues:', issues.join(', '));
    if (process.env.NODE_ENV === 'production') {
      console.error('[NextAuth] These are required for NextAuth to work in production!');
    }
  } else {
    console.log('[NextAuth] Configuration validated:', {
      hasSecret: !!process.env.NEXTAUTH_SECRET,
      url: process.env.NEXTAUTH_URL,
      hasDatabase: isDatabaseAvailable(),
    });
  }
};

// Validate on module load
validateNextAuthConfig();

// Build providers array conditionally
// EmailProvider requires an adapter, so only include it when database is available
const buildProviders = () => {
  const providers: any[] = [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        try {
          if (!credentials?.email || !credentials?.password) {
            console.log('[Auth] Missing credentials');
            return null;
          }

          // Check database availability before querying
          if (!isDatabaseAvailable()) {
            console.error('[Auth] Database not available - DATABASE_URL is missing or invalid');
            return null;
          }

          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
          });

          if (!user) {
            console.log('[Auth] User not found:', credentials.email);
            return null;
          }

          if (!user.password) {
            console.log('[Auth] User has no password:', credentials.email);
            return null;
          }

          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!isPasswordValid) {
            console.log('[Auth] Invalid password for:', credentials.email);
            return null;
          }

          // For MEMBER role, check if member status is APPROVED
          if (user.role === 'MEMBER') {
            const member = await prisma.member.findUnique({
              where: { userId: user.id },
            });

            if (!member) {
              console.log('[Auth] Member record not found for user:', credentials.email);
              return null;
            }

            if (member.status !== 'APPROVED') {
              console.log('[Auth] Member status not approved:', { email: credentials.email, status: member.status });
              return null;
            }
          }

          console.log('[Auth] Login successful:', { email: user.email, role: user.role });
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          };
        } catch (error) {
          console.error('[Auth] Error during authorization:', error);
          return null;
        }
      },
    }),
  ];

  // Only add EmailProvider if database/adapter is available
  if (isDatabaseAvailable()) {
    providers.push(
      EmailProvider({
        server: {
          host: process.env.EMAIL_SERVER_HOST,
          port: process.env.EMAIL_SERVER_PORT,
          auth: {
            user: process.env.EMAIL_SERVER_USER,
            pass: process.env.EMAIL_SERVER_PASSWORD,
          },
        },
        from: process.env.EMAIL_FROM,
      })
    );
  } else {
    console.log('[Auth] EmailProvider disabled - database adapter not available');
  }

  return providers;
};

export const authOptions: NextAuthOptions = {
  // Only use adapter if database is available
  // Without adapter, EmailProvider won't work, but CredentialsProvider with JWT will
  ...(isDatabaseAvailable() ? { adapter: PrismaAdapter(prisma) } : {}),
  providers: buildProviders(),
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string;
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
  // Ensure proper URL handling
  useSecureCookies: process.env.NEXTAUTH_URL?.startsWith('https://') ?? false,
};

