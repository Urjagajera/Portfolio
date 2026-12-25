import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';

const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });

// React.lazy that survives a bad connection or a new version going live while the page is open: it tries again,
// then reloads the page once to pick up the new file names. `preload()` fetches the code without showing it.
export function lazyPart(load) {
  const get = () => load().catch(() => wait(700).then(load)).catch((err) => {
    const last = Number(sessionStorage.getItem('part-reload') || 0);
    if (navigator.onLine && Date.now() - last > 60000) {
      sessionStorage.setItem('part-reload', String(Date.now()));
      window.location.reload();
      return new Promise(() => {});
    }
    console.warn('[lazy] part not loaded:', err && err.message);
    return { default: () => null };
  });
  const Part = lazy(get);
  Part.preload = () => load().catch(() => {});
  return Part;
}

// A page section that is only built when the visitor scrolls near it. Its height is reserved from the start, so
// nothing below it moves and the side tabs always land in the right place.
export function LazySection({ id, height, part: Part, margin = 1400 }) {
  const ref = useRef(null);
  const [near, setNear] = useState(() => !('IntersectionObserver' in window));
  useEffect(() => {
    if (near) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true); }, { rootMargin: `${margin}px 0px` });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [near, margin]);
  return (
    <section id={id} ref={ref} style={{ minHeight: height }}>
      {near && <Suspense fallback={null}><div className="lazy-in"><Part /></div></Suspense>}
    </section>
  );
}

// Fetch parts one by one once the browser has nothing better to do. Skipped when the visitor is saving data.
export function preloadWhenIdle(parts, delay) {
  if (navigator.connection?.saveData) return () => {};
  let stop = false;
  const t = setTimeout(async () => { for (const p of parts) { if (stop) return; await p.preload(); } }, delay);
  return () => { stop = true; clearTimeout(t); };
}

// Lazy pictures fade in when they arrive instead of popping in.
export function fadeInPictures() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
  document.addEventListener('load', (e) => {
    const el = e.target;
    if (el.tagName === 'IMG' && el.loading === 'lazy') el.animate([{ opacity: 0 }, {}], { duration: 380, easing: 'ease-out' });
  }, true);
}
