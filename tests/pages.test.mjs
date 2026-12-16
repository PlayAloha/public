// Checks the built site in dist/ (npm test runs `astro build` first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { markdown } from '../src/lib/markdown.mjs';

const dist = 'dist';
const sections = ['jogos', 'blog', 'novidades'];

async function guideUrls() {
  const urls = [];
  for (const section of sections) {
    for (const entry of await readdir(path.join(dist, section), { withFileTypes: true })) {
      if (entry.isDirectory()) urls.push(`/${section}/${entry.name}/`);
    }
  }
  return urls;
}

test('guias, blog e novidades saem com SEO completo, no sitemap e no llms.txt', async () => {
  const urls = await guideUrls();
  assert.ok(urls.length >= 12, `esperava 12 guias ou mais, achei ${urls.length}`);
  const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
  const llms = await readFile(path.join(dist, 'llms.txt'), 'utf8');
  const known = new Set([...urls, ...sections.map((section) => `/${section}/`)]);
  for (const url of [...urls, ...sections.map((section) => `/${section}/`), '/']) {
    const html = await readFile(path.join(dist, url, 'index.html'), 'utf8');
    assert.equal(html.match(/<h1[ >]/g)?.length, 1, `${url}: um h1 só`);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://playaloha.app${url}">`), `${url}: canonical`);
    assert.match(html, /<meta name="description" content="[^"]{60,}">/, `${url}: descrição`);
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json);
    for (const [, href] of html.matchAll(/href="(\/(?:jogos|blog|novidades)\/[^"#]*)"/g)) assert.ok(known.has(href), `${url}: link quebrado ${href}`);
  }
  for (const url of urls) {
    assert.ok(sitemap.includes(`https://playaloha.app${url}`), `${url} no sitemap`);
    assert.ok(llms.includes(`https://playaloha.app${url}`), `${url} no llms.txt`);
  }
  const impostor = await readFile(path.join(dist, 'jogos/impostor/index.html'), 'utf8');
  assert.match(impostor, /"@type":"FAQPage"/);
  assert.match(impostor, /4 a 10 pessoas/);
});

test('o markdown escapa HTML do texto e monta FAQ a partir das perguntas', () => {
  const { html, faq } = markdown('Texto com <script> e **negrito**.\n\n## Perguntas frequentes\n\n### Precisa de internet?\nNão.');
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /<strong>negrito<\/strong>/);
  assert.deepEqual(faq, [{ q: 'Precisa de internet?', a: 'Não.' }]);
});
