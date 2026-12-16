// Site script for every page: consent-based metrics with campaign attribution, the smart download button,
// and the shortcut dock. Each part checks that its elements exist.
const $ = (selector) => document.querySelector(selector);
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* Funciona também sem armazenamento. */ } },
};
const privacySignal = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
let consent = privacySignal ? 'denied' : storage.get('aloha-metrics');
let visited = false;
const params = new URLSearchParams(location.search);
// Only short campaign labels are sent: no raw URLs, click ids, query strings or free text.
const SOURCES = ['instagram', 'tiktok', 'facebook', 'youtube', 'kwai', 'whatsapp', 'google', 'linktree', 'qr', 'newsletter', 'email', 'app', 'chatgpt', 'perplexity', 'bing', 'claude'];
const MEDIUMS = ['social', 'paid_social', 'cpc', 'organic', 'referral', 'qr', 'bio', 'story', 'email', 'share'];
const slug = (value) => {
  const clean = (value || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\s.]+/g, '-');
  return /^[a-z0-9][a-z0-9_-]{0,39}$/.test(clean) ? clean : null;
};
const pick = (value, allowed, fallback) => allowed.includes(slug(value)) ? slug(value) : fallback;
const ua = navigator.userAgent;
// In-app browsers (bio links, stories) usually arrive without a referrer.
const inApp = /Instagram/i.test(ua) ? 'instagram' : /FBAN|FBAV|FB_IAB/i.test(ua) ? 'facebook' : /musical_ly|BytedanceWebview|TikTok/i.test(ua) ? 'tiktok' : null;
let referrer = 'direct';
try {
  const host = new URL(document.referrer).hostname;
  if (host === location.hostname) referrer = 'internal';
  else if (/(^|\.)instagram\.com$/.test(host)) referrer = 'instagram';
  else if (/(^|\.)tiktok\.com$/.test(host)) referrer = 'tiktok';
  else if (/(^|\.)(facebook|fb)\.com$/.test(host)) referrer = 'facebook';
  else if (/(^|\.)(youtube\.com|youtu\.be)$/.test(host)) referrer = 'youtube';
  else if (/(^|\.)(whatsapp\.com|wa\.me)$/.test(host)) referrer = 'whatsapp';
  else if (/(^|\.)(linktr\.ee|linktree\.com)$/.test(host)) referrer = 'linktree';
  else if (/(^|\.)google\.[a-z.]+$/.test(host)) referrer = 'google';
  else if (/(^|\.)(chatgpt\.com|openai\.com)$/.test(host)) referrer = 'chatgpt';
  else if (/(^|\.)perplexity\.ai$/.test(host)) referrer = 'perplexity';
  else if (/(^|\.)(bing\.com|copilot\.microsoft\.com)$/.test(host)) referrer = 'bing';
  else if (/(^|\.)claude\.ai$/.test(host)) referrer = 'claude';
  else referrer = 'other';
} catch { if (inApp) referrer = inApp; }
// Ad click ids are only checked for presence, never sent.
const adNetwork = params.has('fbclid') ? 'facebook' : params.has('gclid') || params.has('gbraid') || params.has('wbraid') ? 'google' : params.has('ttclid') ? 'tiktok' : null;
const source = params.has('utm_source') ? pick((params.get('utm_source') || '').replace(/\.(com|ai)$/i, ''), SOURCES, 'other')
  : adNetwork || (['direct', 'internal', 'other'].includes(referrer) ? (referrer === 'other' ? 'other' : 'direct') : referrer);
const medium = params.has('utm_medium') ? pick(params.get('utm_medium'), MEDIUMS, 'none')
  : params.has('gclid') ? 'cpc' : adNetwork ? 'paid_social' : source === 'direct' ? 'none' : 'referral';
const campaign = params.has('utm_campaign') ? slug(params.get('utm_campaign')) || 'other' : 'none';
const content = params.has('utm_content') ? slug(params.get('utm_content')) || 'other' : 'none';

