#!/bin/bash
# Quick Start Script for Computer Parts E-Commerce Platform

echo "============================================"
echo "Computer Parts E-Commerce - Quick Start"
echo "============================================"
echo ""

# Check Node.js
echo "Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not installed. Please install Node.js 16+ from https://nodejs.org"
    exit 1
fi
echo "✅ Node.js $(node -v) installed"
echo ""

# Install dependencies
echo "Installing dependencies..."
npm install
if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi
echo ""

# Seed database
echo "Seeding database with sample products..."
npm run seed --workspace=server
if [ $? -eq 0 ]; then
    echo "✅ Database seeded successfully"
else
    echo "⚠️ Database seeding skipped (MongoDB may not be running)"
fi
echo ""

echo "============================================"
echo "Setup Complete!"
echo "============================================"
echo ""
echo "Start development servers with:"
echo "  npm run dev"
echo ""
echo "Then open:"
echo "  Frontend: http://localhost:5173"
echo "  Backend:  http://localhost:5000"
echo ""
echo "Create a test account and start shopping!"
