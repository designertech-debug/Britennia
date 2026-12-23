/* =========================================================
   Britannia — Quality & Manufacturing : interactions
   ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mqMobileNav = window.matchMedia('(max-width: 1100px)');

/* ---------------- content ---------------- */
const STAGES = [
  { tab: 'Ingredients', title: 'It starts at the supplier', line: 'Approved suppliers follow our Supplier Code of Conduct and are assessed through audits. Ingredients are checked before they reach production', tag: 'Vendor Quality Assurance Program', img: '/assets/journey/stage-ingredients.webp', alt: 'Golden wheat field at sunset' },
  { tab: 'R&D', title: 'Recipes tested before they travel', line: 'Our R&D centre tests and reformulates products, from whole grain to sodium', tag: 'NABL-accredited', img: '/assets/journey/stage-rnd-v2.webp', alt: 'Scientist in a lab handling a biscuit sample' },
  { tab: 'Manufacturing', title: 'Risk-checked, line by line', line: 'Risk-based audits and on-site risk assessments cover our factories, vendor sites and warehouses', tag: '9,000+ Kaizens in FY26', img: '/assets/journey/stage-manufacturing-v2.webp', alt: 'Rows of biscuits moving along a factory conveyor' },
  { tab: 'Quality check', title: 'Eyes that don’t miss', line: 'Vision systems spot defects in real time, so critical checks rely less on the human eye', tag: 'Real-time defect detection', img: '/assets/journey/stage-quality-check-v2.webp', alt: 'Camera vision system inspecting biscuits on the line' },
  { tab: 'Packaging', title: 'Sealed with care', line: 'Packs protect freshness and safety, and follow Indian and international labelling rules', tag: 'Packaging vision system in pilot', img: '/assets/journey/stage-packaging-v2.webp', alt: 'Biscuit wrapper film running through a packaging machine' },
  { tab: 'Distribution', title: 'Fresh from factory to shop', line: 'Proper storage, handling and transport protect quality on the road. Factories sit close to markets to shorten lead times', tag: '51 km shorter trip to market', img: '/assets/journey/stage-distribution-v2.webp', alt: 'Britannia cartons moving along a dispatch conveyor' },
  { tab: 'Consumer', title: 'The shelf has the last word', line: 'We listen through our care cell, email, research and social media. Our packs carry two toll-free helplines, an address and an email ID', tag: 'ISO 10002:2018 certified', img: '/assets/journey/stage-consumer-v2.webp', alt: 'A schoolgirl happily eating biscuits at the breakfast table' },
];

const FOCUS = [
  { title: 'Cleaner energy', sub: 'Running on more sunshine', icon: '/assets/focus/icon-energy.svg', line: 'Rooftop solar, renewable power and biomass fuel help cut our footprint', stats: [['35%', 'of electricity from renewable sources'], ['10 factories', 'running on rooftop solar']] },
  { title: 'Water', sub: 'Water that gets a second life', icon: '/assets/focus/icon-water.svg', line: 'Treated wastewater is reused, and each tonne of product uses less fresh water', stats: [['0.80 kL', 'of fresh water per tonne, down 8%'], ['~55%', 'of water withdrawn is matched by reused water']] },
  { title: 'Packaging and waste', sub: 'Packs that do the job, then bow out', icon: '/assets/focus/icon-pack.svg', line: 'Packs protect freshness and safety, with more of them recyclable', stats: [['~70%', 'of plastic packaging recyclable'], ['85%', 'of laminate waste recycled']] },
  { title: 'Procurement', sub: 'Good ingredients start with good partners', icon: '/assets/focus/icon-source.svg', line: 'Suppliers follow our sustainable sourcing policy and are assessed on ESG parameters', stats: [['97.8%', 'of procurement spend sourced within India'], ['431', 'Tier I suppliers assessed, covering 81% of spend']] },
];

