import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isAdmin = token?.role === 'ADMIN';
    const isMember = token?.role === 'MEMBER' || token?.role === 'ADMIN';
    const isAdminRoute = req.nextUrl.pathname.startsWith('/admin');
    const isMemberRoute = req.nextUrl.pathname.startsWith('/app');

    // Protect admin routes
    if (isAdminRoute && !isAdmin) {
      return NextResponse.redirect(new URL('/login', req.url));
    }

    // Protect member routes
    if (isMemberRoute && !isMember) {
      return NextResponse.redirect(new URL('/login', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const isAdminRoute = req.nextUrl.pathname.startsWith('/admin');
        const isMemberRoute = req.nextUrl.pathname.startsWith('/app');

        // Public routes don't need auth
        if (!isAdminRoute && !isMemberRoute) {
          return true;
        }

        // Admin routes need admin role
        if (isAdminRoute) {
          return token?.role === 'ADMIN';
        }

        // Member routes need member or admin role
        if (isMemberRoute) {
          return token?.role === 'MEMBER' || token?.role === 'ADMIN';
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: ['/admin/:path*', '/app/:path*'],
};

