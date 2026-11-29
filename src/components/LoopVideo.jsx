import React, { useEffect, useRef, useState } from 'react';

// A short, silent, looping clip. It downloads nothing until it is about to scroll into view, plays only while
// visible and pauses when it leaves, so it costs nothing for visitors who never reach it. With "reduce motion"
// on, it shows the poster and native controls instead of autoplaying.
// film: a longer video with sound (e.g. a narrated project film): never autoplays or loops, waits for a click.
export default function LoopVideo({ src, poster, caption, style, className = '', controls = false, ratio = '16 / 9', film = false, filmLength = '' }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  const [started, setStarted] = useState(false); // film mode: the visitor pressed play
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const v = ref.current;
    if (!v || !('IntersectionObserver' in window)) { setNear(true); return undefined; }
    // "in view" isn't enough: the clip can sit inside a window that is mounted but hidden (opacity 0 /
    // visibility hidden), which IntersectionObserver can't see. While in view, re-check real visibility.
    const shown = () => (v.checkVisibility ? v.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : true);
    let timer = 0;
    const sync = () => {
      if (shown()) { setNear(true); if (!film && !reduce && v.paused && v.src) v.play().catch(() => {}); }
      else if (!v.paused) v.pause();
    };
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) { sync(); timer = setInterval(sync, 800); }
      else if (!v.paused) v.pause();
    }, { rootMargin: '200px 0px', threshold: 0.15 });
    io.observe(v);
    const onLoaded = () => sync();
    v.addEventListener('loadeddata', onLoaded);
    return () => { io.disconnect(); clearInterval(timer); v.removeEventListener('loadeddata', onLoaded); };
  }, [reduce, film]);

  return (
    <figure className={`m-0 ${className}`} style={style}>
      <div style={{ position: 'relative' }}>
        <video
          ref={ref}
          src={near || started ? src : undefined}
          poster={near ? poster : undefined}
          muted={!film}
          loop={!film}
          playsInline
          preload={film ? 'metadata' : 'none'}
          controls={reduce || controls || (film && started)}
          aria-label={caption}
          onPlay={() => film && setStarted(true)}
          style={{ display: 'block', width: '100%', aspectRatio: ratio, objectFit: controls ? 'contain' : 'cover', background: controls ? '#fafaf8' : '#111', borderRadius: 10, border: '1.5px solid #222' }}
        />
        {/* films start from a real button press: a dependable user gesture for playing with sound on every phone */}
        {film && !started && (
          <button type="button" className="film-play" onClick={() => { setStarted(true); const v = ref.current; if (v) { if (!v.src && src) v.src = src; v.play().catch(() => {}); } }}>
            <span className="film-play-icon" aria-hidden="true">▶</span>
            <span>Watch the film <small>{filmLength || 'with sound'}</small></span>
          </button>
        )}
      </div>
      {caption && <figcaption style={{ fontSize: 15, color: '#444', marginTop: 8 }}>{caption}</figcaption>}
    </figure>
  );
}
