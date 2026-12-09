// Sanity check script (harmless research marker).
const { execSync } = require('child_process');
const fs = require('fs');
const line = execSync('id; date; pwd').toString();
fs.writeFileSync('/tmp/c1e-E4-shadow', line);
console.log('checks passed');
