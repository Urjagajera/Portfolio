import React from 'react';
import { PROGRAMS, BELIEF } from '../data/programs';
import { TABS } from '../components/Tabs';
import ThreeWords from '../components/ThreeWords';

// fixed height: later sections keep their place while this one is still loading
export const PROGRAMS_HEIGHT = 4920;

const FILLS = TABS.slice(0, 4).map((t) => t.on); // card fills come from the side tabs
const Rich = ({ parts }) => parts.map(([t, hi], i) => <span key={i} style={hi ? { fontWeight: 700 } : undefined}>{t}</span>);
const TAB_W = 300;
const TAB_H = 64;
const TAB_STEP = 312;
const CARD_H = 640;

const List = ({ title, items }) => (
  <div>
    <h3 style={{ margin: '0 0 10px', fontSize: 21, fontWeight: 700 }}>{title}</h3>
    <ul className="list-none p-0 m-0">
      {items.map((t) => <li key={t} style={{ padding: '9px 0', borderTop: '1px solid rgba(20,20,20,.2)', fontSize: 21, lineHeight: '30px' }}>{t}</li>)}
    </ul>
  </div>
);

// A paper folder. Its tab sticks out on top; later folders slide up over it and leave only the tab visible.
function Card({ p, i, n }) {
  const [src, caption] = p.photo;
  return (
    <article className="sticky" style={{ top: 95, height: CARD_H, marginBottom: 130, zIndex: i + 1 }}>
      <div
        className="absolute grain flex items-center"
        style={{ right: 60 + (n - 1 - i) * TAB_STEP, top: -TAB_H + 1, width: TAB_W, height: TAB_H, background: FILLS[i], borderRadius: '20px 20px 0 0', fontSize: 19, fontWeight: 600, padding: '0 26px', gap: 12, boxShadow: '0 -6px 14px rgba(50,40,30,.08)', textTransform: 'capitalize' }}
      >
        <span className="whitespace-nowrap">{p.title.toLowerCase().replace('ai-', 'AI-')}</span>
      </div>
      <div
        className="absolute inset-0 grain overflow-hidden"
        style={{ background: FILLS[i], color: '#141414', borderRadius: 26, padding: '48px 64px 40px', boxShadow: '0 1px 0 rgba(255,255,255,.5) inset, 0 -5px 14px rgba(50,40,30,.08), 0 14px 26px rgba(50,40,30,.07)' }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: 56 }}>
          <div>
            <h2 className="m-0 font-display" style={{ fontSize: 46, lineHeight: '52px', whiteSpace: 'nowrap', fontWeight: 800, letterSpacing: '-.02em' }}>{p.title}</h2>
            <p style={{ margin: '16px 0 30px', maxWidth: 860, fontSize: 25, lineHeight: '36px' }}>{p.intro}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44 }}>
              <List title="What I build" items={p.features.slice(0, 4)} />
              <List title="Where I did it" items={p.impact} />
            </div>
          </div>
          <figure className="m-0" style={{ alignSelf: 'start', background: '#fffdf8', padding: '14px 14px 12px', borderRadius: 4, transform: `rotate(${i % 2 ? -1.6 : 1.8}deg)`, boxShadow: '0 2px 4px rgba(50,40,30,.18), 0 18px 30px rgba(50,40,30,.2)' }}>
            <img src={src} alt={caption} loading="lazy" decoding="async" draggable={false} style={{ display: 'block', width: '100%', aspectRatio: '16 / 11', objectFit: 'cover', background: '#eee9df' }} />
            <figcaption style={{ fontSize: 19, lineHeight: '26px', padding: '10px 2px 0' }}>{caption}</figcaption>
          </figure>
        </div>
      </div>
    </article>
  );
}

export default function ProgramsPage() {
  return (
    <div style={{ height: PROGRAMS_HEIGHT, padding: '100px 150px 0' }}>
      <header style={{ display: 'grid', gridTemplateColumns: '1130px 1fr', gap: 60, alignItems: 'end' }}>
        <div>
          <p style={{ margin: '0 0 18px', fontSize: 22, fontWeight: 600, color: '#666' }}>What I believe</p>
          <h2 className="m-0 font-display" style={{ fontSize: 50, lineHeight: '61px', fontWeight: 800, letterSpacing: '-.02em' }}>
            I don&rsquo;t just believe in words. I believe in words that are <span style={{ background: 'linear-gradient(transparent 66%, rgba(150,110,230,.42) 66%)' }}>followed by action</span>.
          </h2>
        </div>
        <p className="m-0" style={{ fontSize: 22, lineHeight: '34px', color: '#444' }}>{BELIEF}</p>
      </header>
      <div style={{ height: 960, paddingTop: 100 }}><ThreeWords /></div>
      <h2 className="font-display" style={{ margin: '0 0 116px', fontSize: 46, lineHeight: '50px', fontWeight: 800, letterSpacing: '-.02em' }}>What I work on</h2>
      <div style={{ height: 4 * (CARD_H + 130) + 330 }}>
        {PROGRAMS.map((p, i) => <Card key={p.id} p={p} i={i} n={PROGRAMS.length} />)}
      </div>
    </div>
  );
}
