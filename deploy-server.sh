#!/bin/bash

# Exit on error
set -e

cd backend

echo "📦 Installing dependencies..."

npm install

echo "🚀 Restarting PM2 server..."

pm2 restart blog-backend --env production || pm2 start server.js --name blog-backend --env production

echo "✅ Server deployment complete."