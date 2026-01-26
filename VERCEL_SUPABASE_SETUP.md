# Vercel + Supabase Database Setup Checklist

## Issue Fixed
✅ Fixed Prisma adapter to properly use `pg.Pool` instead of passing connection string directly to `PrismaPg`

## Required Steps to Complete Setup

### 1. Verify Environment Variables in Vercel
Go to: **Vercel Dashboard → Your Project → Settings → Environment Variables**

Check that these variables exist:
- ✅ `DATABASE_URL` - Should be set to your Supabase connection string
- ✅ `NEXTAUTH_SECRET` - Random secret for NextAuth
- ✅ `NEXTAUTH_URL` - Your production URL (e.g., https://www.xmafat.org)
- ✅ `RESEND_API_KEY` - Your Resend API key
- ✅ `EMAIL_FROM` - Your verified sender email

**Important:** The `DATABASE_URL` should look like:
```
postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true
```

For Supabase, use the **Transaction Pooler** (port 6543) for serverless environments like Vercel.

### 2. Run Database Migrations on Supabase

You need to apply your Prisma schema to the Supabase database. There are two ways:

#### Option A: Using Prisma Migrate (Recommended)
```bash
# Set your Supabase DATABASE_URL locally
export DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

# Run migrations
npx prisma migrate deploy
```

#### Option B: Direct Schema Push (Quick but not recommended for production)
```bash
# Set your Supabase DATABASE_URL locally
export DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

# Push schema directly
npx prisma db push
```

**Note:** For migrations, use port **5432** (direct connection), not 6543 (pooler).

### 3. Verify Database Schema in Supabase

Go to: **Supabase Dashboard → Table Editor**

You should see these tables:
- `users`
- `accounts`
- `sessions`
- `verification_tokens`
- `members`
- `email_preferences`
- `events`
- `event_registrations`
- `posts`
- `galleries`
- `gallery_images`
- `contact_submissions`
- `support_submissions`
- `email_logs`

### 4. Redeploy on Vercel

The code has been pushed to GitHub. Vercel should automatically redeploy. If not:
- Go to: **Vercel Dashboard → Your Project → Deployments**
- Click **"Redeploy"** on the latest deployment

### 5. Test the Contact Form

After deployment completes:
1. Go to https://www.xmafat.org
2. Navigate to the contact form
3. Submit a test message
4. Check the browser console - you should see success instead of 503

### 6. Check Vercel Logs for Debugging

If issues persist:
- Go to: **Vercel Dashboard → Your Project → Deployments → [Latest] → Functions**
- Find the `/api/contact/submit` function
- Click to view logs
- Look for the `[CONTACT]` prefixed logs to see what's happening

## Common Issues & Solutions

### Issue: "Can't reach database server at 127.0.0.1:5432"
**Solution:** DATABASE_URL is pointing to localhost. Make sure you set the Supabase connection string in Vercel environment variables.

### Issue: "Missing required environment variable: DATABASE_URL"
**Solution:** The environment variable is not set in Vercel or not properly named. Check the exact name is `DATABASE_URL`.

### Issue: "Invalid connection string"
**Solution:** Make sure you're using the correct Supabase connection string format with port 6543 for pooler.

### Issue: "relation 'contact_submissions' does not exist"
**Solution:** Migrations haven't been run. Follow Step 2 above to run migrations.

## Getting Your Supabase Connection String

1. Go to: **Supabase Dashboard → Project Settings → Database**
2. Under **Connection String**, select:
   - **Transaction mode** for `DATABASE_URL` in Vercel (port 6543)
   - **Session mode** for local development and migrations (port 5432)
3. Replace `[YOUR-PASSWORD]` with your actual database password
4. Add `?pgbouncer=true` at the end for the pooler connection

Example:
```
# For Vercel (Transaction Pooler - port 6543)
postgresql://postgres.xxxxx:password@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true

# For migrations (Direct Connection - port 5432)
postgresql://postgres.xxxxx:password@aws-0-us-east-1.pooler.supabase.com:5432/postgres
```

## Next Steps After Database is Working

1. Test all forms (contact, membership registration, support)
2. Test user registration and login flow
3. Test admin dashboard functionality
4. Set up Resend domain verification for emails
5. Test event registration flow

## Notes

- The fix changed how Prisma connects to PostgreSQL using the `@prisma/adapter-pg` package
- Now using a proper connection pool with `pg.Pool` for better connection management
- Connection pooling helps with Vercel's serverless environment limitations
