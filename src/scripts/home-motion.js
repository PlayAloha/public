// Home page motion (motion.dev) and the game picker.
// The picker works with or without motion; every animation is skipped with prefers-reduced-motion.
// Animations only touch transform and opacity.
import { animate, scroll, inView } from 'motion';

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const SPRING = { type: 'spring', stiffness: 260, damping: 20 };
const BOUNCY = { type: 'spring', stiffness: 360, damping: 13 };
const between = (min, max) => min + Math.random() * (max - min);
// An interrupted motion animation may never settle, so waits are capped.
const settle = (animations, ms) => Promise.race([Promise.all(animations.map((animation) => animation.finished)), new Promise((done) => { setTimeout(done, ms); })]);
const HIBISCUS = '/assets/landing/hibisco.webp';
// The lobby's player tikis and seat colors (aloha-app: player_avatar.dart and aloha_player_colors.dart).
const TIKIS = ['plumeria', 'monstera', 'orquidea', 'soneca', 'concha', 'palha', 'hibisco', 'samambaia', 'tiare', 'maracuja'];
const SEAT_COLORS = ['#2f7bff', '#ff4fb0', '#22d3ee', '#9b5cff', '#ffe03a', '#3ddc5c', '#ff4b4b', '#f2f2f2', '#b5f23d', '#d6b4ff'];

// Wraps every word of a title in a span so the words can land one by one. The text itself stays the same.
function splitWords(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { fragment.append(part); return; }
      const word = document.createElement('span');
      word.className = 'w';
      word.textContent = part;
      fragment.append(word);
    });
    node.replaceWith(fragment);
  });
  return $$('.w', element);
}

/* ---------- Hero: the tikis jump onto the stage, the title lands word by word, leaves slide in. ---------- */
const hero = $('.hero');
if (hero && !reduce) {
  const words = splitWords($('[data-m="hero-title"]'));
  words.forEach((word, index) => {
    animate(word, { opacity: [0, 1], y: [-80, 0], rotate: [between(-14, 14), 0], scale: [1.5, 1] }, { ...BOUNCY, delay: 0.15 + index * 0.07 });
  });
  $$('[data-m="hero-fade"]').forEach((element, index) => {
    animate(element, { opacity: [0, 1], y: [24, 0] }, { duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay: 0.7 + index * 0.12 });
  });
  const tikis = $('.hero-art img');
  animate(tikis, { opacity: [0, 1], y: [180, 0], scale: [0.7, 1] }, { type: 'spring', stiffness: 170, damping: 12, delay: 0.35 })
    .finished.then(() => animate(tikis, { y: [0, -10, 0] }, { duration: 3.6, ease: 'easeInOut', repeat: Infinity }));
  root.classList.remove('m-wait');

  // Scrolling away: the stage sinks, the tikis rise and the leaves part.
  const away = { target: hero, offset: ['start start', 'end start'] };
  scroll(animate($('.hero-stage'), { scale: [1, 1.12], y: [0, 70] }, { ease: 'linear' }), away);
  scroll(animate($('.hero-art'), { y: [0, -90] }, { ease: 'linear' }), away);
} else root.classList.remove('m-wait');

/* ---------- Marquee: follows the scroll, faster when you scroll fast and backwards when you scroll up. ---------- */
const marquee = $('.marquee-track')?.getAnimations()[0];
if (marquee && !reduce) {
  let rest;
  scroll((_, info) => {
    const velocity = info.y.velocity;
    if (!velocity) return;
    const direction = Math.sign(velocity);
    marquee.playbackRate = direction * Math.min(1 + Math.abs(velocity) / 700, 6);
    clearTimeout(rest);
    rest = setTimeout(() => { marquee.playbackRate = direction; }, 160);
  });
}

/* ---------- Section titles land word by word when they come into view. ---------- */
if (!reduce) {
  $$('[data-m="title"]').forEach((title) => {
    const words = splitWords(title);
    words.forEach((word) => { word.style.opacity = '0'; });
    inView(title, () => {
      words.forEach((word, index) => {
        animate(word, { opacity: [0, 1], y: [50, 0], rotate: [between(-10, 10), 0], scale: [0.6, 1] }, { ...BOUNCY, delay: index * 0.06 });
      });
    }, { amount: 0.6 });
  });
}

