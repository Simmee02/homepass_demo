import { build } from 'vite';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// A temporary bundle inside this project can resolve the existing node_modules.
const temporary = await mkdtemp(resolve('.prerender-'));
try {
  await build({ build: { ssr: 'src/prerender.tsx', outDir: temporary, emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'entry.mjs' } } } });
  const { render } = await import(pathToFileURL(resolve(temporary, 'entry.mjs')).href);
  const { html, jsonld } = render();
  const target = resolve('dist/index.html');
  const template = await readFile(target, 'utf8');
  if (!template.includes('<div id="root"></div>')) throw new Error('Missing prerender root');
  await writeFile(target, template.replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
    .replace('</head>', () => `<script type="application/ld+json">${jsonld}</script></head>`));
  console.log('Prerendered / using the same Intro component and FAQ data as the browser.');
} finally {
  await rm(temporary, { recursive: true, force: true });
}
