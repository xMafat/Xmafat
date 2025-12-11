#!/bin/bash
# Helper script to update DATABASE_URL in .env file
# Usage: ./update-database-url.sh YOUR_PASSWORD

if [ -z "$1" ]; then
    echo "Usage: ./update-database-url.sh YOUR_POSTGRES_PASSWORD"
    exit 1
fi

PASSWORD=$1
sed -i 's|DATABASE_URL="postgresql://postgres:.*@localhost:5432/xmafat|DATABASE_URL="postgresql://postgres:'"$PASSWORD"'@localhost:5432/xmafat|' .env

echo "✓ Updated DATABASE_URL in .env file"
echo "Current DATABASE_URL:"
grep DATABASE_URL .env
