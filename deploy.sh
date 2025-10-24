#!/bin/bash

echo "🚀 Starting Art Verse Deployment Process..."

# Step 1: Clean previous builds
echo "🧹 Cleaning previous builds..."
rm -rf .next
rm -rf out

# Step 2: Install dependencies
echo "📦 Installing dependencies..."
npm install

# Step 3: Build the project
echo "🔨 Building the project..."
npm run build

# Step 4: Export static files
echo "📤 Exporting static files..."
npm run export

# Step 5: Create deployment package
echo "📦 Creating deployment package..."
cd out
tar -czf ../artverse-deployment.tar.gz .
cd ..

echo "✅ Deployment files ready!"
echo "📁 Upload the contents of the 'out' folder to your Hostinger public_html directory"
echo "🌐 Your site will be available at your domain name"

echo ""
echo "📋 Next steps:"
echo "1. Upload contents of 'out' folder to Hostinger public_html"
echo "2. Set file permissions (755 for folders, 644 for files)"
echo "3. Configure environment variables in Hostinger"
echo "4. Test your website"
