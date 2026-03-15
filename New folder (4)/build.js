const fs = require('fs');
const path = require('path');

console.log('🔨 Building AI Chat Companion for Netlify...');

// Create dist directory if it doesn't exist
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy all files to dist
const filesToCopy = [
  'index.html',
  'styles.css',
  'vite.config.js',
  'package.json'
];

filesToCopy.forEach(file => {
  if (fs.existsSync(file)) {
    fs.copyFileSync(file, path.join(distDir, file));
    console.log(`📄 Copied ${file} to dist/`);
  }
});

// Copy src directory
const srcDir = path.join(__dirname, 'src');
const distSrcDir = path.join(distDir, 'src');

if (fs.existsSync(srcDir)) {
  // Create dist/src directory
  if (!fs.existsSync(distSrcDir)) {
    fs.mkdirSync(distSrcDir, { recursive: true });
  }

  // Copy all files from src to dist/src
  const copyRecursive = (src, dest) => {
    const items = fs.readdirSync(src);
    items.forEach(item => {
      const srcPath = path.join(src, item);
      const destPath = path.join(dest, item);
      
      if (fs.statSync(srcPath).isDirectory()) {
        if (!fs.existsSync(destPath)) {
          fs.mkdirSync(destPath, { recursive: true });
        }
        copyRecursive(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    });
  };

  copyRecursive(srcDir, distSrcDir);
  console.log('📁 Copied src/ directory to dist/src/');
}

console.log('✅ Build completed! Ready for Netlify deployment.');