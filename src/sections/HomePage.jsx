import React, { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Header from '../components/Header';
import LivingDesk from '../components/LivingDesk';
import Doodle from '../components/Doodle';
import Wordmark from '../components/Wordmark';
import { asset, clamp, easeInOut, useDesign } from '../lib/design';
import { AVAILABILITY, HEADLINE } from '../data/resume';
import ImpactPills from '../components/ImpactPills';
import { INTRO } from '../lib/intro';
import { heroHeight, ABOUT_HEIGHT, CONTACT_HEIGHT, programsHeight } from '../lib/heights';
import { LazySection, lazyPart, preloadWhenIdle } from '../lib/lazy';

// everything below the first screen is a separate file, fetched when it is about to be needed
const Portfolio = lazyPart(() => import('../components/Portfolio'));
const QuickView = lazyPart(() => import('../components/QuickView'));
const ProgramsPage = lazyPart(() => import('./ProgramsPage'));
const AboutPage = lazyPart(() => import('./AboutPage'));
const ContactSection = lazyPart(() => import('./ContactSection'));

const SCENE_H = 1065;       // height of the painted BROWSE + PC composite
const ZIN = 1300;           // scroll distance of the zoom into the monitor
const HOLD = 900;           // scroll distance the portfolio stays pinned
const ZOUT = 1300;          // scroll distance of the zoom back out
const S = 5.6;              // final zoom factor (screen fills the viewport)
const ORIGIN = [945, 620];  // centre of the monitor screen inside the scene
const BTN = [1000, 825];    // TURN ON position inside the scene

export const COMPUTER_H = SCENE_H + ZIN + HOLD + ZOUT;

/* ---------------------------------------------------------------- hero */

const TAG_COLORS = ['#4040c4', '#27b31c', '#b4144f']; // project colours from the What I do cards

function Hero({ onGo }) {
  // the 60-second recruiter view; a link to #60s opens it straight away
  const [quick, setQuick] = useState(() => window.location.hash === '#60s');
  const openQuick = () => { setQuick(true); try { history.replaceState(null, '', '#60s'); } catch { /* ignore */ } };
  const closeQuick = useCallback(() => {
    setQuick(false);
    try { if (window.location.hash === '#60s') history.replaceState(null, '', window.location.pathname + window.location.search); } catch { /* ignore */ }
  }, []);

  const { vh } = useDesign();
  const H = heroHeight(vh);
  const y = Math.round((H - 790) / 2) - 8; // keeps the name block in the middle between the top bar and the desk

  return (
    <section id="home" className="relative grain" style={{ height: H }}>
      <Header />
      <div className="absolute w-full flex items-center justify-center pointer-events-auto select-none" style={{ top: 160 + y }}>
        <h1 className="m-0 flex items-center justify-center intro-rise" style={{ '--d': '120ms' }}>
          <Wordmark style={{ width: 1300, height: 'auto' }} />
        </h1>
      </div>
      {/* top-right: availability + recruiter shortcut */}
      <div className="absolute flex items-center intro-drop" style={{ right: 110, top: 20, gap: 12, '--d': '420ms' }}>
        <a href="#contact" className="hero-cta hero-cta-dark" onClick={(e) => { e.preventDefault(); onGo && onGo('contact'); }}>
          <i className="visitor-dot" aria-hidden="true" />{AVAILABILITY} <span aria-hidden="true">&rarr;</span>
        </a>
        <button type="button" className="hero-cta hero-cta-quick" onClick={openQuick} aria-haspopup="dialog">
          &#9201; 60-sec view
        </button>
        <button type="button" className="hero-cta hero-cta-term" onClick={() => window.dispatchEvent(new Event('open-terminal'))} title="Open my terminal (or press `)">
          <span className="term-glyph" aria-hidden="true">&gt;<i>_</i></span> terminal
        </button>
      </div>
      {quick && <Suspense fallback={null}><QuickView open onClose={closeQuick} /></Suspense>}

      <p className="absolute w-full text-center m-0 intro-fade" style={{ top: 424 + y, fontSize: 27, '--d': '480ms' }}>{HEADLINE}</p>
      <div className="absolute w-full text-center uppercase flex justify-center items-center" style={{ top: 484 + y, fontSize: 20, gap: 18, letterSpacing: '.08em', color: '#555' }}>
        {['Build', '·', 'Create', '·', 'Explore'].map((w, i) => (
          <span key={i} className="intro-word" style={{ '--d': `${560 + i * 75}ms` }}>
            {w === '·' ? w : <span className="tag-word" style={{ display: 'inline-block', '--hc': TAG_COLORS[i / 2] }}>{w}</span>}
          </span>
        ))}
      </div>
      {/* impact strip: the proof points a recruiter should see first */}
      <ImpactPills className="absolute flex justify-center list-none m-0 p-0" style={{ left: 220, right: 220, top: 566 + y, gap: 14 }} base={650} spread={800} fall={-680} />
      <div className="absolute left-0 w-full pointer-events-none" style={{ bottom: 0, height: 170, zIndex: 1, background: 'linear-gradient(rgba(250,250,248,0), #fafaf8)' }} />
      {/* flat stickers in the corners: pick one up and throw it */}
      <Doodle n="compass" x={128} y={150 + y} w={108} r={-8} z={2} intro={700} />
      <Doodle n="cloud" x={1604} y={236 + y} w={150} r={5} z={2} intro={820} />
      <Doodle n="rocket" x={112} y={474 + y} w={118} r={-10} z={2} hint="drag me" intro={1050} />
      <Doodle n="cat" x={1672} y={500 + y} w={104} r={-4} z={2} intro={1180} />
    </section>
  );
}


/* ---------------------------------------- desk backdrop behind the monitor */

// My study desk, modelled in 3D and rendered to two images: desk_room.webp (wall, desk and everything on it) and
// desk_computer.webp (the monitor and keyboard, on a transparent background), which sits in front and zooms.
function DeskBackdrop({ opacity }) {
  const fade = { WebkitMaskImage: 'linear-gradient(transparent, #000 14%)', maskImage: 'linear-gradient(transparent, #000 14%)' };
  const [ready, setReady] = useState(false); // the note and clock hands wait for the picture they sit on
  return (
    <div className="absolute pointer-events-none select-none" style={{ left: 0, top: 0, width: 1890, height: SCENE_H, opacity, willChange: 'opacity', ...fade }}>
      <img ref={(el) => { if (el?.complete && el.naturalWidth) setReady(true); }} onLoad={() => setReady(true)} src="/assets/desk/desk_room.webp" alt="" decoding="async" draggable={false} style={{ display: 'block', width: 1890, height: SCENE_H }} />
      {/* written on the blank card taped to the wall */}
      {ready && <p className="desk-note desk-ink">Every object on this desk has a story.<span>Click one to read it</span></p>}
      {ready && <ClockHands />}
    </div>
  );
}

// Live hands for the wall clock in desk_room.webp, in the viewer's local time.
const CLOCK = [640, 236]; // centre of its face
function ClockHands() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const s = now.getSeconds();
  const m = now.getMinutes() + s / 60;
  const h = (now.getHours() % 12) + m / 60;
  const [cx, cy] = CLOCK;
  const hand = (deg, len, tail, width, color) => (
    <line x1={cx} y1={cy + tail} x2={cx} y2={cy - len} stroke={color} strokeWidth={width} strokeLinecap="round" transform={`rotate(${deg} ${cx} ${cy})`} />
  );
  return (
    <svg className="absolute desk-ink desk-hands" viewBox={`0 0 1890 ${SCENE_H}`} style={{ left: 0, top: 0, width: 1890, height: SCENE_H }} aria-label={now.toLocaleTimeString()}>
      {hand(h * 30, 34, 6, 5, '#2b2b2b')}
      {hand(m * 6, 52, 7, 3.4, '#2b2b2b')}
      {hand(s * 6, 56, 13, 1.6, '#c8402f')}
      <circle cx={cx} cy={cy} r="4.5" fill="#c8402f" />
    </svg>
  );
}

