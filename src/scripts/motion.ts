import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

/* Smooth scroll */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const el = document.querySelector(a.getAttribute('href')!);
      if (el) { e.preventDefault(); lenis!.scrollTo(el as HTMLElement, { offset: -90 }); }
    }),
  );
}

/* Header: hide on scroll down, solid after leaving the top */
const header = document.getElementById('site-header');
let lastY = 0;
const onScroll = () => {
  const y = window.scrollY;
  header?.classList.toggle('solid', y > 40);
  if (!root.classList.contains('menu-open')) header?.classList.toggle('hide', y > 300 && y > lastY);
  lastY = y;
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Full-screen menu */
const menuBtn = document.getElementById('menu-btn');
const setMenu = (open: boolean) => {
  root.classList.toggle('menu-open', open);
  if (open) header?.classList.remove('hide');
  menuBtn?.setAttribute('aria-expanded', String(open));
  menuBtn?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.getElementById('menu')?.toggleAttribute('inert', !open);
  open ? lenis?.stop() : lenis?.start();
};
menuBtn?.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* Cursor dot */
const cursor = document.querySelector<HTMLElement>('.cursor');
if (cursor && window.matchMedia('(hover: hover)').matches) {
  const pos = { x: 0, y: 0 };
  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
  window.addEventListener('mousemove', (e) => { pos.x = e.clientX; pos.y = e.clientY; xTo(pos.x); yTo(pos.y); cursor.classList.add('on'); });
  document.addEventListener('mouseleave', () => cursor.classList.remove('on'));
  document.querySelectorAll('a, button, summary, [data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('big'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
  });
}

