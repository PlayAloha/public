const schema = {
  event: ['page_view', 'game_select', 'section_view', 'store_click', 'download_intent', 'qr_open', 'install_dismiss'],
  target: ['home', 'impostor', 'na-mesma-onda', 'duvido', 'na-testa', 'quem-sou-eu', 'resposta-falsa', 'contato', 'party', 'daily', 'jogos', 'diario', 'baixar', 'inicio', 'guias', 'ios', 'android', 'desktop', 'download', 'guide'],
  placement: ['page', 'hero', 'footer', 'site-footer', 'catalog', 'install', 'bar', 'guide'],
  source: ['instagram', 'tiktok', 'facebook', 'youtube', 'kwai', 'whatsapp', 'google', 'linktree', 'qr', 'newsletter', 'email', 'app', 'chatgpt', 'perplexity', 'bing', 'claude', 'direct', 'other'],
  medium: ['social', 'paid_social', 'cpc', 'organic', 'referral', 'qr', 'bio', 'story', 'email', 'share', 'none'],
  // Campaign and creative names come from our own ad links: short lowercase slugs only.
  campaign: /^[a-z0-9][a-z0-9_-]{0,39}$/,
  content: /^[a-z0-9][a-z0-9_-]{0,39}$/,
  referrer: ['direct', 'internal', 'instagram', 'tiktok', 'facebook', 'youtube', 'whatsapp', 'linktree', 'google', 'chatgpt', 'perplexity', 'bing', 'claude', 'other'],
};
const response = (status) => new Response(null, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
export function validateEvent(data) {
  return data && data.consent === true && Object.keys(data).every((key) => key === 'consent' || key in schema) && Object.entries(schema).every(([key, rule]) => typeof data[key] === 'string' && (rule instanceof RegExp ? rule.test(data[key]) : rule.includes(data[key])));
}
async function readSmallBody(request) {
  if (Number(request.headers.get('content-length')) > 1024) throw new RangeError();
  if (!request.body) return null;
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 1024) { await reader.cancel(); throw new RangeError(); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder().decode(bytes));
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    if (url.pathname !== '/api/events') return response(404);
    if (request.method !== 'POST') return response(405);
    if (request.headers.get('origin') !== url.origin) return response(403);
    if (request.headers.get('sec-gpc') === '1' || request.headers.get('dnt') === '1') return response(204);
    if (!request.headers.get('content-type')?.startsWith('application/json')) return response(415);
    let data;
    try { data = await readSmallBody(request); } catch (error) { return response(error instanceof RangeError ? 413 : 400); }
    if (!validateEvent(data)) return response(400);
    if (!env.ANALYTICS) return response(503);
    const ua = request.headers.get('user-agent') || '';
    if (/bot|spider|crawler|headless/i.test(ua)) return response(204);
    const device = /android/i.test(ua) ? 'android' : /iphone|ipad|ipod/i.test(ua) ? 'ios' : 'desktop-other';
    const country = /^[A-Z]{2}$/.test(request.cf?.country || '') ? request.cf.country : 'unknown';
    try {
      env.ANALYTICS.writeDataPoint({
        indexes: [data.event],
        blobs: [data.event, data.target, data.placement, data.source, data.medium, data.campaign, data.referrer, device, country, data.content],
        doubles: [1],
      });
    } catch { return response(503); }
    return response(204);
  },
};
