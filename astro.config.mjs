// @ts-check
import { defineConfig } from 'astro/config';

// Static site: Astro writes plain HTML to dist/, which the Cloudflare Worker serves (see wrangler.jsonc).
export default defineConfig({
  site: 'https://playaloha.app',
  publicDir: './static',
  outDir: './dist',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
