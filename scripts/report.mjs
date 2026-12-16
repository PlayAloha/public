// Read-only. Keep the Cloudflare token in the shell environment, never in assets/.
// Usage: npm run report [-- --days 30] [-- --preview] [-- --html] [-- --demo]
import { mkdir, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const days = Math.min(90, Math.max(1, Number(args[args.indexOf('--days') + 1]) || 7));
const demo = flag('demo');
const dataset = flag('preview') ? 'aloha_site_preview' : 'aloha_site';
const account = process.env.CLOUDFLARE_ACCOUNT_ID;
const token = process.env.CLOUDFLARE_API_TOKEN;
if (!demo && (!account || !token || !/^[a-f0-9]{32}$/i.test(account))) {
  console.error('Defina CLOUDFLARE_ACCOUNT_ID e CLOUDFLARE_API_TOKEN (Account Analytics: Read). Veja docs/DEPLOY.md.');
  process.exit(1);
}

// blob1 evento · blob2 alvo · blob3 posição · blob4 origem · blob5 meio · blob6 campanha · blob7 referência · blob8 aparelho · blob9 país · blob10 criativo
const period = `timestamp > NOW() - INTERVAL '${days}' DAY`;
const funnel = (column) => `SELECT ${column} AS categoria,
  SUM(IF(blob1 = 'page_view', _sample_interval, 0)) AS visitas,
  SUM(IF(blob1 = 'store_click', _sample_interval, 0)) AS lojas
  FROM ${dataset} WHERE ${period} AND blob1 IN ('page_view', 'store_click')
  GROUP BY categoria ORDER BY visitas DESC, lojas DESC LIMIT 30`;
const count = (column, event) => `SELECT ${column} AS categoria, SUM(_sample_interval) AS eventos
  FROM ${dataset} WHERE ${period} AND blob1 = '${event}' GROUP BY categoria ORDER BY eventos DESC LIMIT 30`;

const sections = [
  { title: 'Por dia', kind: 'funnel', sql: funnel(`formatDateTime(toStartOfInterval(timestamp, INTERVAL '1' DAY), '%Y-%m-%d')`), byName: true },
  { title: 'Origem (utm_source, anúncio ou app de onde veio)', kind: 'funnel', sql: funnel('blob4') },
  { title: 'Meio (utm_medium)', kind: 'funnel', sql: funnel('blob5') },
  { title: 'Campanha (utm_campaign)', kind: 'funnel', sql: funnel('blob6') },
  { title: 'Criativo (utm_content)', kind: 'funnel', sql: funnel('blob10') },
  { title: 'Origem × campanha', kind: 'funnel', sql: funnel(`concat(blob4, ' · ', blob6)`) },
  { title: 'Site de referência', kind: 'funnel', sql: funnel('blob7') },
  { title: 'Aparelho', kind: 'funnel', sql: funnel('blob8') },
  { title: 'País', kind: 'funnel', sql: funnel('blob9') },
  { title: 'Loja escolhida', kind: 'count', sql: count('blob2', 'store_click') },
  { title: 'Botão de loja usado', kind: 'count', sql: count('blob3', 'store_click') },
  { title: 'Jogos explorados', kind: 'count', sql: count('blob2', 'game_select') },
  { title: 'Seções vistas', kind: 'count', sql: count('blob2', 'section_view') },
  { title: 'Todos os eventos', kind: 'count', sql: `SELECT blob1 AS categoria, SUM(_sample_interval) AS eventos FROM ${dataset} WHERE ${period} GROUP BY categoria ORDER BY eventos DESC` },
];

async function query(sql) {
  const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/analytics_engine/sql`, {
    method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: `${sql} FORMAT JSON`, signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw Error(`Cloudflare respondeu HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
  return ((await response.json()).data || []).map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [key, key === 'categoria' ? String(value) : Math.round(Number(value))])));
}

// Fake numbers that only exercise the layout (npm run report -- --demo --html).
function demoRows({ kind, title }) {
  const names = { Origem: ['instagram', 'tiktok', 'direct', 'facebook', 'google'], Meio: ['paid_social', 'bio', 'none', 'cpc'], Campanha: ['party-dez', 'impostor', 'none'], Criativo: ['video-tikis-01', 'video-party-02', 'none'], Por: ['2026-12-13', '2026-12-14', '2026-12-15'] }[title.split(' ')[0]] || ['a', 'b', 'c'];
  return names.map((categoria, index) => kind === 'funnel' ? { categoria, visitas: 400 - index * 90, lojas: 90 - index * 22 } : { categoria, eventos: 120 - index * 30 });
}