/* ---------- Game picker: how many people, how many phones; the cards that fit rearrange themselves. ---------- */
const picker = $('[data-picker]');
const cards = $$('.game-card');
if (picker) {
  const MIN = 2;
  const MAX = 10;
  let people = 4;
  let phones = 'any';
  let queue = Promise.resolve();
  const output = $('#people-count');
  const seats = $('.seats', picker);
  const [less, more] = $$('[data-step]', picker);
  const total = $('.picker-result b', picker);
  const result = $('.picker-result', picker);
  const totalText = $('span', result);
  const fits = (card) => Number(card.dataset.min) <= people
    && Number(card.dataset.max) >= people
    && (phones === 'any' || card.dataset[phones] === 'true');

  // Every person is a tiki in the lobby's colored frame, like the players' row in the app.
  const drawSeats = (animated) => {
    while (seats.children.length < people) {
      const index = seats.children.length;
      const seat = document.createElement('span');
      seat.className = 'seat';
      seat.style.setProperty('--c', SEAT_COLORS[index]);
      const tiki = new Image(40, 40);
      tiki.src = `/assets/landing/avatars/${TIKIS[index]}.webp`;
      tiki.alt = '';
      seat.append(tiki);
      seats.append(seat);
      if (animated && !reduce) animate(seat, { scale: [0, 1.2, 1], y: [-24, 0] }, { duration: 0.45, ease: [0.34, 1.56, 0.64, 1] });
    }
    while (seats.children.length > people) {
      const seat = seats.lastElementChild;
      seat.remove();
    }
  };

  const update = async (animated) => {
    const show = cards.filter(fits);
    const leaving = cards.filter((card) => !fits(card) && !card.classList.contains('is-hidden'));
    const entering = show.filter((card) => card.classList.contains('is-hidden'));
    const count = show.length;
    total.textContent = String(count);
    totalText.textContent = count === 1 ? result.dataset.one : result.dataset.many;
    if (!animated || reduce) {
      leaving.forEach((card) => card.classList.add('is-hidden'));
      entering.forEach((card) => card.classList.remove('is-hidden'));
      return;
    }
    animate(total, { scale: [1.7, 1], rotate: [-12, 0] }, BOUNCY);
    if (leaving.length) {
      await settle(leaving.map((card) => animate(card, { opacity: 0, scale: 0.6, rotate: between(-10, 10) }, { duration: 0.18 })), 260);
    }
    // FLIP: measure the cards that stay, change the grid, then spring them from where they were.
    const staying = show.filter((card) => !entering.includes(card));
    const before = new Map(staying.map((card) => [card, card.getBoundingClientRect()]));
    leaving.forEach((card) => card.classList.add('is-hidden'));
    entering.forEach((card) => card.classList.remove('is-hidden'));
    before.forEach((rect, card) => {
      const now = card.getBoundingClientRect();
      const dx = rect.left - now.left;
      const dy = rect.top - now.top;
      if (dx || dy) animate(card, { x: [dx, 0], y: [dy, 0] }, SPRING);
    });
    entering.forEach((card, index) => {
      animate(card, { opacity: [0, 1], scale: [0.5, 1], rotate: [between(-12, 12), 0], x: 0, y: 0 }, { ...BOUNCY, delay: 0.05 + index * 0.06 });
    });
  };
  const refresh = () => { queue = queue.then(() => update(true)); };

  $$('[data-step]', picker).forEach((button) => button.addEventListener('click', () => {
    const step = Number(button.dataset.step);
    const next = Math.min(MAX, Math.max(MIN, people + step));
    if (next === people) return;
    people = next;
    output.textContent = String(people);
    less.disabled = people === MIN;
    more.disabled = people === MAX;
    if (!reduce) animate(output, { y: [step * -22, 0], opacity: [0, 1], scale: [1.3, 1] }, BOUNCY);
    drawSeats(true);
    refresh();
  }));
  $$('[data-phones]', picker).forEach((button) => button.addEventListener('click', () => {
    phones = button.dataset.phones;
    $$('[data-phones]', picker).forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    if (!reduce) animate(button, { scale: [0.88, 1] }, BOUNCY);
    refresh();
  }));
  drawSeats(false);
  update(false);
}

