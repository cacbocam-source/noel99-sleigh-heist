// Check the generated page as well as the files that become public in Git.
// Do not print matching addresses in the build logs.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const address = /[a-z0-9_+.-]@[a-z0-9.-]+\.[a-z]{2,}\b|mailto\s*:/i;
function check(file) {
  if (fs.lstatSync(file).isDirectory()) {
    for (const name of fs.readdirSync(file)) {
      if (!name.startsWith('.env') && !['.git','.netlify','node_modules','.DS_Store'].includes(name)) check(path.join(file,name));
    }
    return;
  }
  if (/\.(?:jpg|png|webp|mp3)$/i.test(file)) return;
  assert(!address.test(fs.readFileSync(file, 'utf8')), 'Remove email contact details from '+file);
}
check('.');
console.log('No plain-text email or email links found in project files');
