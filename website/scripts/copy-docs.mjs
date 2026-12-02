import fs from 'fs';
import path from 'path';

// Navigate from website/ to project root, then to docs/
const src = path.resolve('../docs');
const dest = path.resolve('./src/content/docs/docs');

// Docs media lives in the docs tree. It is copied into the website at build
// time so the two stay independent and the website can be extracted later.
const mediaSrc = path.join(src, '_media');
const assetsDest = path.resolve('./src/assets');
const publicMediaDest = path.resolve('./public/_media');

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

// Recreate a generated directory. A symlink is unlinked rather than followed, so
// a stale media symlink can never wipe the docs sources.
function resetDir(dir) {
  try {
    const stat = fs.lstatSync(dir);
    if (stat.isSymbolicLink()) fs.unlinkSync(dir);
    else fs.rmSync(dir, { recursive: true, force: true });
  } catch {
    // Directory does not exist yet.
  }
  fs.mkdirSync(dir, { recursive: true });
}

resetDir(dest);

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

// Copy docs media into the website: everything under src/assets for image
// imports, and the logo into public/ for the favicon.
resetDir(assetsDest);
resetDir(publicMediaDest);
if (fs.existsSync(mediaSrc)) {
  for (const f of fs.readdirSync(mediaSrc)) {
    const from = path.join(mediaSrc, f);
    if (!fs.statSync(from).isFile()) continue;
    fs.copyFileSync(from, path.join(assetsDest, f));
  }
  const logo = path.join(mediaSrc, 'gopher.svg');
  if (fs.existsSync(logo)) {
    fs.copyFileSync(logo, path.join(publicMediaDest, 'gopher.svg'));
  }
  console.log(`Copied media from ${mediaSrc}`);
}

console.log(`Copied ${files.length} docs files`);
