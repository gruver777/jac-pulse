#!/bin/bash

# Convert Black JAC Logo to White
# This script helps convert your black logo to white for use on dark backgrounds

echo "🎨 JAC Logo Color Converter"
echo "============================"
echo ""

# Check if ImageMagick is installed
if ! command -v convert &> /dev/null; then
    echo "⚠️  ImageMagick not found."
    echo ""
    echo "📖 Manual Conversion Instructions:"
    echo ""
    echo "METHOD 1 - Using Preview (Mac):"
    echo "  1. Open your black JAC logo in Preview"
    echo "  2. Go to Tools → Adjust Color"
    echo "  3. Move 'Exposure' slider to maximum (right)"
    echo "  4. Adjust until logo appears white"
    echo "  5. Export as PNG"
    echo "  6. Save as: public/images/jac-logo.png"
    echo ""
    echo "METHOD 2 - Using Photopea (Online, Free):"
    echo "  1. Go to: https://www.photopea.com"
    echo "  2. Open → Select your logo file"
    echo "  3. Image → Adjustments → Invert"
    echo "  4. File → Export As → PNG"
    echo "  5. Save as: public/images/jac-logo.png"
    echo ""
    echo "METHOD 3 - Install ImageMagick, then run this script again:"
    echo "  brew install imagemagick"
    echo ""
    exit 1
fi

echo "Please drag and drop your BLACK JAC logo file here, then press Enter:"
read LOGO_PATH

# Remove quotes
LOGO_PATH=$(echo "$LOGO_PATH" | tr -d "'\"" | xargs)

# Check if file exists
if [ ! -f "$LOGO_PATH" ]; then
    echo "❌ Error: File not found at: $LOGO_PATH"
    exit 1
fi

echo ""
echo "Converting to white logo..."

# Create output directory
mkdir -p public/images

# Convert: make black areas white, preserve transparency
convert "$LOGO_PATH" \
    -negate \
    public/images/jac-logo.png

if [ $? -eq 0 ]; then
    echo "✅ Logo converted successfully!"
    echo "📍 Saved to: public/images/jac-logo.png"
    echo ""
    echo "🎉 Next steps:"
    echo "   1. Refresh your browser at http://localhost:3000"
    echo "   2. Your white logo should now be visible!"
    echo ""
else
    echo "❌ Error: Conversion failed"
    exit 1
fi


