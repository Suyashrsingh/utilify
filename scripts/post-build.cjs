const fs = require('fs');
const path = require('path');

const dist404 = path.join(__dirname, '../dist/404.html');
const dist200 = path.join(__dirname, '../dist/200.html');

if (fs.existsSync(dist404)) {
  fs.copyFileSync(dist404, dist200);
  console.log('✅ Fallback router asset copied to dist/200.html');
}
