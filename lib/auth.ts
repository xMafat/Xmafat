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

export const authOptions: NextAuthOptions = {
  // Only use adapter if database is available
  // Without adapter, EmailProvider won't work, but CredentialsProvider with JWT will
  ...(isDatabaseAvailable() ? { adapter: PrismaAdapter(prisma) } : {}),
  providers: [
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
    }),
  ],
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
};

