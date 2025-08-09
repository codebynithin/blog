#!/bin/bash

# Exit on error
set -e

cd backend

echo "📦 Installing dependencies..."

npm install

echo "🚀 Restarting PM2 server..."

pm2 restart blog-backend || pm2 start backend/server.js --name blog-backend

echo "✅ Server deployment complete."