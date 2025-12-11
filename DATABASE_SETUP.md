# Database Setup Instructions

## Current Status
✅ Database `xmafat` exists in PostgreSQL
✅ Prisma Client import is fixed
⏳ Need to update DATABASE_URL with correct password

## Update DATABASE_URL

The current DATABASE_URL in `.env` uses a placeholder password. Update it with your actual PostgreSQL password.

### Option 1: Edit .env directly
Open `.env` and update this line:
```
DATABASE_URL="postgresql://postgres:YOUR_ACTUAL_PASSWORD@localhost:5432/xmafat?sslmode=disable"
```

Replace `YOUR_ACTUAL_PASSWORD` with your PostgreSQL password.

### Option 2: Use the helper script
```bash
./update-database-url.sh YOUR_ACTUAL_PASSWORD
```

## Next Steps

After updating the password:
1. Restart your Next.js dev server
2. Run migrations: `npx prisma migrate dev` or `npx prisma db push`
