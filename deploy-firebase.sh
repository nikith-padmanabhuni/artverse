#!/bin/bash

echo "🔥 Deploying Art Verse to Firebase Hosting..."

# Step 1: Check if Firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    echo "❌ Firebase CLI not found. Installing..."
    npm install -g firebase-tools
fi

# Step 2: Check if user is logged in
echo "🔐 Checking Firebase login status..."
if ! firebase projects:list &> /dev/null; then
    echo "❌ Please login to Firebase first:"
    echo "   Run: firebase login"
    echo "   Then run this script again"
    exit 1
fi

# Step 3: Build the project
echo "🔨 Building the project..."
npm run build

# Step 4: Export static files
echo "📤 Exporting static files..."
npm run export

# Step 5: Deploy to Firebase
echo "🚀 Deploying to Firebase Hosting..."
firebase deploy

echo "✅ Deployment complete!"
echo "🌐 Your Art Verse app is now live on Firebase Hosting!"
echo "📱 Check your Firebase Console for the live URL"