/* ------------------------------------------------ computer + portfolio */

function Computer({ on, setOn, onOpenProject, onMode, travelling }) {
  const { z, vh } = useDesign();
  const outer = useRef(null);
  const [r, setR] = useState(-1);
  const [noteOpen, setNoteOpen] = useState(false);
  // mount the (heavy) Browse window ahead of time while the browser is idle, hidden, so its first render
  // doesn't land in the middle of the zoom and stall a frame
  const [warm, setWarm] = useState(false);
  useEffect(() => {
    // ...but only after the opening sequence has finished, so it never costs the intro a frame
    const ric = window.requestIdleCallback;
    let h = 0;
    const t = setTimeout(() => { h = ric ? ric(() => setWarm(true), { timeout: 1500 }) : setTimeout(() => setWarm(true), 300); }, INTRO.delay + 2300);
    return () => { clearTimeout(t); if (ric) window.cancelIdleCallback(h); else clearTimeout(h); };
  }, []);

  const pinStart = () => {
    const top = outer.current.getBoundingClientRect().top + window.scrollY;
    return top / z + SCENE_H - vh;
  };

  // one update per frame, and only while the scene is near the viewport: outside that range r is pinned, so
  // React skips re-rendering this (heavy) subtree for scrolls elsewhere on the page
  useLayoutEffect(() => {
    let raf = 0;
    const read = () => { raf = 0; setR(clamp(window.scrollY / z - pinStart(), -800, ZIN + HOLD + ZOUT + 800)); };
    const on2 = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', on2, { passive: true });
    window.addEventListener('resize', on2);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on2); window.removeEventListener('resize', on2); };
  }, [z, vh]);

  const p = clamp(r / ZIN);
  const q = clamp((r - ZIN - HOLD) / ZOUT);
  const scale = 1 + (S - 1) * (easeInOut(p) - easeInOut(q));
  const dark = clamp((p - 0.82) / 0.18) * (1 - clamp(q / 0.35));
  // the desktop fades in as the monitor fills the viewport (with or without clicking TURN ON)
  const reveal = clamp((p - 0.72) / 0.22);
  const showPortfolio = reveal > 0.02 || on;
  const mountPortfolio = showPortfolio || warm;
  const winOpacity = showPortfolio ?Math.max(reveal, on && p > 0.98 ? 1 : 0) * (1 - clamp(q / 0.3)) : 0;
  const mode = p > 0.55 && q < 0.6 ? 'portfolio' : 'home';

  useEffect(() => { onMode(mode); }, [mode]);


  // never leave the zoom half-way: when scrolling stops mid-zoom, finish it in the direction you were going
  useEffect(() => {
    let last = window.scrollY, dir = 1, t = 0;
    const settle = () => {
      if (travelling?.current) return; // a tab jump is passing through
      const rr = window.scrollY / z - pinStart();
      const pp = rr / ZIN, qq = (rr - ZIN - HOLD) / ZOUT;
      let to = null;
      if (pp > 0.02 && pp < 0.995) to = dir > 0 ? ZIN + 4 : 0;
      else if (qq > 0.005 && qq < 0.98) to = dir > 0 ? ZIN + HOLD + ZOUT + 2 : ZIN + HOLD - 2;
      if (to !== null) window.scrollTo({ top: (pinStart() + to) * z, behavior: 'smooth' });
    };
    const onS = () => {
      const y = window.scrollY;
      if (y !== last) dir = y > last ? 1 : -1;
      last = y;
      clearTimeout(t);
      t = setTimeout(settle, 160);
    };
    window.addEventListener('scroll', onS, { passive: true });
    return () => { window.removeEventListener('scroll', onS); clearTimeout(t); };
  }, [z, vh]);

  // the Browse window fills the screen (leaving room for the side tabs), instead of a fixed size
  const fit = Math.min(1.45, (1890 - 170) / 1181, (vh - 70) / 737);

  const turnOn = () => {
    setOn(true);
    const target = (pinStart() + ZIN + 4) * z;
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  // closing the portfolio window: glide slowly down to the "4 main ways" section
  const slowScrollToPrograms = useCallback(() => {
    const el = document.getElementById('how-do');
    if (!el) return;
    const from = window.scrollY;
    const to = el.getBoundingClientRect().top + window.scrollY;
    const dur = 2000;
    const t0 = performance.now();
    const cancel = () => { cancelAnimationFrame(raf); };
    let raf = 0;
    const step = (now) => {
      const t = clamp((now - t0) / dur);
      window.scrollTo(0, from + (to - from) * easeInOut(t));
      if (t < 1) raf = requestAnimationFrame(step);
      else { window.removeEventListener('wheel', cancel); window.removeEventListener('touchstart', cancel); }
    };
    window.addEventListener('wheel', cancel, { passive: true, once: true });
    window.addEventListener('touchstart', cancel, { passive: true, once: true });
    raf = requestAnimationFrame(step);
  }, []);

  const [bx, by] = BTN;
  const dx = ((bx - ORIGIN[0]) * (1 - scale)) / scale;
  const dy = ((by - ORIGIN[1]) * (1 - scale)) / scale;

  return (
    <section id="portfolio" ref={outer} className="relative" style={{ height: COMPUTER_H, overflow: 'clip' }}>
      {/* layer 1: painted BROWSE + PC, pinned with its bottom on the viewport bottom */}
      <div className="sticky" style={{ top: (vh - SCENE_H) || 0, height: SCENE_H, width: 1890 }}>
        <div className="absolute inset-0" style={{ transform: `scale(${scale})`, transformOrigin: `${ORIGIN[0]}px ${ORIGIN[1]}px`, willChange: 'transform' }}>
          <DeskBackdrop opacity={Math.max(1 - clamp((p - 0.12) / 0.45), clamp((q - 0.2) / 0.6))} />
          <img src="/assets/desk/desk_computer.webp" alt="My vintage computer" decoding="async" draggable={false} style={{ position: 'relative', width: 1890, height: SCENE_H, display: 'block' }} />
          <LivingDesk active={p < 0.03 || q > 0.97} />
          <div className="absolute left-0 w-full pointer-events-none" style={{ top: 700, height: SCENE_H - 700, background: 'linear-gradient(rgba(250,250,248,0), #fafaf8 70%)', opacity: clamp(q * 2.5) }} />
          {!on && reveal < 0.5 && (
            <button
              onClick={turnOn}
              className="absolute text-white italic flex items-center justify-center"
              style={{
                left: bx - 41, top: by - 17, width: 82, height: 35, borderRadius: 18, background: '#0d0d0d',
                border: '1px solid rgba(255,255,255,.25)', fontSize: 16, letterSpacing: '.01em',
                transform: `translate(${dx}px, ${dy}px) scale(${1 / scale})`, opacity: clamp((r + 400) / 300) * (1 - clamp(reveal * 2)),
              }}
            >
              TURN ON
            </button>
          )}
        </div>
      </div>

      {/* layer 2: black screen + portfolio window, viewport sized */}
      <div className="absolute left-0 top-0 w-full" style={{ height: '100%', pointerEvents: 'none' }}>
        <div className="sticky top-0" style={{ height: vh, width: 1890 }}>
          <div className="absolute inset-0 keep-dark" style={{ background: noteOpen ? '#000' : '#141414', opacity: dark, transition: 'background .6s' }} />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ opacity: winOpacity, visibility: winOpacity > 0 ? 'visible' : 'hidden', pointerEvents: winOpacity > 0.5 ? 'auto' : 'none' }}
          >
            {mountPortfolio && (
              <Suspense fallback={<p className="keep-dark" style={{ color: '#ddd', fontSize: 24 }}>Opening my portfolio...</p>}>
                <Portfolio onOpenProject={onOpenProject} fit={fit} onNote={setNoteOpen} onClose={slowScrollToPrograms} />
              </Suspense>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------ how do we do this */

const PROGRAMS = [
  ['Think Beyond Code', 'Ideas, logic, and creativity before the code begins.'],
  ['Explore What’s New', 'New ideas, new technology, and things worth figuring out.'],
  ['Build What Interests Me', 'If something catches my attention, I want to build it.'],
  ['Curious About AI', 'Exploring how machines can learn, adapt, and solve problems.'],
];

function HowDo({ onPrograms }) {
  return (
    <section id="how-do" className="relative" style={{ height: 830, padding: '120px 150px 0', display: 'grid', gridTemplateColumns: '430px 1fr', columnGap: 110, alignContent: 'start' }}>
      <figure className="photo-print" style={{ transform: 'rotate(-2deg)' }}>
        <img src="/assets/thumbs/me-prize.webp" alt="Me holding the 2nd prize cheque at CHAOS2COMMIT" width="440" height="440" loading="lazy" decoding="async" draggable={false} />
        <figcaption>2nd prize at CHAOS2COMMIT 2026</figcaption>
      </figure>
      <div>
        <h2 className="m-0 font-display" style={{ fontSize: 46, lineHeight: '54px', fontWeight: 800, letterSpacing: '-.02em', marginBottom: 34 }}>
          4 things that shape how I think, learn and build
        </h2>
        {PROGRAMS.map(([a, b]) => (
          <button key={a} type="button" onClick={onPrograms} className="shape-row">
            <b>{a}</b><span>{b}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function HomePage({ on, setOn, onOpenProject, onMode, onGo, travelling }) {
  const { vh } = useDesign();
  useEffect(() => preloadWhenIdle([QuickView, ProgramsPage, AboutPage, ContactSection], INTRO.delay + 3500), []);
  return (
    <>
      <Hero onGo={onGo} />
      <Computer on={on} setOn={setOn} onOpenProject={onOpenProject} onMode={onMode} travelling={travelling} />
      <HowDo onPrograms={() => onGo('programs')} />
      <LazySection id="programs" height={programsHeight(vh)} part={ProgramsPage} />
      <LazySection id="about" height={ABOUT_HEIGHT} part={AboutPage} />
      <LazySection id="contact" height={CONTACT_HEIGHT} part={ContactSection} />
    </>
  );
}
