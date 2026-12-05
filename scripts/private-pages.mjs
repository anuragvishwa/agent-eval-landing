// Write a static entry for each private prospect page, e.g. dist/for/hydraquip/index.html,
// so the URL works on any static host and is marked noindex. Runs before the
// landing page is prerendered, while dist/index.html still has an empty root.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://lumniverse.com';

const PAGES = [
  {
    path: '/for/hydraquip',
    title: 'Lumni for Hydraquip',
    description: 'A short film made for Hydraquip: AI agents that handle the manual work around your ERP. Supplier changes, customer POs, quotes and transfers, approved by your team.',
    image: '/for/hydraquip/og.jpg',
  },
];

const template = await readFile(`${root}dist/index.html`, 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const p of PAGES) {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.description)}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(p.title)}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(p.description)}" />`)
    .replace(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${SITE}${p.image}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${SITE}${p.path}" />`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${SITE}${p.path}" />`)
    // Structured data and agent-facing links describe the public site, not this page.
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
    .replace(/<link rel="alternate"[^>]*>\s*/g, '');
  html = html.replace('<head>', '<head>\n    <meta name="robots" content="noindex, nofollow" />');
  if (!html.includes('<div id="root"></div>')) throw new Error('private-pages: expected an empty #root');
  await mkdir(`${root}dist${p.path}`, { recursive: true });
  // Both forms, so /for/x and /for/x/ get this HTML on hosts with or without clean URLs.
  await writeFile(`${root}dist${p.path}/index.html`, html);
  await writeFile(`${root}dist${p.path}.html`, html);
  console.log(`private-pages: wrote dist${p.path}/index.html and dist${p.path}.html`);
}
