/* Motion only. Booking, pricing, dates, checks and checkout remain in the main Titan booking form. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scenes = [...document.querySelectorAll('.reveal')];
  const motion = [...document.querySelectorAll('.motion')];
  const hit = new WeakSet();
  function settle(el) {
    if (!el || reduced.matches || hit.has(el)) return;
    hit.add(el);
    el.classList.add('hit');
    setTimeout(() => el.classList.remove('hit'), 850);
  }
  if ('IntersectionObserver' in window && !reduced.matches) {
    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
      entry.target.querySelectorAll('[data-brake]').forEach((el, i) => setTimeout(() => settle(el), 130 + i * 70));
    }), { threshold: .12, rootMargin: '0px 0px 3% 0px' });
    scenes.forEach(scene => observer.observe(scene));
  }
  let last = scrollY, lastTime = performance.now(), velocity = 0, frame = 0;
  function animate() {
    frame = 0;
    if (reduced.matches) return;
    const now = performance.now(), y = scrollY, dt = Math.max(12, now - lastTime);
    const previous = velocity;
    velocity = velocity * .62 + (y - last) / dt * .38;
    const brake = Math.max(-2.1, Math.min(2.1, (previous - velocity) * 1.5));
    for (const el of motion) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -180 || r.top > innerHeight + 180) continue;
      const distance = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      const speed = Number(el.dataset.speed) || .1;
      el.style.setProperty('--parallax', Math.max(-23, Math.min(23, -distance * speed * 170)) + 'px');
      el.style.setProperty('--tilt', brake.toFixed(2) + 'deg');
    }
    last = y; lastTime = now;
    if (Math.abs(velocity) > .025) frame = requestAnimationFrame(animate);
  }
  function schedule() { if (!frame && !reduced.matches) frame = requestAnimationFrame(animate); }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  schedule();
  setTimeout(() => settle(document.querySelector('.hero-photo')), 350);
  reduced.addEventListener?.('change', () => {
    if (reduced.matches) scenes.forEach(scene => scene.classList.add('visible'));
    else schedule();
  });
})();
