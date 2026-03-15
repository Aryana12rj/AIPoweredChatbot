#!/bin/bash
# Quick deployment commands

# Install dependencies
npm install

# Build for production
npm run build

# Test locally
npm run dev

# Deploy to Netlify (after connecting repo)
# Netlify will automatically build when you push to main branch