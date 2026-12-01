(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  /* ---------- Smooth scroll (Lenis) ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new window.Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  window.__lenis = lenis;

  /* ---------- Intro ---------- */
  const intro = document.querySelector('.intro');
  if (intro) {
    let seen = false;
    try { seen = sessionStorage.getItem('dy-intro') === '1'; sessionStorage.setItem('dy-intro', '1'); } catch (e) {}
    if (seen || reduce) intro.remove();
    else {
      lenis && lenis.stop();
      setTimeout(() => { intro.classList.add('done'); lenis && lenis.start(); setTimeout(() => intro.remove(), 1300); }, 1250);
    }
  }

  /* ---------- Split words for scroll-brightening ---------- */
  document.querySelectorAll('[data-words]').forEach(el => {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
            else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    el._w = [...el.querySelectorAll('.w')];
  });
  const wordEls = [...document.querySelectorAll('[data-words]')];

  /* ---------- Reveal on view ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv, .fade, .web').forEach(el => io.observe(el));

  /* ---------- Count-up ---------- */
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      countIO.unobserve(e.target);
      const el = e.target, end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, from = +el.dataset.from || 0, suf = el.dataset.suf || '';
      const t0 = performance.now();
      const tick = t => {
        const p = Math.min((t - t0) / 1800, 1), v = from + (end - from) * (1 - Math.pow(1 - p, 4));
        el.textContent = v.toFixed(dec) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach(el => countIO.observe(el));

  /* ---------- Scroll-driven effects ---------- */
  const nav = document.getElementById('nav');
  const lights = [...document.querySelectorAll('.light')];
  const para = [...document.querySelectorAll('[data-speed]')];
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY, vh = innerHeight;
    nav.classList.toggle('solid', y > 30);
    const navMid = 36;
    nav.classList.toggle('on-light', lights.some(l => { const r = l.getBoundingClientRect(); return r.top <= navMid && r.bottom >= navMid; }));
    if (!reduce) {
      para.forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const prog = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = `translate3d(0, ${(prog * parseFloat(el.dataset.speed) * 100).toFixed(1)}px, 0)`;
      });
    }
    wordEls.forEach(el => {
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1);
      const n = Math.round(p * el._w.length);
      el._w.forEach((w, i) => w.classList.toggle('on', reduce || i < n));
    });
    ticking = false;
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  if (lenis) lenis.on('scroll', req);
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  onScroll();

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById('menuBtn');
  menuBtn && menuBtn.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', open);
    open ? lenis && lenis.stop() : lenis && lenis.start();
  });

  /* ---------- Work filters ---------- */
  document.querySelectorAll('.filters').forEach(group => {
    const grid = document.querySelector(group.dataset.target);
    group.addEventListener('click', e => {
      const b = e.target.closest('.chip-btn'); if (!b) return;
      group.querySelectorAll('.chip-btn').forEach(c => c.classList.toggle('on', c === b));
      grid.querySelectorAll('.item').forEach(it => it.classList.toggle('hide', b.dataset.f !== 'All' && it.dataset.cat !== b.dataset.f));
      lenis && lenis.resize();
    });
  });

  /* ---------- FAQ: one open at a time ---------- */
  document.querySelectorAll('.faq').forEach(f => f.addEventListener('toggle', e => {
    if (e.target.open) f.querySelectorAll('details[open]').forEach(d => d !== e.target && (d.open = false));
    setTimeout(() => lenis && lenis.resize(), 50);
  }, true));

  /* ---------- Anchor links through Lenis ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || !lenis || a.getAttribute('href').length < 2) return;
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -90 }); }
  });
})();
