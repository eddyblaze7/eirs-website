import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { missing } from './src/data/site.mjs';

if (missing.length) console.warn(`\n  Still to fill in, in src/data/site.mjs: ${missing.join(', ')}\n  Until then, the site asks search engines not to list it.\n`);

// Lets the browser run only the scripts that this build made (Content-Security-Policy in dist/_headers).
const allowOwnScripts = {
  name: 'allow-own-scripts',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      const hashes = new Set();
      for (const file of await readdir(root, { recursive: true })) {
        if (!file.endsWith('.html')) continue;
        for (const [, code] of (await readFile(root + file, 'utf8')).matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g))
          hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
      }
      const headers = await readFile(root + '_headers', 'utf8');
      await writeFile(root + '_headers', headers.replace("script-src 'self'", ["script-src 'self'", ...hashes].join(' ')));
    },
  },
};

export default defineConfig({
  integrations: [react(), allowOwnScripts],
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
