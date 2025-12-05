#!/bin/bash

# JAC Logo Setup Script
# This script helps you save your logo to the correct location

echo "🎨 JAC Logo Setup"
echo "===================="
echo ""
echo "Please drag and drop your JAC logo file here, then press Enter:"
read LOGO_PATH

# Remove any quotes or escape characters
LOGO_PATH=$(echo "$LOGO_PATH" | tr -d "'\"")

# Check if file exists
if [ ! -f "$LOGO_PATH" ]; then
    echo "❌ Error: File not found at $LOGO_PATH"
    exit 1
fi

# Create images directory if it doesn't exist
mkdir -p public/images

# Copy the file
cp "$LOGO_PATH" public/images/jac-logo.png

if [ $? -eq 0 ]; then
    echo "✅ Logo saved successfully!"
    echo "📍 Location: public/images/jac-logo.png"
    echo ""
    echo "Next steps:"
    echo "1. Refresh your browser at http://localhost:3000"
    echo "2. Your logo should now appear in the navigation, hero, and footer"
    echo ""
    echo "🎉 All done!"
else
    echo "❌ Error: Failed to copy logo"
    exit 1
fi