// Brand strip, in the exact order of the Figma "first" + "Second" groups.
// ring = framed tile (yellow outline); crop = [w,h,x,y, imgW%,imgH%,imgL%,imgT%] like Figma's cropped fills.
const F = '/assets/footer/';
const BRANDS = [
  { img: 'b-puremagic.svg', alt: 'Pure Magic', fill: true },
  { img: 'b-nutrichoice.webp', alt: 'NutriChoice', ring: 1, crop: [74, 63, 13, 19, 118.92, 139.68, -9.46, -14.29] },
  { img: 'b-jimjam.webp', alt: 'JimJam', crop: [78.26, 43.63, 10.53, 25.86], rot: -8.96, cover: true },
  { img: 'b-littlehearts.webp', alt: 'Little Hearts', crop: [90, 90, 5, 5], cover: true },
  { img: 'b-5050.webp', alt: '50-50', ring: 2, crop: [55, 77, 25, 15], cover: true },
  { img: 'b-mariegold.webp', alt: 'Marie Gold', crop: [71, 51, 14, 24, 100, 138.98, 0, -20.34] },
  { img: 'b-milkbikis.webp', alt: 'Milk Bikis', ring: 3, crop: [72, 72, 13, 16, 149.25, 149.25, -25.37, -20.9] },
  { img: 'b-treat.webp', alt: 'Treat', crop: [85, 47, 7, 26, 100, 181.93, 0, -42.17] },
  { img: 'b-winkin.webp', alt: 'Winkin’ Cow', crop: [81, 66, 9, 17, 132.1, 169.63, -16.05, -34.81] },
  { img: 'b-goodday.webp', alt: 'Good Day', ring: 1, crop: [89, 89, 5, 8], cover: true },
  { img: 'b-toastea.webp', alt: 'Toastea', crop: [100, 48, 0, 26, 100, 207.91, 0, -51.16] },
  { img: 'b-nicetime.webp', alt: 'Nice Time', crop: [90, 100, 5, 0, 141.26, 100, -21.33, 0] },
  { img: 'b-mariegold.webp', alt: 'Marie Gold', ring: 4, crop: [69, 59, 15, 25, 100, 116.95, 0, -16.95] },
  { img: 'b-f2590.webp', alt: '', photo: [177.68, 100, -26.3, 0] },
  { img: 'b-f2591.webp', alt: '', photo: [100, 133.33, -0.34, -14.74] },
  { img: 'b-jimjam.webp', alt: 'JimJam', ring: 3, crop: [84.31, 47, 8.24, 26.5], rot: -9.3, cover: true },
  // second group
  { img: 'b-f6527.webp', alt: '', photo: [100, 100, 0, 0], cover: true },
  { img: 'b-nutrichoice.webp', alt: 'NutriChoice', ring: 1, crop: [74, 63, 13, 19, 118.92, 139.68, -9.46, -14.29] },
  { img: 'b-f6528.webp', alt: '', photo: [100, 124.96, 0, -22.26] },
  { img: 'b-f6529.webp', alt: '', photo: [177.68, 100, -0.5, -0.38] },
  { img: 'b-5050.webp', alt: '50-50', ring: 4, crop: [55, 77, 25, 15], cover: true },
  { img: 'b-f7592.webp', alt: '', photo: [100, 133.33, 0, -25.73] },
  { img: 'b-milkbikis.webp', alt: 'Milk Bikis', ring: 3, crop: [72, 72, 13, 16, 149.25, 149.25, -25.37, -20.9] },
  { img: 'b-frame5.webp', alt: '', photo: [100, 100, 0, 0], cover: true },
  { img: 'b-f6530.webp', alt: '', photo: [190, 119.58, -84.73, -9.79] },
  { img: 'b-goodday.webp', alt: 'Good Day', ring: 1, crop: [89, 89, 5, 8], cover: true },
  { img: 'b-f6531.webp', alt: '', photo: [133.33, 100, -33.5, 0.37] },
  { img: 'b-f6532.webp', alt: '', photo: [100, 124.96, 0, -4.3] },
  { img: 'b-mariegold.webp', alt: 'Marie Gold', ring: 4, crop: [69, 59, 15, 25, 100, 116.95, 0, -16.95] },
  { img: 'b-f2590.webp', alt: '', photo: [177.68, 100, -26.3, 0] },
  { img: 'b-f2591.webp', alt: '', photo: [100, 133.33, -0.34, -14.74] },
  { img: 'b-jimjam.webp', alt: 'JimJam', ring: 3, crop: [84.31, 47, 8.24, 26.5], rot: -9.3, cover: true },
];

