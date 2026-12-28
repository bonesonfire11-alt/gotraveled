// Normalizes page widths: strips max-w-* overrides off container-custom so
// every section on every page shares the same max-w-7xl rails. Width caps for
// readability are then re-added INNER where needed (handled per-file after).
const fs = require('fs');
const path = require('path');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules') walk(p, out);
    else if (e.name.endsWith('.tsx')) out.push(p);
  }
  return out;
}

const files = [...walk('src/app'), ...walk('src/components')];
let totalChanges = 0;
for (const f of files) {
  let src = fs.readFileSync(f, 'utf8');
  const before = src;
  // strip max-w-Nxl that directly follows container-custom (with optional other classes between)
  src = src.replace(/container-custom((?:\s+(?!max-w)[\w/!-]+)*)\s+max-w-\d+xl/g, 'container-custom$1');
  // collapse any resulting double spaces inside class strings
  src = src.replace(/container-custom\s{2,}/g, 'container-custom ');
  src = src.replace(/container-custom\s+"/g, 'container-custom"');
  if (src !== before) {
    fs.writeFileSync(f, src, 'utf8');
    const count = (before.match(/container-custom[^\n"]*max-w-\d+xl/g) || []).length;
    console.log('normalized:', f.replace(/\\/g, '/'), '(' + count + ')');
    totalChanges += count;
  }
}
console.log('total sections normalized:', totalChanges);