if (!reduce) {
  /* Headings: word-by-word rise */
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const words: HTMLElement[] = [];
    const walk = (node: Node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          (child.textContent || '').split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const outer = document.createElement('span');
            outer.className = 'split-line';
            outer.style.display = 'inline-block';
            const inner = document.createElement('span');
            inner.textContent = part;
            outer.append(inner);
            frag.append(outer);
            words.push(inner);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && !(child as HTMLElement).classList.contains('chip')) walk(child);
      });
    };
    walk(el);
    gsap.from(words, {
      yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.04,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  /* Generic fade-up */
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
    gsap.from(group.children, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: group, start: 'top 88%', once: true } });
  });

  /* Image parallax inside masks */
  gsap.utils.toArray<HTMLElement>('.img-reveal').forEach((wrap) => {
    const im = wrap.querySelector('img');
    if (!im) return;
    gsap.fromTo(wrap, { clipPath: 'inset(12% 8% 12% 8% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: wrap, start: 'top 95%', end: 'top 40%', scrub: true } });
    gsap.fromTo(im, { scale: 1.2, yPercent: -6 }, { scale: 1.02, yPercent: 6, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* HOME: poster hero intro + scroll parallax */
  const poster = document.querySelector<HTMLElement>('.poster');
  if (poster) {
    const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
    intro
      .fromTo('.hp-orbits ellipse', { strokeDashoffset: 1, strokeDasharray: '1 1' }, { strokeDashoffset: 0, duration: 2.2, stagger: 0.15, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset' }, 0)
      .from('.hp-word', { y: 80, opacity: 0, duration: 1.4, stagger: 0.14 }, 0.15)
      .from('.hp-depth', { attr: { transform: 'translate(0 0)' }, duration: 1.6, ease: 'expo.out' }, 0.55)
      .from('.hp-orb', { scale: 0, rotate: -90, duration: 1.6, ease: 'elastic.out(1, 0.6)', stagger: 0.2 }, 0.6)
      .from('.hp-spark', { scale: 0, opacity: 0, duration: 1, stagger: 0.12, ease: 'back.out(2)' }, 1)
      .from('[data-poster-side] > *', { y: 30, opacity: 0, duration: 1.1, stagger: 0.06 }, 0.4);
    const st = { trigger: poster, start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('.hp-orb-l', { x: 60, y: -110, rotate: 40, ease: 'none', scrollTrigger: st });
    gsap.to('.hp-orb-r', { x: -70, y: 90, rotate: -50, ease: 'none', scrollTrigger: st });
    gsap.to('.hp-top', { y: -50, ease: 'none', scrollTrigger: st });
    gsap.to('.hp-bottom', { y: 40, ease: 'none', scrollTrigger: st });
    gsap.to('.hp-orbits', { rotate: 10, transformOrigin: '50% 50%', ease: 'none', scrollTrigger: st });
    gsap.to('.poster-stage', { scale: 0.9, opacity: 0.4, ease: 'none', scrollTrigger: { trigger: poster, start: 'center top', end: 'bottom top', scrub: true } });
  }

  /* Inner-page decoration drift */
  gsap.utils.toArray<HTMLElement>('[data-deco]').forEach((d) => {
    gsap.from(d, { scale: 0.4, rotate: -40, opacity: 0, duration: 1.6, ease: 'elastic.out(1, 0.7)', delay: 0.3 });
    gsap.to(d, { y: 120, rotate: 25, ease: 'none', scrollTrigger: { trigger: d, start: 'top top', end: '+=800', scrub: true } });
  });
  gsap.utils.toArray<HTMLElement>('.sparkle').forEach((s) => {
    gsap.from(s, { scale: 0, duration: 1, ease: 'back.out(2)', scrollTrigger: { trigger: s, start: 'top 90%', once: true } });
  });
  gsap.utils.toArray<HTMLElement>('.final .orb-wrap').forEach((o, i) => {
    gsap.fromTo(o, { y: 200 * (i ? -1 : 1), rotate: -60 }, { y: -80 * (i ? -1 : 1), rotate: 30, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* HOME: pinned horizontal words */
  const hero = document.querySelector<HTMLElement>('.hero-pin');
  const track = document.querySelector<HTMLElement>('.hero-track');
  if (hero && track) {
    const distance = () => track.scrollWidth - window.innerWidth * 0.55;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: hero, start: 'top top', end: () => '+=' + distance() * 1.1, pin: true, scrub: 0.8, invalidateOnRefresh: true },
    });
    tl.to(track, { x: () => -distance(), ease: 'none', duration: 1 }, 0);
    // Each photo pops in while its word crosses the screen, then shrinks away.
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
    gsap.from('.hero-word', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: 0.08, delay: 0.15 });
    gsap.from('.hero-intro, .hero-scrollhint', { y: 30, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.5 });
  }

  /* HOME: statement words light up as you scroll */
  const statement = document.querySelector<HTMLElement>('.statement-text');
  if (statement) {
    const words = statement.querySelectorAll<HTMLElement>('.w');
    gsap.to(words, { color: 'var(--ink)', stagger: 0.1, ease: 'none', scrollTrigger: { trigger: statement, start: 'top 80%', end: 'bottom 45%', scrub: true } });
    gsap.from(statement.querySelectorAll('.chip'), { scale: 0, rotate: -10, duration: 0.9, ease: 'back.out(1.8)', stagger: 0.12, scrollTrigger: { trigger: statement, start: 'top 70%', once: true } });
  }

  /* HOME: card expands to full-bleed */
  const expand = document.querySelector<HTMLElement>('.expand');
  if (expand) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: expand, start: 'top top', end: '+=120%', pin: true, scrub: 0.6 } });
    tl.fromTo('.expand-media', { clipPath: 'inset(18% 24% 18% 24% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' }, 0)
      .fromTo('.expand-media img', { scale: 1.25 }, { scale: 1, ease: 'none' }, 0)
      .from('.expand-copy > *', { y: 60, opacity: 0, stagger: 0.12, duration: 0.5 }, 0.35);
  }

  /* HOME: stacked cards shrink as the next one covers them */
  const cards = gsap.utils.toArray<HTMLElement>('.stack-card');
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next) return;
    gsap.to(card, { scale: 0.9, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 110px', scrub: true } });
  });

  /* Big numbers count up */
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const obj = { v: 0 };
    gsap.to(obj, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true }, onUpdate: () => { el.textContent = Math.round(obj.v) + suffix; } });
  });

  /* Final collage drifts in */
  const final = document.querySelector<HTMLElement>('.final');
  if (final) {
    final.querySelectorAll<HTMLElement>('.final-img').forEach((im, i) => {
      gsap.fromTo(im, { y: 260 + i * 60, rotate: (i % 2 ? 1 : -1) * 10, scale: 0.7 }, { y: -120 - i * 30, rotate: (i % 2 ? -1 : 1) * 4, scale: 1, ease: 'none', scrollTrigger: { trigger: final, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /* Marquee speeds up with scroll velocity */
  const mq = document.querySelector<HTMLElement>('.marquee-track');
  if (mq && lenis) lenis.on('scroll', ({ velocity }: { velocity: number }) => { mq.style.animationDuration = Math.max(10, 38 - Math.abs(velocity) * 2) + 's'; });
}

/* Industries carousel (works with or without motion) */
document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((c) => {
  const slides = [...c.querySelectorAll<HTMLElement>('.ind-slide')];
  const imgs = [...c.querySelectorAll<HTMLElement>('.ind-media .duo')];
  const dots = [...c.querySelectorAll<HTMLButtonElement>('.ind-dot')];
  const tabs = [...c.querySelectorAll<HTMLButtonElement>('.ind-tabs button')];
  let i = 0;
  let timer: number | undefined;
  const go = (n: number) => {
    i = (n + slides.length) % slides.length;
    [slides, imgs, dots, tabs].forEach((list) => list.forEach((el, k) => el.classList.toggle('on', k === i)));
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
  };
  const auto = () => { window.clearInterval(timer); if (!reduce) timer = window.setInterval(() => go(i + 1), 6000); };
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); auto(); }));
  tabs.forEach((t, k) => t.addEventListener('click', () => { go(k); auto(); }));
  c.querySelector('[data-prev]')?.addEventListener('click', () => { go(i - 1); auto(); });
  c.querySelector('[data-next]')?.addEventListener('click', () => { go(i + 1); auto(); });
  go(0);
  auto();
});

window.addEventListener('load', () => ScrollTrigger.refresh());
