// Finds the pages that link a given built stylesheet, so each build scans only its own pages.
const fs = require('fs');
const path = require('path');

const siteRoot = path.join(__dirname, '..');
const skip = new Set(['node_modules', 'tailwind', '.git', '.claude', 'internal', 'marketing']);

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (entry.name.startsWith('_backup') || skip.has(entry.name)) return [];
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') && !entry.name.includes('.backup') ? [full] : [];
  });
}

module.exports = function pagesLinking(stylesheet) {
  const pattern = new RegExp(`href="(\\.\\./)*css/${stylesheet.replace('.', '\\.')}(\\?|")`);
  return htmlFiles(siteRoot).filter(file => pattern.test(fs.readFileSync(file, 'utf8')));
};
