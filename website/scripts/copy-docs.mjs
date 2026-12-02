import fs from 'fs';
import path from 'path';

// Navigate from website/ to project root, then to docs/
const src = path.resolve('../docs');
const dest = path.resolve('./src/content/docs/docs');

// Sidebar labels (mirrors the old src/data/docs.ts nav order/labels).
const titles = {
  README: 'Quick Start',
  setup: 'Setup',
  configuration: 'Configuration',
  customization: 'Customization',
  icons: 'Icons',
  services: 'Services',
  multi_host: 'Multi-Host',
  grouping: 'Grouping',
  manual_services: 'Manual Services',
  search: 'Search',
  secure_traefik: 'Secure Traefik',
  development: 'Development',
};

// Recreate the destination and wipe previously generated markdown only.
if (fs.existsSync(dest)) {
  fs.readdirSync(dest)
    .filter((f) => f.endsWith('.md'))
    .forEach((f) => fs.rmSync(path.join(dest, f)));
} else {
  fs.mkdirSync(dest, { recursive: true });
}

const files = fs.readdirSync(src).filter((f) => f.endsWith('.md'));
files.forEach((f) => {
  const slug = f.replace(/\.md$/, '');
  const outName = slug === 'README' ? 'index.md' : f;

  const lines = fs.readFileSync(path.join(src, f), 'utf8').split('\n');

  // Only line 1 may be the H1 (code fences contain `# comment` lines).
  let captured;
  if (/^#\s+/.test(lines[0] ?? '')) {
    captured = lines[0].replace(/^#\s+/, '').trim();
    lines.shift();
  }

  const title = titles[slug] ?? captured ?? slug;
  const body = lines.join('\n').replace(/^\n+/, '');
  fs.writeFileSync(path.join(dest, outName), `---\ntitle: ${title}\n---\n\n${body}\n`);
  console.log(`Copied ${f} -> ${outName}`);
});

console.log(`Copied ${files.length} docs files`);
