const fs = require('fs');
const path = require('path');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules') walk(p, out);
    else if (e.name === 'page.tsx') out.push(p);
  }
  return out;
}

const pages = walk('src/app');
for (const p of pages.sort()) {
  const src = fs.readFileSync(p, 'utf8');
  const widths = [...new Set([...src.matchAll(/max-w-\d+xl|max-w-xl|max-w-none/g)].map((m) => m[0]))];
  const usesContainer = src.includes('container-custom');
  const rel =
    '/' +
    path
      .relative(path.join('src', 'app'), p)
      .replace(/\\/g, '/')
      .replace('/page.tsx', '')
      .replace(/^page\.tsx$/, '');
  console.log(rel.padEnd(45), (usesContainer ? 'container' : 'NO-CONTAINER').padEnd(14), widths.join(' '));
}
