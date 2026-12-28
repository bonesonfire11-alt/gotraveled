const fs = require('fs');
const path = require('path');

function scanDir(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) scanDir(p, files);
    else if (e.name === 'page.tsx') files.push(p);
  }
  return files;
}

const pages = scanDir('src/app');
const report = [];
for (const p of pages) {
  const content = fs.readFileSync(p, 'utf8');
  const rel = p.split(path.sep).join('/').replace('src/app', '').replace('/page.tsx', '') || '/';
  const ctas = {
    affiliate: /tpx\.lu|affiliate|sponsored/.test(content),
    internalCta: /btn-primary|btn-secondary|cta/i.test(content),
    widget: /Widget/.test(content),
    dealAlert: /DealAlert/.test(content),
    tickets: /TicketsCTA/.test(content),
    bookingLink: /booking\.com/.test(content),
    tel: /tel:/.test(content),
    linkCount: (content.match(/href=/g) || []).length,
  };
  const hasAny = Object.entries(ctas).filter(([k]) => k !== 'linkCount').some(([, v]) => v);
  report.push({ page: rel, ...ctas, none: !hasAny });
}

console.log('=== PAGES WITH NO CTA AT ALL ===');
report.filter(r => r.none).forEach(r => console.log(' ' + r.page));
console.log('');
console.log('=== PAGES WITH NO MONEY PATH (no affiliate/widget/dealalert/tickets/tel) ===');
report.filter(r => !r.affiliate && !r.bookingLink && !r.widget && !r.dealAlert && !r.tickets && !r.tel && !r.none).forEach(r => console.log(' ' + r.page + ' (links: ' + r.linkCount + ')'));
console.log('');
console.log('total pages scanned:', report.length);