// Google Play keeps the campaign, so Play Console shows installs per source and campaign.
const playReferrer = new URLSearchParams({ utm_source: source === 'direct' ? 'playaloha' : source, utm_medium: medium === 'none' ? 'site' : medium, utm_campaign: campaign === 'none' ? 'site' : campaign, ...(content !== 'none' ? { utm_content: content } : {}) });
document.querySelectorAll('[data-store="android"]').forEach((link) => {
  const url = new URL(link.href);
  url.searchParams.set('referrer', playReferrer.toString());
  link.href = url.toString();
});
// App Store campaign links need the provider token from App Store Connect (Analytics > Campaigns > Generate link).
const APP_STORE_PROVIDER_TOKEN = '';
if (APP_STORE_PROVIDER_TOKEN) document.querySelectorAll('[data-store="ios"]').forEach((link) => {
  const url = new URL(link.href);
  url.searchParams.set('pt', APP_STORE_PROVIDER_TOKEN);
  url.searchParams.set('ct', [source, campaign].filter((part) => !['direct', 'none'].includes(part)).join('-').slice(0, 40) || 'site');
  url.searchParams.set('mt', '8');
  link.href = url.toString();
});
function track(event, target = 'home', placement = 'page') {
  if (consent !== 'granted' || privacySignal) return;
  fetch('/api/events', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'omit', keepalive: true,
    body: JSON.stringify({ event, target, placement, source, medium, campaign, content, referrer, consent: true }),
  }).catch(() => {}); // Analytics never block a store link or an interaction.
}
function pageVisit() { if (!visited && consent === 'granted') { visited = true; track('page_view', document.body.classList.contains('home') ? 'home' : 'guide'); } }
pageVisit();

const isHome = document.body.classList.contains('home');
const platform = /android/i.test(ua) ? 'android' : /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios' : 'desktop';

// Smart download: on a phone every "Baixar" goes straight to that phone's store; on a computer it goes to the QR code.
const storeLink = document.querySelector(`[data-store="${platform}"]`)?.href;
document.querySelectorAll('[data-smart-store]').forEach((link) => {
  if (platform !== 'desktop' && storeLink) {
    link.href = storeLink;
    link.dataset.store = platform;
  } else if (!isHome) link.href = '#baixar';
});
document.querySelectorAll('[data-store]').forEach((link) => {
  link.addEventListener('click', () => track('store_click', link.dataset.store, link.closest('[data-placement]')?.dataset.placement || link.dataset.placement || 'page'));
});
document.querySelectorAll('[data-smart-store]:not([data-store])').forEach((link) => link.addEventListener('click', () => track('download_intent', 'download', link.dataset.placement || 'page')));
document.querySelectorAll('[data-interest]').forEach((link) => link.addEventListener('click', () => track('download_intent', link.dataset.interest, 'page')));

// Dock: hidden while the hero's own button is on screen, then it follows; marks the section being read.
const dock = $('#dock');
const heroButton = $('#hero-download');
if (dock && heroButton && 'IntersectionObserver' in window) {
  dock.classList.add('is-tucked');
  new IntersectionObserver(([entry]) => dock.classList.toggle('is-tucked', entry.isIntersecting)).observe(heroButton);
}
if (dock && isHome && 'IntersectionObserver' in window) {
  const links = [...dock.querySelectorAll('[data-dock]')];
  const ratios = new Map();
  const sectionWatcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => ratios.set(entry.target.id, entry.intersectionRatio));
    const current = [...ratios].filter(([, ratio]) => ratio > 0).sort((a, b) => b[1] - a[1])[0]?.[0];
    links.forEach((link) => link.setAttribute('aria-current', String(link.dataset.dock === current)));
  }, { threshold: [0, .2, .4, .6, .8] });
  links.forEach((link) => { const section = document.getElementById(link.dataset.dock); if (section) sectionWatcher.observe(section); });
}

