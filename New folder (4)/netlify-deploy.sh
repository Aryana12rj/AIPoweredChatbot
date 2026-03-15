#!/bin/bash
# Netlify Deployment Script for AI Chat Companion

echo "🚀 Preparing AI Chat Companion for Netlify deployment..."

# Create build folder if it doesn't exist
mkdir -p build

# Create package.json for Netlify
cat > package.json << 'EOF'
{
  "name": "ai-chat-companion",
  "version": "1.0.0",
  "description": "A clean, single-page AI chatbot interface for Gemini API",
  "main": "index.html",
  "scripts": {
    "build": "echo 'No build process needed - static HTML/JS site'",
    "dev": "echo 'Run with live server or similar'"
  },
  "keywords": ["chat", "ai", "gemini", "react", "tailwind"],
  "author": "AI Chat Companion",
  "license": "MIT",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.263.1",
    "tailwindcss": "^3.3.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^1.14.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "typescript": "^5.0.0"
  }
}
EOF

# Create netlify.toml configuration
cat > netlify.toml << 'EOF'
[build]
  publish = "dist"
  command = "npm run build"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
EOF

# Create build script
cat > build.sh << 'EOF'
#!/bin/bash
echo "📦 Building AI Chat Companion for Netlify..."

# Create dist directory
mkdir -p dist

# Copy all source files to dist
cp -r src/* dist/
cp index.html dist/
cp styles.css dist/
cp vite.config.js dist/

echo "✅ Build completed! Files are in dist/"
EOF

# Make build script executable
chmod +x build.sh

echo "✅ Netlify configuration files created!"
echo ""
echo "📋 To deploy to Netlify:"
echo "1. Push this code to a GitHub repository"
echo "2. Go to https://netlify.com"
echo "3. Connect your GitHub repo"
echo "4. Set build command: ./build.sh"
echo "5. Set publish directory: dist"
echo ""
echo "🌐 Your app will be live at: https://your-app-name.netlify.app"