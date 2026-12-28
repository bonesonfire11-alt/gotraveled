// Rewrites every tour destination page as a thin wrapper around the shared
// data-driven template. Run once; idempotent.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

function pageSource(slug) {
  return `import type { Metadata } from 'next';
import TourDestinationPage from '@/components/TourDestinationPage';
import { getTourDestination } from '@/data/tour-destinations';
import { notFound } from 'next/navigation';

const d = getTourDestination('${slug}');

export const metadata: Metadata = {
  title: (d?.title || '${slug}') + ' | GoTraveled',
  description: d?.description || '',
};

export default function Page() {
  if (!d) notFound();
  return <TourDestinationPage d={d} />;
}
`;
}

function scan(dir, basePath) {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) return [];
  return fs
    .readdirSync(abs, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => ({ slug: e.name, dir: path.join(abs, e.name), basePath }));
}

const targets = [...scan('src/app/tours/domestic', 'domestic'), ...scan('src/app/tours/international', 'international')];

let written = 0;
for (const t of targets) {
  const file = path.join(t.dir, 'page.tsx');
  fs.writeFileSync(file, pageSource(t.slug), 'utf8');
  written++;
  console.log('rewrote', t.basePath + '/' + t.slug);
}
console.log('total pages rewritten:', written);
