import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
// Ignore mobile address-bar resizes, which otherwise force costly recalculations mid-scroll.
ScrollTrigger.config({ ignoreMobileResize: true });

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
const desktop = window.matchMedia('(min-width: 900px)').matches;

// The inline failsafe in <head> reveals everything if this script never runs; it ran, so cancel it.
window.clearTimeout((window as any).__revealFailsafe);

/* Smooth scroll: desktop mouse/trackpad only. Phones keep native scrolling, which is faster there. */
let lenis: Lenis | null = null;
if (!reduce && !touch) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const el = document.querySelector<HTMLElement>(a.getAttribute('href')!);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -90 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }),
);

/* Header: hide on scroll down, solid after leaving the top */
const header = document.getElementById('site-header');
let lastY = 0;
let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    header?.classList.toggle('solid', y > 40);
    if (!root.classList.contains('menu-open')) header?.classList.toggle('hide', y > 300 && y > lastY);
    lastY = y;
    ticking = false;
  });
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Full-screen menu (its photo loads only when the menu first opens) */
const menuBtn = document.getElementById('menu-btn');
const setMenu = (open: boolean) => {
  root.classList.toggle('menu-open', open);
  if (open) {
    header?.classList.remove('hide');
    document.querySelectorAll<HTMLImageElement>('#menu img[data-src]').forEach((im) => { im.src = im.dataset.src!; im.removeAttribute('data-src'); });
  }
  menuBtn?.setAttribute('aria-expanded', String(open));
  menuBtn?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.getElementById('menu')?.toggleAttribute('inert', !open);
  open ? lenis?.stop() : lenis?.start();
};
menuBtn?.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* Cursor dot (mouse devices only) */
const cursor = document.querySelector<HTMLElement>('.cursor');
if (cursor && !touch) {
  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
  window.addEventListener('mousemove', (e) => { xTo(e.clientX); yTo(e.clientY); cursor.classList.add('on'); }, { passive: true });
  document.addEventListener('mouseleave', () => cursor.classList.remove('on'));
  document.addEventListener('mouseover', (e) => {
    const hit = (e.target as Element).closest?.('a, button, summary, [data-cursor]');
    cursor.classList.toggle('big', !!hit);
  });
}

/* ---------- Reveals: IntersectionObserver + CSS, independent of pinned sections ---------- */
// Split headings into words so CSS can raise them one by one.
document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
  let n = 0;
  const walk = (node: Node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        (child.textContent || '').split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(part); return; }
          const outer = document.createElement('span');
          outer.className = 'split-line';
          const inner = document.createElement('span');
          inner.textContent = part;
          inner.style.setProperty('--i', String(n++));
          outer.append(inner);
          frag.append(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && !(child as HTMLElement).classList.contains('chip')) walk(child);
    });
  };
  walk(el);
});
document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((g) => [...g.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i))));

const countUp = (el: HTMLElement) => {
  const end = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  if (reduce) { el.textContent = end + suffix; return; }
  const obj = { v: 0 };
  gsap.to(obj, { v: end, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(obj.v) + suffix; } });
};

const revealTargets = '[data-split], [data-reveal], [data-stagger], .img-reveal, [data-count], .statement-text';
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target as HTMLElement;
    el.classList.add('in');
    if (el.dataset.count) countUp(el);
    io.unobserve(el);
  });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
document.querySelectorAll<HTMLElement>(revealTargets).forEach((el) => io.observe(el));

