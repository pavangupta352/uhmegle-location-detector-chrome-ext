// Simple Node.js script to generate icons
// Run: node generate-icons.js

const fs = require('fs');

// Create simple PNG files with a colored square
function createSimplePNG(size, filename) {
    // PNG header and data for a simple colored square
    // This creates a purple/blue gradient square

    const canvas = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
            </linearGradient>
        </defs>
        <rect width="${size}" height="${size}" fill="url(#grad)" />
        <circle cx="${size/2}" cy="${size/2}" r="${size*0.35}" fill="white" />
        <text x="${size/2}" y="${size/2}" font-size="${size*0.5}" text-anchor="middle" dominant-baseline="middle">📍</text>
    </svg>
    `;

    fs.writeFileSync(filename.replace('.png', '.svg'), canvas);
    console.log(`Created ${filename.replace('.png', '.svg')}`);
    console.log(`Note: You'll need to convert SVG to PNG manually or use the create-icons.html file`);
}

createSimplePNG(16, 'icon16.png');
createSimplePNG(48, 'icon48.png');
createSimplePNG(128, 'icon128.png');

console.log('\n✓ SVG icons created!');
console.log('\nTo create PNG icons:');
console.log('1. Open create-icons.html in Chrome, OR');
console.log('2. Use an online SVG to PNG converter, OR');
console.log('3. Just use any 📍 or 🌍 emoji icon you like!');
