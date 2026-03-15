#!/bin/bash

echo "🚀 Starting deployment process..."

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install git first."
    exit 1
fi

# Initialize git if not already
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
fi

# Add all files
echo "📁 Adding files to git..."
git add .

# Commit changes
echo "💾 Committing changes..."
git commit -m "feat: Initial commit - AI Chat Companion with Gemini API integration"

# Check if remote exists
if ! git remote | grep -q "origin"; then
    echo "🌐 Adding GitHub remote..."
    git remote add origin https://github.com/Aryana12rj/ai-chat-companion.git
fi

# Push to GitHub
echo "📤 Pushing to GitHub..."
git push -u origin main

echo "✅ Deployment complete!"
echo ""
echo "📋 Next steps:"
echo "1. Visit: https://github.com/Aryana12rj/ai-chat-companion"
echo "2. Go to: https://netlify.com"
echo "3. Connect your GitHub repository"
echo "4. Set build command: npm run build"
echo "5. Set publish directory: dist"
echo ""
echo "🌐 Your app will be live at: https://your-app-name.netlify.app"