const SOCIAL = [
  ['Instagram', 'instagram', ''],
  ['Facebook', 'facebook', 'is-fb'],
  ['YouTube', 'youtube', ''],
  ['LinkedIn', 'linkedin', 'is-in'],
  ['X', 'x', ''],
];

/* ---------------- helpers ---------------- */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* ---------------- AI notice ---------------- */
function initNotice() {
  const notice = $('#aiNotice');
  const close = $('#aiNoticeClose');
  const setH = () => document.documentElement.style.setProperty('--header-h', `${$('#siteHeader').offsetHeight}px`);
  if (sessionStorage.getItem('aiNoticeClosed') === '1') notice.classList.add('is-hidden');
  close.addEventListener('click', () => {
    notice.classList.add('is-hidden');
    sessionStorage.setItem('aiNoticeClosed', '1');
    setTimeout(setH, 320);
  });
  setH();
  window.addEventListener('resize', setH);
}

/* ---------------- desktop dropdowns ---------------- */
function initDropdowns() {
  const bar = $('.nav-bar');
  const scrim = $('#ddScrim');
  let openKey = null;
  let closeT;

  const position = (item, dd) => {
    const barRect = bar.getBoundingClientRect();
    const r = item.getBoundingClientRect();
    if (item.dataset.align === 'right') {
      // right-side menus hang from the right edge, as in the Figma variants (x 756 → 1406 on 1440)
      dd.style.left = 'auto';
      dd.style.right = '34px';
    } else {
      const left = Math.min(r.left - barRect.left - 18, barRect.width - dd.offsetWidth - 16);
      dd.style.left = `${Math.max(16, left)}px`;
      dd.style.right = 'auto';
    }
  };

  const open = (key) => {
    clearTimeout(closeT);
    if (openKey === key) return;
    closeAll();
    const item = $(`.nav-item[data-dd="${key}"]`);
    const dd = $(`#dd-${key}`);
    position(item, dd);
    item.classList.add('is-open');
    $('.nav-link', item).setAttribute('aria-expanded', 'true');
    dd.classList.add('is-open');
    scrim.classList.add('is-on');
    openKey = key;
  };
  const closeAll = () => {
    $$('.nav-item.is-open').forEach((i) => { i.classList.remove('is-open'); $('.nav-link', i).setAttribute('aria-expanded', 'false'); });
    $$('.dd.is-open').forEach((d) => d.classList.remove('is-open'));
    scrim.classList.remove('is-on');
    openKey = null;
  };
  const scheduleClose = () => { clearTimeout(closeT); closeT = setTimeout(closeAll, 160); };

  $$('.nav-item.has-dd').forEach((item) => {
    const key = item.dataset.dd;
    item.addEventListener('mouseenter', () => !mqMobileNav.matches && open(key));
    item.addEventListener('mouseleave', scheduleClose);
    $('.nav-link', item).addEventListener('click', () => (openKey === key ? closeAll() : open(key)));
  });
  $$('.dd').forEach((dd) => {
    dd.addEventListener('mouseenter', () => clearTimeout(closeT));
    dd.addEventListener('mouseleave', scheduleClose);
  });
  scrim.addEventListener('click', closeAll);
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeAll());
  window.addEventListener('resize', closeAll);
}

