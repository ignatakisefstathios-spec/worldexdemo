#!/bin/bash

# Worldex Mini App - Vercel Deployment Script
# Usage: ./deploy.sh

echo "🚀 Worldex Mini App Deployment"
echo "================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js first."
    exit 1
fi

echo "✓ Node.js found: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install npm first."
    exit 1
fi

echo "✓ npm found: $(npm --version)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Build the project
echo ""
echo "🔨 Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✓ Build successful!"
else
    echo "❌ Build failed. Check the errors above."
    exit 1
fi

# Check if Vercel CLI is installed
if command -v vercel &> /dev/null; then
    echo ""
    echo "🌐 Deploying to Vercel..."
    vercel --prod
else
    echo ""
    echo "🌐 Vercel CLI not found. Install with: npm i -g vercel"
    echo "   Or manually deploy the 'dist' folder to vercel.com"
    echo ""
    echo "✓ Build complete! dist/ folder is ready for deployment."
fi

echo ""
echo "🎉 Deployment process complete!"
echo ""
echo "Next steps:"
echo "1. Get your Vercel URL"
echo "2. Test on mobile"
echo "3. Submit to World App Mini App Store"
