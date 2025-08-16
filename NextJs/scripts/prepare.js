// scripts/prepare.js
if (process.env.NODE_ENV === 'development') {
  const { execSync } = require('child_process');
  execSync('husky install NextJs/.husky', { stdio: 'inherit' });
}
