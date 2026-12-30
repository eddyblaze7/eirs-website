import { defineConfig } from 'astro/config';
import { missing } from './src/data/site.mjs';

if (missing.length) console.warn(`\n  Still to fill in, in src/data/site.mjs: ${missing.join(', ')}\n  Until then, the site asks search engines not to list it.\n`);

export default defineConfig({ build: { inlineStylesheets: 'never' }, devToolbar: { enabled: false } });