/* ---------- Scroll-linked motion (GSAP), created top to bottom ---------- */
if (!reduce) {
  const mm = gsap.matchMedia();

  /* HOME: horizontal headline. Desktop: pinned and scrubbed. Phones: a light auto-scroll in CSS. */
  const hero = document.querySelector<HTMLElement>('.hero-pin');
  const track = document.querySelector<HTMLElement>('.hero-track');
  if (hero && track) {
    gsap.from('.hero-word', { yPercent: 40, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: 0.07, delay: 0.1 });
    gsap.from('.hero-intro, .hero-scrollhint', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', delay: 0.4 });
    mm.add('(min-width: 761px)', () => {
      const distance = () => track.scrollWidth - window.innerWidth * 0.55;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: hero, start: 'top top', end: () => '+=' + distance() * 1.1, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      tl.to(track, { x: () => -distance(), ease: 'none', duration: 1 }, 0);
      const d = distance();
      const vw = window.innerWidth;
      hero.querySelectorAll<HTMLElement>('.hero-pop').forEach((pop) => {
        const word = pop.parentElement as HTMLElement;
        const center = word.offsetLeft + pop.offsetLeft + pop.offsetWidth / 2;
        const pIn = gsap.utils.clamp(0, 0.95, (center - vw * 0.95) / d);
        const pOut = gsap.utils.clamp(pIn + 0.08, 1, (center - vw * 0.05) / d);
        const rot = Number(pop.dataset.rot || -6);
        tl.fromTo(pop, { scale: 0, rotate: rot }, { scale: 1, rotate: 0, duration: Math.min(0.08, (pOut - pIn) / 3), ease: 'back.out(1.6)' }, pIn);
        tl.to(pop, { scale: 0, rotate: -rot, duration: Math.min(0.06, (pOut - pIn) / 4), ease: 'power2.in' }, Math.max(pIn + 0.08, pOut - 0.06));
      });
      tl.set({}, {}, 1);
    });
  }

  /* HOME: statement words light up as you scroll */
  const statement = document.querySelector<HTMLElement>('.statement-text');
  if (statement) {
    gsap.to(statement.querySelectorAll('.w'), { color: 'var(--ink)', stagger: 0.1, ease: 'none', scrollTrigger: { trigger: statement, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  }

  /* HOME: card expands to full-bleed. Pinned on desktop, a simple scrub on phones. */
  const expand = document.querySelector<HTMLElement>('.expand');
  if (expand) {
    mm.add('(min-width: 761px)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: expand, start: 'top top', end: '+=120%', pin: true, scrub: 0.6, anticipatePin: 1 } });
      tl.fromTo('.expand-media', { clipPath: 'inset(18% 24% 18% 24% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' }, 0)
        .fromTo('.expand-media img', { scale: 1.25 }, { scale: 1, ease: 'none' }, 0)
        .from('.expand-copy > *', { y: 60, opacity: 0, stagger: 0.12, duration: 0.5 }, 0.35);
    });
    mm.add('(max-width: 760px)', () => {
      gsap.fromTo('.expand-media', { clipPath: 'inset(12% 8% 12% 8% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: expand, start: 'top bottom', end: 'center center', scrub: true } });
    });
  }

  /* Image parallax: desktop only (on phones it costs more than it adds) */
  if (desktop && !touch) {
    gsap.utils.toArray<HTMLElement>('.img-reveal img').forEach((im) => {
      gsap.fromTo(im, { scale: 1.15, yPercent: -5 }, { scale: 1.02, yPercent: 5, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /* HOME: stacked cards shrink as the next one covers them */
  const cards = gsap.utils.toArray<HTMLElement>('.stack-card');
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next) return;
    gsap.to(card, { scale: 0.92, opacity: 0.4, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 110px', scrub: true } });
  });

  /* Final collage drifts in */
  const final = document.querySelector<HTMLElement>('.final');
  if (final) {
    final.querySelectorAll<HTMLElement>('.final-img').forEach((im, i) => {
      gsap.fromTo(im, { y: 200 + i * 50, rotate: (i % 2 ? 1 : -1) * 10, scale: 0.75 }, { y: -100 - i * 25, rotate: (i % 2 ? -1 : 1) * 4, scale: 1, ease: 'none', scrollTrigger: { trigger: final, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /* Marquee speeds up with scroll velocity (desktop smooth scroll only) */
  const mq = document.querySelector<HTMLElement>('.marquee-track');
  if (mq && lenis) lenis.on('scroll', ({ velocity }: { velocity: number }) => { mq.style.animationDuration = Math.max(10, 38 - Math.abs(velocity) * 2) + 's'; });

  // Measure in page order, then again once fonts and images have settled the layout.
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* Industries carousel (works with or without motion) */
document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((c) => {
  const slides = [...c.querySelectorAll<HTMLElement>('.ind-slide')];
  const imgs = [...c.querySelectorAll<HTMLImageElement>('.ind-media img')];
  const dots = [...c.querySelectorAll<HTMLButtonElement>('.ind-dot')];
  const tabs = [...c.querySelectorAll<HTMLButtonElement>('.ind-tabs button')];
  let i = 0;
  let timer: number | undefined;
  let visible = false;
  const go = (n: number) => {
    i = (n + slides.length) % slides.length;
    // load the next photo just before it is needed
    [imgs[i], imgs[(i + 1) % imgs.length]].forEach((im) => { if (im?.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); } });
    [slides, imgs, dots, tabs].forEach((list) => list.forEach((el, k) => el.classList.toggle('on', k === i)));
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
  };
  const auto = () => { window.clearInterval(timer); if (!reduce && visible) timer = window.setInterval(() => go(i + 1), 6000); };
  // only rotate while the carousel is on screen
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; auto(); }).observe(c);
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); auto(); }));
  tabs.forEach((t, k) => t.addEventListener('click', () => { go(k); auto(); }));
  c.querySelector('[data-prev]')?.addEventListener('click', () => { go(i - 1); auto(); });
  c.querySelector('[data-next]')?.addEventListener('click', () => { go(i + 1); auto(); });
  go(0);
});