/* ---------------- mobile menu ---------------- */
function initMobileMenu() {
  const burger = $('#navBurger');
  const menu = $('#mobileMenu');
  const toggle = (force) => {
    const show = force ?? menu.hidden;
    menu.hidden = !show;
    burger.setAttribute('aria-expanded', String(show));
    burger.setAttribute('aria-label', show ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', show);
  };
  burger.addEventListener('click', () => toggle());
  mqMobileNav.addEventListener('change', (e) => !e.matches && toggle(false));
  $$('.m-acc', menu).forEach((acc) => {
    const head = $('button.m-acc__head', acc);
    if (!head) return;
    head.addEventListener('click', () => {
      const isOpen = acc.classList.contains('is-open');
      $$('.m-acc.is-open', menu).forEach((a) => { a.classList.remove('is-open'); $('.m-acc__head', a).setAttribute('aria-expanded', 'false'); });
      if (!isOpen) { acc.classList.add('is-open'); head.setAttribute('aria-expanded', 'true'); }
    });
  });
  // nested sections (Our Products > Categories / Brands); locked ones don't open yet
  $$('.m-sacc:not(.m-sacc--locked)', menu).forEach((sec) => {
    const head = $('.m-sacc__head', sec);
    head.addEventListener('click', () => {
      const open = !sec.classList.contains('is-open');
      sec.classList.toggle('is-open', open);
      head.setAttribute('aria-expanded', String(open));
    });
  });
}

/* ---------------- socials ---------------- */
function initSocial() {
  $$('[data-social]').forEach((wrap) => {
    const menu = wrap.classList.contains('social--menu');
    wrap.innerHTML = SOCIAL.map(([label, key, cls]) => {
      const src = menu ? `/assets/nav/m-${key}.svg` : `/assets/footer/${key === 'linkedin' ? 'linkedin' : 'social-' + key}.svg`;
      return `<a href="#" class="${cls}" aria-label="Britannia on ${label}"><img src="${src}" alt="" /></a>`;
    }).join('');
  });
}

/* ---------------- journey of quality ---------------- */
function initJourney() {
  const tabs = $('#jTabs');
  const track = $('#jTrack');
  const viewport = $('#jViewport');
  const acc = $('#jAcc');
  const prev = $('#jPrev');
  const next = $('#jNext');
  let active = 0;

  const pad = (i) => String(i + 1).padStart(2, '0');
  const chip = (s) => `<span class="j-chip"><img src="/assets/journey/icon-quality.svg" alt="" />${esc(s.tag)}</span>`;

  tabs.innerHTML = STAGES.map((s, i) => `
    <button class="j-tab" role="tab" id="jtab-${i}" aria-controls="jcard-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
      <span class="j-tab__n">${pad(i)}</span><span class="j-tab__l">${esc(s.tab)}</span>
    </button>`).join('');

  track.innerHTML = STAGES.map((s, i) => `
    <article class="j-card" id="jcard-${i}" role="tabpanel" aria-labelledby="jtab-${i}" data-i="${i}">
      <div class="j-card__media"><img src="${s.img}" alt="${esc(s.alt)}" loading="lazy" />${chip(s)}</div>
      <div class="j-card__text">
        <p class="j-card__num">${pad(i)}</p>
        <h3 class="j-card__title">${esc(s.title)}</h3>
        <span class="j-card__rule"></span>
        <p class="j-card__line">${esc(s.line)}</p>
      </div>
    </article>`).join('');

  acc.innerHTML = STAGES.map((s, i) => `
    <div class="ja-item${i === 0 ? ' is-open' : ''}">
      <button class="ja-head" aria-expanded="${i === 0}">${pad(i)} ${esc(s.tab)}<span class="ja-head__sign" aria-hidden="true"></span></button>
      <div class="ja-body"><div class="ja-body__inner"><div>
        <h3 class="ja-title">${esc(s.title)}</h3>
        <p class="ja-line">${esc(s.line)}</p>
        <div class="ja-media"><img src="${s.img}" alt="${esc(s.alt)}" loading="lazy" />${chip(s)}</div>
      </div></div></div>
    </div>`).join('');

  const cards = $$('.j-card', track);
  const tabBtns = $$('.j-tab', tabs);

  // Card placement (motion from the reference "Key milestones" section):
  // the active card starts at the left content edge; on the last stop it instead ends at the
  // right content edge (in line with the end of the tab row). Passed cards line up to its left
  // and stay visible, peeking in at the edge; up to 2 upcoming cards follow on the right.
  const desktop = window.matchMedia('(min-width: 768px)');
  const tablet = window.matchMedia('(max-width: 1240px)');
  const layout = () => {
    if (!desktop.matches) return;
    const n = cards.length;
    const AHEAD = 2;
    const GAP = 24;
    const SMALL = 340;
    const activeW = tablet.matches ? 680 : 760; // matches .j-card.is-active width in CSS
    const vp = viewport.getBoundingClientRect();
    const box = $('.journey .container').getBoundingClientRect();
    const left = box.left - vp.left;
    const right = box.right - vp.left;
    const anchor = active === n - 1 ? right - activeW : left;
    cards.forEach((c, k) => {
      const d = k - active;
      const x = d === 0 ? anchor
        : d < 0 ? anchor + d * (SMALL + GAP)
        : anchor + activeW + GAP + (d - 1) * (SMALL + GAP);
      const shown = d <= AHEAD;
      c.style.setProperty('--x', `${x}px`);
      c.style.setProperty('--o', shown ? 1 : 0);
      c.classList.toggle('is-out', !shown);
      c.setAttribute('aria-hidden', String(d !== 0 && (d > AHEAD || x + SMALL < left)));
    });
  };
  window.addEventListener('resize', layout);

  const go = (i, focusTab = false) => {
    active = Math.max(0, Math.min(STAGES.length - 1, i));
    cards.forEach((c, k) => {
      c.classList.toggle('is-active', k === active);
    });
    tabBtns.forEach((t, k) => {
      t.setAttribute('aria-selected', String(k === active));
      t.tabIndex = k === active ? 0 : -1;
    });
    // keep the active tab visible inside the (tablet-scrollable) tab row without moving the page
    const t = tabBtns[active];
    if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: t.offsetLeft - (tabs.clientWidth - t.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
    if (focusTab) tabBtns[active].focus({ preventScroll: true });
    prev.disabled = active === 0;
    next.disabled = active === STAGES.length - 1;
    layout();
  };

  tabBtns.forEach((t, i) => t.addEventListener('click', () => go(i)));
  tabs.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1, true); }
  });
  cards.forEach((c, i) => c.addEventListener('click', () => i !== active && go(i)));
  prev.addEventListener('click', () => go(active - 1));
  next.addEventListener('click', () => go(active + 1));

  // swipe / drag
  let startX = null;
  viewport.addEventListener('pointerdown', (e) => { startX = e.clientX; });
  viewport.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
    startX = null;
  });

  // mobile accordion (rows fade up in sequence on scroll, like the desktop reveals)
  $$('.ja-item', acc).forEach((item) => {
    item.classList.add('reveal');
    $('.ja-head', item).addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      $$('.ja-item', acc).forEach((o) => { o.classList.remove('is-open'); $('.ja-head', o).setAttribute('aria-expanded', 'false'); });
      if (!wasOpen) { item.classList.add('is-open'); $('.ja-head', item).setAttribute('aria-expanded', 'true'); }
    });
  });

  track.classList.add('no-anim');
  go(0);
  requestAnimationFrame(() => requestAnimationFrame(() => track.classList.remove('no-anim')));
}

