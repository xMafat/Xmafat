#!/bin/bash

# Run Supabase Migrations Script
# This script helps you run Prisma migrations on your Supabase database

echo "🚀 Supabase Migration Runner"
echo "============================"
echo ""

# Check if DATABASE_URL is set
if [ -z "$DATABASE_URL" ]; then
    echo "❌ DATABASE_URL is not set!"
    echo ""
    echo "Please set your Supabase DATABASE_URL first:"
    echo "export DATABASE_URL=\"postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres\""
    echo ""
    echo "Get your connection string from:"
    echo "Supabase Dashboard → Project Settings → Database → Connection String (Session mode, port 5432)"
    exit 1
fi

echo "✅ DATABASE_URL is set"
echo "Connection string: ${DATABASE_URL:0:50}..."
echo ""

# Check if it's pointing to Supabase
if [[ $DATABASE_URL == *"supabase.com"* ]]; then
    echo "✅ Detected Supabase connection"
else
    echo "⚠️  Warning: DATABASE_URL doesn't appear to be a Supabase URL"
    read -p "Continue anyway? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo ""
echo "Running Prisma migrations..."
echo "----------------------------"

# Run migrations
npx prisma migrate deploy

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Migrations completed successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Go to Supabase Dashboard → Table Editor"
    echo "2. Verify all tables exist (users, members, events, etc.)"
    echo "3. Redeploy on Vercel if auto-deploy didn't trigger"
    echo "4. Test the contact form at https://www.xmafat.org"
else
    echo ""
    echo "❌ Migration failed!"
    echo ""
    echo "Common issues:"
    echo "- DATABASE_URL pointing to localhost instead of Supabase"
    echo "- Wrong port (use 5432 for migrations, not 6543)"
    echo "- Invalid password or connection string"
    echo "- Network/firewall blocking connection to Supabase"
    exit 1
fi
