#!/bin/bash

# YUGZBOT Activity Tracker - Start Script
# Quick start for the application

set -e

echo "🤖 YUGZBOT Activity Tracker"
echo "=============================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check if build exists
if [ ! -d ".next" ]; then
    echo "🔨 Building application..."
    npm run build
    echo ""
fi

# Start the application
echo "🚀 Starting production server..."
echo "📍 Access at: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop"
echo ""

npm start
