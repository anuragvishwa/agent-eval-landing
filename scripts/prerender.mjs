// After `vite build` and the SSR build of src/entry-server.jsx, write the
// landing page's HTML into dist/index.html so the served HTML carries the text.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const { render } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`).href);

const file = `${root}dist/index.html`;
const html = await readFile(file, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);
const app = render();
await writeFile(file, html.replace(marker, `<div id="root">${app}</div>`));
await rm(`${root}dist-ssr`, { recursive: true, force: true });

const words = app.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
console.log(`prerender: dist/index.html now carries ${words} words of text`);