/* ---------- Cards deal themselves onto the table, and tilt under the mouse. ---------- */
if (!reduce && cards.length) {
  const grid = $('.game-grid');
  cards.forEach((card) => { card.style.opacity = '0'; });
  inView(grid, () => {
    cards.filter((card) => !card.classList.contains('is-hidden')).forEach((card, index) => {
      animate(card, { opacity: [0, 1], y: [90, 0], rotate: [between(-14, 14), 0], scale: [0.8, 1] }, { ...BOUNCY, delay: index * 0.07 });
    });
  }, { amount: 0.15 });
  if (finePointer) {
    cards.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        animate(card, { rotateY: px * 16, rotateX: py * -16, scale: 1.03 }, { duration: 0.25 });
      });
      card.addEventListener('pointerleave', () => animate(card, { rotateY: 0, rotateX: 0, scale: 1 }, SPRING));
    });
  }
}

/* ---------- Party: the clothesline of minigames, an endless draw like the app's. The line holds five copies
   of the 12 plaques; on its own it runs, slows down and stops on one, holds, then draws again. After each stop
   it jumps back to the middle copy, which looks the same, so it never runs out.
   A tap answers at once: it stops whatever is running, frames the plaque and swaps the clip right away, and the
   line glides to it in a third of a second. ---------- */
const varal = $('[data-varal]');
const phone = $('[data-m="party-phone"]');
if (varal && phone) {
  const track = $('.varal-track', varal);
  const plaques = $$('.mg', varal);
  const video = $('video', phone);
  const card = $('.mg-card');
  const N = 12;
  const MID = 2 * N;
  const HOLD = 6000;
  let at = plaques.findIndex((plaque) => plaque.getAttribute('aria-pressed') === 'true');
  let running = null;
  let seen = false;
  let timer = null;
  const wrapped = (index) => ((index % N) + N) % N;

  const xOf = (index) => {
    const item = plaques[index].parentElement;
    return varal.clientWidth / 2 - (item.offsetLeft + item.offsetWidth / 2);
  };
  const currentX = () => new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;
  const press = (index) => plaques.forEach((plaque, i) => plaque.setAttribute('aria-pressed', String(i === index)));
  // Same picture, middle copy: no visible jump.
  const settle = (index) => {
    at = MID + wrapped(index);
    varal.classList.add('no-anim');
    track.style.transform = `translateX(${xOf(at)}px)`;
    press(at);
    void track.offsetWidth;
    varal.classList.remove('no-anim');
  };

  const show = (index) => {
    const plaque = plaques[MID + wrapped(index)];
    const id = plaque.dataset.mg;
    if (video.dataset.mg !== id) {
      video.dataset.mg = id;
      video.poster = `/assets/landing/mg/${id}.webp`;
      video.src = `/assets/landing/mg/${id}.mp4`;
      video.setAttribute('aria-label', `${$('.mg-name', plaque).textContent} ${video.dataset.playing}`);
      if (seen && !reduce) video.play().catch(() => {});
    }
    $('.mg-count b', card).textContent = String(wrapped(index) + 1);
    $('.mg-title', card).textContent = $('.mg-name', plaque).textContent;
    $('.mg-line', card).textContent = plaque.dataset.line;
    $('.mg-goal', card).textContent = plaque.dataset.goal;
    if (!reduce) animate(card, { opacity: [0.4, 1], x: [10, 0] }, { duration: 0.25 });
  };

  const later = (ms) => {
    clearTimeout(timer);
    if (seen && !reduce) timer = setTimeout(draw, ms);
  };

  // Glide from wherever the line is now to `target`; a newer move cancels this one.
  const glide = async (target, ms, easing) => {
    const from = currentX();
    running?.cancel();
    const to = xOf(target);
    track.style.transform = `translateX(${to}px)`;
    if (reduce) return true;
    const move = track.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], { duration: ms, easing });
    running = move;
    try { await move.finished; } catch { return false; }
    if (running === move) running = null;
    return true;
  };

  // The automatic draw: at least a full turn plus a random stop, never the same game twice.
  async function draw() {
    const target = at + N + 1 + Math.floor(Math.random() * (N - 1));
    press(-1);
    varal.classList.add('is-spinning');
    const done = await glide(target, 2200, 'cubic-bezier(.12,.55,.18,1)');
    varal.classList.remove('is-spinning');
    if (!done) return;
    settle(target);
    show(target);
    later(HOLD);
  }

  const pick = async (index) => {
    clearTimeout(timer);
    varal.classList.remove('is-spinning');
    press(index);
    show(index);
    if (await glide(index, 340, 'cubic-bezier(.2,.8,.2,1)')) settle(index);
    later(HOLD * 2);
  };

  plaques.forEach((plaque, index) => plaque.addEventListener('click', () => pick(index)));
  addEventListener('resize', () => { if (!running) settle(at); });

  settle(at);
  inView(phone, () => {
    seen = true;
    if (!reduce) {
      video.play().catch(() => {});
      later(HOLD);
    }
    return () => { seen = false; video.pause(); clearTimeout(timer); };
  }, { amount: 0.3 });

  if (!reduce) {
    phone.style.opacity = '0';
    inView(phone, () => { animate(phone, { opacity: [0, 1], y: [60, 0], rotate: [-4, 0] }, SPRING); }, { amount: 0.25 });
  }

  // The parrot crosses the section once, the first time it is seen.
  const parrot = $('.parrot');
  const party = $('#party');
  if (parrot && party && !reduce) {
    const stop = inView(party, () => {
      stop();
      parrot.classList.add('is-flying');
      const width = party.clientWidth;
      animate(parrot, {
        opacity: [0, 1, 1, 0],
        x: [-140, width * 0.3, width * 0.7, width + 40],
        y: [60, 10, 40, -20],
      }, { duration: 4.2, ease: 'linear' }).finished.then(() => parrot.classList.remove('is-flying'));
    }, { amount: 0.3 });
  }
}

