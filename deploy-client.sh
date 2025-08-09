#!/bin/bash

# Exit on error
set -e

cd frontend

echo "📦 Installing dependencies..."

npm install

echo "🧱 Building client..."

npm run build

echo "📂 Copying client build to backend public directory..."

cp -r build/* /var/www/blog

echo "✅ Client deployment complete."