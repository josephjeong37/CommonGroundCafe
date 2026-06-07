import fs from 'fs';
import path from 'path';

const distPath = path.join(process.cwd(), 'dist');

// Ensure dist directory exists
if (!fs.existsSync(distPath)) {
  fs.mkdirSync(distPath, { recursive: true });
}

// Copy index.html to dist/index.html
fs.copyFileSync(
  path.join(process.cwd(), 'index.html'),
  path.join(distPath, 'index.html')
);

console.log('Production static build completed! Compiled files copied to /dist.');
