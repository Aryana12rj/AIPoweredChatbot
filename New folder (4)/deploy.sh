#!/bin/bash

echo "🚀 Deploying AI Chat Companion to GitHub..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "Initializing git repository..."
    git init
fi

# Add all files
git add .

# Commit changes
git commit -m "feat: Initial commit - AI Chat Companion with Gemini API integration"

# Add remote if not exists
if ! git remote | grep -q "origin"; then
    echo "Adding GitHub remote..."
    git remote add origin https://github.com/Aryana12rj/ai-chat-companion.git
fi

# Push to GitHub
echo "Pushing to GitHub..."
git push -u origin main

echo "✅ Deployment complete! Visit: https://github.com/Aryana12rj/ai-chat-companion"