// Game cards open each game's guide; the picker that filters them lives in src/scripts/home-motion.js.
const cards = [...document.querySelectorAll('.game-card')];
cards.forEach((card) => card.addEventListener('click', () => track('game_select', card.dataset.game, 'catalog')));

// Sections seen, for the funnel report.
const seenSections = new Set();
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting || consent !== 'granted' || seenSections.has(entry.target.id)) return;
    seenSections.add(entry.target.id);
    track('section_view', entry.target.id, 'page');
  }), { threshold: 0.2 });
  ['jogos', 'party', 'diario', 'baixar'].forEach((id) => { const section = document.getElementById(id); if (section) observer.observe(section); });
}

const qrButton = $('.qr-toggle');
qrButton?.addEventListener('click', () => {
  const open = qrButton.getAttribute('aria-expanded') !== 'true';
  qrButton.setAttribute('aria-expanded', String(open));
  $('#qr-panel').hidden = !open;
  if (open) track('qr_open', 'download', 'footer');
});

// Consent notice: asks once after a few seconds; GPC/DNT always wins.
const privacyNotice = $('#privacy-notice');
let privacyTimer;
let preferenceOpenedManually = false;
if (!consent && !privacySignal) privacyTimer = setTimeout(() => { privacyNotice.hidden = false; }, 8000);
$('#privacy-settings').addEventListener('click', () => {
  clearTimeout(privacyTimer);
  preferenceOpenedManually = true;
  privacyNotice.hidden = false;
  $(privacySignal ? '#analytics-decline' : '#analytics-accept').focus();
});
function setConsent(value) {
  consent = privacySignal ? 'denied' : value;
  storage.set('aloha-metrics', consent);
  privacyNotice.hidden = true;
  if (consent === 'granted') pageVisit();
  if (preferenceOpenedManually) { $('#privacy-settings').focus(); preferenceOpenedManually = false; }
}
if (privacySignal) {
  $('#privacy-title').textContent = privacyNotice.dataset.dntTitle;
  $('#privacy-notice p').textContent = privacyNotice.dataset.dntText;
  $('#analytics-accept').hidden = true;
  $('#analytics-decline').textContent = privacyNotice.dataset.ok;
}
$('#analytics-accept').addEventListener('click', () => setConsent('granted'));
$('#analytics-decline').addEventListener('click', () => setConsent('denied'));

// Decorative loops pause while the hero is off screen.
const hero = $('.hero');
if (hero && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => document.documentElement.classList.toggle('motion-off', !entry.isIntersecting)).observe(hero);
}

// Language hint: when the browser's language differs from the page's and this page exists in that language,
// offer it once in a small pill at the top. Never redirects; dismissing or choosing is remembered.
(() => {
  const HINT = { pt: ['Esta página também está em português', 'Ver'], en: ['This page is also in English', 'View'], es: ['Esta página también está en español', 'Ver'] };
  const page = document.documentElement.lang.slice(0, 2);
  const wanted = (navigator.languages?.[0] || navigator.language || '').slice(0, 2).toLowerCase();
  if (!HINT[wanted] || wanted === page || storage.get('aloha-lang-hint')) return;
  const alternate = document.querySelector(`link[rel="alternate"][hreflang^="${wanted}"]`);
  if (!alternate) return;
  const remember = () => storage.set('aloha-lang-hint', wanted);
  const hint = document.createElement('aside');
  hint.className = 'lang-hint';
  hint.lang = wanted;
  const text = document.createElement('span');
  text.textContent = HINT[wanted][0];
  const go = document.createElement('a');
  go.href = new URL(alternate.href).pathname;
  go.textContent = HINT[wanted][1];
  go.addEventListener('click', remember);
  const close = document.createElement('button');
  close.type = 'button';
  close.setAttribute('aria-label', 'OK');
  close.textContent = '×';
  close.addEventListener('click', () => { remember(); hint.remove(); });
  hint.append(text, go, close);
  document.body.append(hint);
})();
