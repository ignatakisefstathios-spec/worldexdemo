#!/bin/bash

# Worldex Mini App - Image Generation Script
# This script opens the HTML generators in your default browser for screenshot capture

echo "🎨 Worldex Image Generator"
echo "=========================="
echo ""

# Get the directory where this script is located
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo "Opening HTML generators in your browser..."
echo ""
echo "📸 INSTRUCTIONS:"
echo "   1. Take a screenshot of each page"
echo "   2. Save as PNG files"
echo "   3. Upload to World App developer portal"
echo ""

# Open content card generator
echo "Opening Content Card generator (348×240)..."
if command -v open > /dev/null; then
    # macOS
    open "$DIR/assets/content-card.html"
elif command -v xdg-open > /dev/null; then
    # Linux
    xdg-open "$DIR/assets/content-card.html"
elif command -v start > /dev/null; then
    # Windows
    start "$DIR/assets/content-card.html"
else
    echo "⚠️  Could not open browser automatically."
    echo "   Please open manually: assets/content-card.html"
fi

# Wait a moment
sleep 2

# Open meta tag generator
echo "Opening Meta Tag generator (1200×630)..."
if command -v open > /dev/null; then
    open "$DIR/assets/meta-tag.html"
elif command -v xdg-open > /dev/null; then
    xdg-open "$DIR/assets/meta-tag.html"
elif command -v start > /dev/null; then
    start "$DIR/assets/meta-tag.html"
fi

echo ""
echo "✅ HTML generators opened!"
echo ""
echo "Next steps:"
echo "1. Screenshot the Content Card page (348×240)"
echo "2. Screenshot the Meta Tag page (1200×630)"
echo "3. Save both as PNG files"
echo "4. Upload to developer portal"
echo ""
read -p "Press Enter to exit..."
