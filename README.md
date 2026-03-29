# Xmafat Foundation Website

Official digital platform for MAFAT veterans and active alumni.

## Tech Stack

- **Production hosting**: Vercel
- Next.js 16+ with App Router
- React 19
- TypeScript
- TailwindCSS with RTL support
- Prisma ORM with PostgreSQL
- NextAuth.js for authentication
- Resend for email
- Cloudinary for file storage
- Framer Motion for animations

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.local.example .env.local
# Edit .env.local with your configuration
```

3. Set up the database:
```bash
npx prisma generate
npx prisma migrate dev
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `/app` - Next.js App Router pages and layouts
  - `/admin` - Admin console pages
  - `/app` - Member area pages
  - `/api` - API routes
- `/components` - Reusable React components
  - `/ui` - Base UI components (Button, Card, Input, etc.)
  - `/admin` - Admin-specific components
  - `/forms` - Form components
- `/lib` - Utility functions and configurations
- `/prisma` - Database schema and migrations

## Features

- **Public Pages**: Landing, Membership, Support, Contact
- **Member Area**: Home, Events, Gallery, News, Profile
- **Admin Console**: Dashboard, Members, Events, News, Gallery, Email management
- **Authentication**: NextAuth.js with email and credentials providers
- **Design System**: Modern dark theme with glassmorphism effects
- **Responsive Design**: Mobile-first approach with RTL support
- **Accessibility statement**: The footer links to a Hebrew voluntary accessibility statement (`/accessibility` and modal). It describes goals and ongoing work toward ת״י 5568 and WCAG 2.1 AA—it is **not** a formal certification or guarantee of full compliance. When changing UI, preserve semantic HTML, associated form labels, and visible keyboard focus where possible.

## Recent Updates

- Accessibility statement wording aligned with actual practices (goals and ongoing work, not formal AA certification); see footer / README accessibility note
- Modernized contact, support, and membership pages with dark theme and icons
- Fixed navigation active state highlighting
- Improved form UX with visible borders and validation feedback
- Enhanced accessibility and visual consistency across all pages

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