/* ---------------- focus areas (auto-advancing accordion) ---------------- */
function initFocus() {
  const list = $('#focusList');
  const DURATION = 7000;
  list.innerHTML = FOCUS.map((f, i) => `
    <div class="f-item${i === 0 ? ' is-active' : ''}" data-i="${i}">
      <button class="f-item__head" aria-expanded="${i === 0}" aria-controls="fpanel-${i}">
        <img class="f-item__icon" src="${f.icon}" alt="" width="40" height="40" />
        <span class="f-item__titles"><span class="f-item__title">${esc(f.title)}</span><span class="f-item__sub">${esc(f.sub)}</span></span>
      </button>
      <div class="f-item__panel" id="fpanel-${i}">
        <p class="f-item__line">${esc(f.line)}</p>
        <div class="f-stats">${f.stats.map(([n, l]) => `<div class="f-stat"><p class="f-stat__num">${esc(n)}</p><p class="f-stat__label">${esc(l)}</p></div>`).join('')}</div>
      </div>
      <span class="f-item__progress"></span>
    </div>`).join('');

  const items = $$('.f-item', list);
  const bars = items.map((it) => $('.f-item__progress', it));
  let active = 0;
  let inView = false;
  let elapsed = 0;
  let last = 0;

  const set = (i) => {
    active = (i + items.length) % items.length;
    elapsed = 0;
    items.forEach((it, k) => {
      const on = k === active;
      it.classList.toggle('is-active', on);
      bars[k].style.width = '0%';
      $('.f-item__head', it).setAttribute('aria-expanded', String(on));
    });
  };

  // progress runs while the section is on screen, then advances
  const tick = (now) => {
    const dt = last ? Math.min(now - last, 100) : 0;
    last = now;
    const paused = !inView || reduceMotion; // keeps running on hover/click; pauses only off-screen
    if (!paused) {
      elapsed += dt;
      bars[active].style.width = `${Math.min(elapsed / DURATION, 1) * 100}%`;
      if (elapsed >= DURATION) set(active + 1);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  items.forEach((it, i) => {
    $('.f-item__head', it).addEventListener('click', () => i !== active && set(i));
  });

  new IntersectionObserver((entries) => {
    inView = entries[entries.length - 1].isIntersecting; // latest entry wins
  }, { threshold: 0, rootMargin: '0px 0px -30% 0px' }).observe(list);
}

/* ---------------- marquees ---------------- */
function initBrandStrip() {
  const track = $('.brand-strip__track');
  const ring = (n) => `style="--ring:url('${F}tile-r${n}.svg')"`;
  track.innerHTML = BRANDS.map((b) => {
    if (b.fill) return `<li class="btile btile--white"><img class="fill" src="${F}${b.img}" alt="${esc(b.alt)}" /></li>`;
    if (b.photo) {
      const [iw, ih, il, it] = b.photo;
      return `<li class="btile"><span class="crop" style="--w:100px;--h:100px;--iw:${iw}%;--ih:${ih}%;--il:${il}%;--it:${it}%"><img ${b.cover ? 'class="cover"' : ''} src="${F}${b.img}" alt="" /></span></li>`;
    }
    const [w, h, x, y, iw = 100, ih = 100, il = 0, it = 0] = b.crop;
    const vars = `--w:${w}px;--h:${h}px;--x:${x}px;--y:${y}px;--iw:${iw}%;--ih:${ih}%;--il:${il}%;--it:${it}%${b.rot ? `;--rot:${b.rot}deg` : ''}`;
    return `<li class="btile ${b.ring ? 'btile--ring' : 'btile--white'}" ${b.ring ? ring(b.ring) : ''}><span class="crop" style="${vars}"><img ${b.cover ? 'class="cover"' : ''} src="${F}${b.img}" alt="${esc(b.alt)}" /></span></li>`;
  }).join('');
}

function initMarquees() {
  $$('[data-marquee]').forEach((m) => {
    const track = $('.marquee__track', m);
    const originals = [...track.children];
    originals.forEach((n) => {
      const c = n.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      $$('a,button', c).forEach((a) => (a.tabIndex = -1));
      track.appendChild(c);
    });
    const speed = Number(m.dataset.speed || 40); // px per second
    const setDur = () => {
      const w = track.scrollWidth / 2;
      track.style.setProperty('--marquee-dur', `${Math.max(10, w / speed)}s`);
    };
    setDur();
    window.addEventListener('resize', setDur);
    if (reduceMotion) track.style.animation = 'none';
  });
}

/* ---------------- count-up numbers ---------------- */
function initCounters() {
  const els = $$('[data-count]');
  if (reduceMotion) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target;
      const target = Number(el.dataset.count);
      if (target === 0) return; // "Zero" stays as written
      const fmt = el.dataset.format ? new Intl.NumberFormat(el.dataset.format) : { format: (n) => String(n) };
      const t0 = performance.now();
      const dur = 1400;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt.format(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0, rootMargin: '0px 0px -30% 0px' }); // count once the tile is well inside the screen
  els.forEach((el) => {
    if (Number(el.dataset.count) !== 0) el.textContent = '0'; // wait at 0 until landed on
    io.observe(el);
  });
}

/* ---------------- text appear on landing ---------------- */
// Headings rise word by word from behind a mask; eyebrows, sub copy and buttons fade up around them.
// Each text group (a heading's parent block) plays once, the first time it scrolls into view.
function initTextAppear() {
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  const HEAD = 'main h1, main h2, .newsletter__title';
  const SUB = '.hero__sub, .cta__sub, .body-m';
  const SUPPORT = '.eyebrow, .btn';
  const splitWords = (el) => {
    const words = [];
    [...el.childNodes].forEach((node) => {
      if (node.nodeType !== 3) return; // keep <br> and other elements as they are
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(' '); return; }
        const outer = document.createElement('span'); outer.className = 'tw';
        const inner = document.createElement('span'); inner.textContent = part;
        outer.append(inner); frag.append(outer); words.push(inner);
      });
      node.replaceWith(frag);
    });
    return words;
  };
  const groups = new Set($$(HEAD).map((h) => h.parentElement));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.__ta.forEach((el) => el.classList.add('is-in'));
      io.unobserve(e.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px -30% 0px' }); // start once the block is well inside the screen
  groups.forEach((g) => {
    const items = $$(`:scope > :is(${HEAD}, ${SUB}, ${SUPPORT})`, g);
    let t = 0;
    items.forEach((el) => {
      if (el.matches(HEAD)) {
        el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
        const words = splitWords(el);
        words.forEach((w, i) => { w.style.setProperty('--d', `${t + i * 70}ms`); w.setAttribute('aria-hidden', 'true'); });
        t += 120 + words.length * 70;
      } else if (el.matches(SUB)) {
        el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
        const words = splitWords(el);
        const start = Math.max(0, t - 250); // overlaps the heading's tail
        words.forEach((w, i) => { w.style.setProperty('--d', `${start + i * 25}ms`); w.setAttribute('aria-hidden', 'true'); });
        t = start + words.length * 25 + 100;
      } else {
        el.classList.add('ta'); el.style.setProperty('--d', `${t}ms`); t += 140;
      }
    });
    g.__ta = items;
    io.observe(g);
  });
}

/* ---------------- reveal on scroll ---------------- */
function initReveal() {
  const els = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -30% 0px' }); // start once the block is well inside the screen
  els.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });
}

/* ---------------- footer accordions (mobile) + newsletter ---------------- */
function initFooter() {
  const mq = window.matchMedia('(max-width: 767px)');
  $$('[data-facc]').forEach((g) => {
    const head = $('.f-acc-head', g);
    head.addEventListener('click', () => {
      if (!mq.matches) return;
      const open = !g.classList.contains('is-open');
      g.classList.toggle('is-open', open);
      head.setAttribute('aria-expanded', String(open));
    });
  });

  const form = $('#newsletterForm');
  const msg = $('#newsletterMsg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('input', form);
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    msg.classList.toggle('is-error', !ok);
    msg.textContent = ok ? 'Thanks! You’re on the list.' : 'Please enter a valid email address.';
    if (ok) input.value = '';
  });
}

/* ---------------- boot ---------------- */
initNotice();
initDropdowns();
initMobileMenu();
initSocial();
initJourney();
initFocus();
initBrandStrip();
initMarquees();
initCounters();
initTextAppear();
initReveal();
initFooter();
