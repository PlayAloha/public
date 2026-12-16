import { allPages, SITE, SECTIONS, isoDate } from '../lib/site.mjs';
import { LEGAL, LANG_META } from '../i18n/ui.mjs';

// Every public page, with hreflang alternates for pages that exist in PT, EN and ES.
export async function GET() {
  const today = isoDate(new Date());
  const pages = await allPages();
  const translated = [{ pt: '/', en: '/en/', es: '/es/' }, ...Object.values(LEGAL)];
  const group = (paths, lastmod) => Object.values(paths).map((url) => [url, lastmod, paths]);
  const entries = [
    ...group(translated[0], today),
    ...translated.slice(1).flatMap((paths) => group(paths, '2026-12-15')),
    ...Object.keys(SECTIONS).map((name) => [`/${name}/`, today]),
    ...pages.map((page) => [page.url, isoDate(page.updated ?? page.date)]),
  ];
  const links = (paths) => paths ? [...Object.entries(paths).map(([lang, url]) => `<xhtml:link rel="alternate" hreflang="${LANG_META[lang].html}" href="${SITE}${url}"/>`), `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${paths.pt}"/>`].join('') : '';
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.map(([url, lastmod, paths]) => `  <url><loc>${SITE}${url}</loc><lastmod>${lastmod}</lastmod>${links(paths)}</url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
