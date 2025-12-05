#!/bin/bash

# JAC Logo Verification Script
# Checks if your logo is saved and displays status

echo ""
echo "🔍 JAC Logo Status Check"
echo "========================"
echo ""

LOGO_PATH="/Users/williamgruver/jac-pulse/public/images/jac-logo.png"

if [ -f "$LOGO_PATH" ]; then
    echo "✅ SUCCESS! Logo file found!"
    echo ""
    echo "📍 Location: $LOGO_PATH"
    echo "📏 Size: $(du -h "$LOGO_PATH" | cut -f1)"
    echo ""
    echo "🎉 Your logo is ready!"
    echo ""
    echo "Next steps:"
    echo "  1. Open http://localhost:3000 in your browser"
    echo "  2. Press Cmd+Shift+R to hard refresh"
    echo "  3. Your white JAC logo should appear in:"
    echo "     • Navigation bar (top left)"
    echo "     • Hero section (center, large)"
    echo "     • Footer (bottom)"
    echo ""
    echo "Opening website now..."
    sleep 2
    open http://localhost:3000
else
    echo "⏳ Logo file not found yet"
    echo ""
    echo "📍 Expected location: $LOGO_PATH"
    echo ""
    echo "💡 TO SAVE YOUR LOGO:"
    echo "  1. Right-click the white JAC logo in the chat"
    echo "  2. Select 'Save Image As...'"
    echo "  3. Navigate to: /Users/williamgruver/jac-pulse/public/images/"
    echo "  4. Name it: jac-logo.png"
    echo "  5. Run this script again to verify!"
    echo ""
    echo "Opening images folder for you..."
    open /Users/williamgruver/jac-pulse/public/images
fi

echo ""


