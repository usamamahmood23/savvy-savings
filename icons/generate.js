const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

function drawIcon(size, maskable = false) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  if (maskable) {
    // Full bleed green background (safe zone handled via smaller font)
    ctx.fillStyle = '#16A34A';
    ctx.fillRect(0, 0, size, size);
  } else if (size <= 48) {
    // Too small for rounded corners — plain filled square
    ctx.fillStyle = '#16A34A';
    ctx.fillRect(0, 0, size, size);
  } else {
    // Rounded square on transparent background
    const radius = size * 0.225;
    ctx.beginPath();
    ctx.moveTo(radius, 0);
    ctx.lineTo(size - radius, 0);
    ctx.quadraticCurveTo(size, 0, size, radius);
    ctx.lineTo(size, size - radius);
    ctx.quadraticCurveTo(size, size, size - radius, size);
    ctx.lineTo(radius, size);
    ctx.quadraticCurveTo(0, size, 0, size - radius);
    ctx.lineTo(0, radius);
    ctx.quadraticCurveTo(0, 0, radius, 0);
    ctx.closePath();
    ctx.fillStyle = '#16A34A';
    ctx.fill();
  }

  // Draw "S"
  const fontSize = maskable ? size * 0.38 : size * 0.58;
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${fontSize}px serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('S', size / 2, size / 2 + fontSize * 0.04);

  return canvas.toBuffer('image/png');
}

// Generate regular icons
const sizes = [16, 32, 48, 57, 60, 72, 76, 96, 114, 120, 128, 144, 152, 167, 180, 192, 256, 384, 512];
sizes.forEach(size => {
  const buf = drawIcon(size, false);
  fs.writeFileSync(path.join(__dirname, `icon-${size}.png`), buf);
  console.log(`✓ icon-${size}.png`);
});

// Generate maskable icons
[192, 512].forEach(size => {
  const buf = drawIcon(size, true);
  fs.writeFileSync(path.join(__dirname, `icon-${size}-maskable.png`), buf);
  console.log(`✓ icon-${size}-maskable.png`);
});

console.log('\nAll icons generated successfully!');