/* ---------- Daily: the two phones fan out as the section scrolls by. ---------- */
const phonesBlock = $('[data-m="phones"]');
if (phonesBlock && !reduce) {
  const [first, second] = $$('img', phonesBlock);
  const pass = { target: phonesBlock, offset: ['start end', 'center center'] };
  scroll(animate(first, { rotate: [-14, 0], x: [-40, 0], y: [60, 0] }, { ease: 'linear' }), pass);
  scroll(animate(second, { rotate: [14, 0], x: [40, 0], y: [120, 0] }, { ease: 'linear' }), pass);
}

/* ---------- Download: the logo springs up. ---------- */
const logo = $('[data-m="logo"]');
if (logo && !reduce) {
  logo.style.opacity = '0';
  inView(logo, () => { animate(logo, { opacity: [0, 1], scale: [0.3, 1], rotate: [-25, 0] }, { type: 'spring', stiffness: 220, damping: 9 }); }, { amount: 0.5 });
}

/* ---------- Every big button throws a handful of hibiscus. ---------- */
if (!reduce) {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('.btn, .dock-cta');
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    const layer = document.createElement('div');
    layer.className = 'burst';
    layer.setAttribute('aria-hidden', 'true');
    document.body.append(layer);
    const count = button.matches('.stepper button') ? 4 : 9;
    const flights = Array.from({ length: count }, (_, index) => {
      const flower = new Image(34, 34);
      flower.src = HIBISCUS;
      flower.alt = '';
      flower.style.left = `${x}px`;
      flower.style.top = `${y}px`;
      layer.append(flower);
      const angle = (index / count) * Math.PI * 2 + between(-0.3, 0.3);
      const distance = between(70, 150);
      return animate(flower, {
        x: [0, Math.cos(angle) * distance],
        y: [0, Math.sin(angle) * distance - 40, Math.sin(angle) * distance + 30],
        rotate: [0, between(-240, 240)],
        scale: [0.3, 1.1, 0.6],
        opacity: [1, 1, 0],
      }, { duration: between(0.7, 1), ease: 'easeOut' }).finished;
    });
    Promise.all(flights).then(() => layer.remove());
  });
}