const results = [];
for (const section of sections) {
  try {
    let rows = demo ? demoRows(section) : await query(section.sql);
    if (section.byName) rows = rows.sort((a, b) => a.categoria.localeCompare(b.categoria));
    results.push({ ...section, rows });
  } catch (error) {
    console.error(`${section.title}: ${error.message}`);
    process.exit(1);
  }
}

const rate = (row) => (row.visitas ? `${Math.round((row.lojas / row.visitas) * 100)}%` : '—');
const note = 'Só conta quem permitiu as métricas. Visitas não são pessoas únicas; clique na loja não comprova instalação (instalações por campanha ficam no Play Console e no App Store Connect).';
console.log(`${demo ? '[DEMONSTRAÇÃO] ' : ''}Últimos ${days} dias · ${dataset}\n${note}`);
for (const { title, kind, rows } of results) {
  console.log(`\n${title}`);
  if (!rows.length) { console.log('Ainda não há eventos nesse período.'); continue; }
  console.table(kind === 'funnel' ? rows.map((row) => ({ ...row, 'visita → loja': rate(row) })) : rows);
}

if (flag('html')) {
  const escape = (text) => String(text).replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);
  const table = ({ title, kind, rows }) => {
    if (!rows.length) return `<section><h2>${escape(title)}</h2><p class="empty">Ainda não há eventos nesse período.</p></section>`;
    const key = kind === 'funnel' ? 'visitas' : 'eventos';
    const max = Math.max(1, ...rows.map((row) => row[key]));
    const head = kind === 'funnel' ? '<th>Visitas</th><th class="num">Cliques na loja</th><th class="num">Visita → loja</th>' : '<th>Eventos</th>';
    const body = rows.map((row) => `<tr><td>${escape(row.categoria)}</td><td class="bar"><span style="width:${(row[key] / max) * 100}%"></span><b>${row[key]}</b></td>${kind === 'funnel' ? `<td class="num">${row.lojas}</td><td class="num">${rate(row)}</td>` : ''}</tr>`).join('');
    return `<section><h2>${escape(title)}</h2><table><thead><tr><th></th>${head}</tr></thead><tbody>${body}</tbody></table></section>`;
  };
  const totals = results.find((section) => section.title.startsWith('Origem')).rows.reduce((sum, row) => ({ visitas: sum.visitas + row.visitas, lojas: sum.lojas + row.lojas }), { visitas: 0, lojas: 0 });
  const stamp = new Date().toISOString().slice(0, 10);
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Métricas do site · ${stamp}</title><style>
body{font:15px/1.5 system-ui,sans-serif;margin:0;background:#f6f3ee;color:#1d1a16}main{max-width:980px;margin:auto;padding:32px 20px 60px}h1{font-size:26px;margin:0 0 4px}p.meta{color:#6b6257;margin:0 0 22px}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:26px}.kpis div{background:#fff;border:1px solid #e6dfd4;border-radius:12px;padding:14px 16px}.kpis b{display:block;font-size:28px}.kpis span{color:#6b6257;font-size:13px}
section{background:#fff;border:1px solid #e6dfd4;border-radius:12px;padding:16px 18px;margin-bottom:14px}h2{font-size:16px;margin:0 0 10px}table{width:100%;border-collapse:collapse}th{text-align:left;font-size:12px;color:#6b6257;font-weight:600;padding:4px 8px}td{padding:5px 8px;border-top:1px solid #f0ebe3}td:first-child{width:32%;word-break:break-word}
.bar{position:relative}.bar span{position:absolute;left:8px;top:7px;bottom:7px;background:#e9a23b55;border-radius:3px;max-width:calc(100% - 16px)}.bar b{position:relative;font-weight:600}.num{text-align:right;width:14%}.empty{color:#6b6257;margin:0}.note{font-size:13px;color:#6b6257}
</style></head><body><main><h1>${demo ? '[Demonstração] ' : ''}Métricas do playaloha.app</h1><p class="meta">Últimos ${days} dias · dataset ${dataset} · gerado em ${stamp}</p>
<div class="kpis"><div><b>${totals.visitas}</b><span>visitas</span></div><div><b>${totals.lojas}</b><span>cliques nas lojas</span></div><div><b>${rate(totals)}</b><span>visita → loja</span></div></div>
${results.map(table).join('\n')}<p class="note">${escape(note)}</p></main></body></html>`;
  await mkdir('reports', { recursive: true });
  const file = `reports/metricas-${stamp}${demo ? '-demo' : ''}.html`;
  await writeFile(file, html);
  console.log(`\nRelatório visual: ${file}`);
  if (process.platform === 'darwin' && !flag('no-open')) execFile('open', [file]);
}
