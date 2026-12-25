import React from 'react';
import { PROGRAMS, BELIEF } from '../data/programs';
import { TABS } from '../components/Tabs';
import ThreeWords from '../components/ThreeWords';
import { beliefHeight, programsHeight } from '../lib/heights';
import { useDesign } from '../lib/design';

const LINE_W = 1225;
const [BELIEF_1, BELIEF_2] = BELIEF.split(/(?<=ideas become) /);
const Even = ({ children }) => <span style={{ display: 'block', whiteSpace: 'nowrap', textAlign: 'justify', textAlignLast: 'justify' }}>{children}</span>;
const FILLS = TABS.slice(0, 4).map((t) => t.on); // card fills come from the side tabs
const Rich = ({ parts }) => parts.map(([t, hi], i) => <span key={i} style={hi ? { fontWeight: 700 } : undefined}>{t}</span>);
const TAB_W = 300;
const TAB_H = 64;
const TAB_STEP = 312;
const CARD_H = 640;
const CARD_GAP = 130;
const HEAD_TOP = 36; // where the pinned heading rests, and its line height
const HEAD_H = 50;
const CARD_TOP = 180; // cards pin below the heading and their own tab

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
    <article className="sticky" style={{ top: CARD_TOP, height: CARD_H, marginBottom: CARD_GAP, zIndex: i + 1 }}>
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
  const { vh } = useDesign();
  return (
    <div style={{ height: programsHeight(vh), padding: '0 150px' }}>
      {/* exactly one screen tall, whatever the screen: everything here is readable without scrolling */}
      <div style={{ height: beliefHeight(vh), padding: '34px 0 26px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly' }}>
        <header style={{ textAlign: 'center' }}>
          <p style={{ margin: '0 0 8px', fontSize: 21, lineHeight: '28px', fontWeight: 600, color: '#666' }}>What I believe</p>
          {/* four lines sharing the same left and right edge */}
          <h2 className="font-display" style={{ margin: '0 auto', width: LINE_W, fontSize: 44, lineHeight: '54px', fontWeight: 800, letterSpacing: '-.02em' }}>
            <Even>I don&rsquo;t just believe in words. I believe</Even>{' '}
            <Even>in words that are <span style={{ background: 'linear-gradient(transparent 66%, rgba(150,110,230,.42) 66%)' }}>followed by action</span>.</Even>
          </h2>
          <p style={{ margin: '16px auto 0', width: LINE_W, fontSize: 25, lineHeight: '36px', color: '#444' }}><Even>{BELIEF_1}</Even>{' '}<Even>{BELIEF_2}</Even></p>
        </header>
        <ThreeWords />
      </div>
      {/* the heading stays pinned at the top while the folders slide in under it, and leaves together with them */}
      <div style={{ position: 'relative', marginTop: 60, paddingTop: CARD_TOP - HEAD_TOP, height: CARD_TOP - HEAD_TOP + PROGRAMS.length * (CARD_H + CARD_GAP) + 330, boxSizing: 'border-box' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: CARD_TOP + CARD_H + CARD_GAP - HEAD_TOP - HEAD_H, pointerEvents: 'none' }}>
          <h2 className="sticky font-display" style={{ top: HEAD_TOP, margin: 0, textAlign: 'center', fontSize: 46, lineHeight: `${HEAD_H}px`, fontWeight: 800, letterSpacing: '-.02em' }}>What I work on</h2>
        </div>
        {PROGRAMS.map((p, i) => <Card key={p.id} p={p} i={i} n={PROGRAMS.length} />)}
      </div>
    </div>
  );
}
