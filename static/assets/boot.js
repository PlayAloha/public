// Runs before the first paint (CSP forbids inline scripts): lets the CSS know JavaScript is on and which phone
// this is, so the hero shows only that phone's store badge without a flash.
// With motion allowed, the hero pieces wait hidden for home-motion.js; if it never starts, they show after 2.5 s.
const root = document.documentElement;
root.classList.replace('no-js', 'js');
const agent = navigator.userAgent;
if (/android/i.test(agent)) root.classList.add('platform-android');
else if (/iPhone|iPad|iPod/i.test(agent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) root.classList.add('platform-ios');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  root.classList.add('m-wait');
  setTimeout(() => root.classList.remove('m-wait'), 2500);
}
