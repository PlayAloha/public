import { allPages, SITE, SECTIONS, isoDate } from '../lib/site.mjs';
import { LEGAL } from '../i18n/ui.mjs';

// Lists every public page so search engines find the guides.
export async function GET() {
  const today = isoDate(new Date());
  const pages = await allPages();
  const fixed = [['/', today], ...Object.keys(SECTIONS).map((name) => [`/${name}/`, today]), ['/en/', today], ['/es/', today], ...Object.values(LEGAL).flatMap((paths) => Object.values(paths)).map((url) => [url, '2026-12-15'])];
  const entries = [...fixed, ...pages.map((page) => [page.url, isoDate(page.updated ?? page.date)])];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map(([url, lastmod]) => `  <url><loc>${SITE}${url}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
