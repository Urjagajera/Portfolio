import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/resume';
import LoopVideo from './LoopVideo';
import './projectboard.css';

// Projects, in two levels: one screen with every project (team work first, then solo work), and one short page per
// project. The row of names under the title is always there, so any project is one click away.
const TEAM = PROJECTS.filter((p) => p.team);
const SOLO = PROJECTS.filter((p) => !p.team);

function Cover({ p, big }) {
  if (!p.thumb) return <div className="pb-cover pb-cover-type" style={{ background: p.cover }}><b>{p.name}</b><span>{p.subtitle}</span></div>;
  return <div className="pb-cover"><img src={p.thumb} alt="" width="560" height="350" loading="lazy" decoding="async" draggable={false} style={big ? undefined : { objectPosition: 'top' }} /></div>;
}

const Card = ({ p, big, onOpen }) => (
  <button type="button" className={`pb-card ${big ? 'is-big' : ''}`} onClick={() => onOpen(p.name)}>
    <Cover p={p} big={big} />
    <div className="pb-card-text">
      <b>{p.name}</b>
      <span>{p.subtitle}</span>
      {big && <small>{p.badge}</small>}
    </div>
  </button>
);

const Group = ({ title, note, list, big, onOpen }) => (
  <section className="pb-group">
    <h2>{title} <span>{note}</span></h2>
    <div className={`pb-grid ${big ? 'is-big' : ''}`}>{list.map((p) => <Card key={p.name} p={p} big={big} onOpen={onOpen} />)}</div>
  </section>
);

function Metrics({ items }) {
  if (!items?.length) return null;
  return <dl className="pb-metrics">{items.map(([v, l]) => <div key={l}><dt>{v}</dt><dd>{l}</dd></div>)}</dl>;
}

// one project, top to bottom in one scroll: video, summary, what I built, how it works, screenshots
function Detail({ p, open, onOpen }) {
  const shots = p.shots || [];
  const clips = p.videos || (p.video ? [p.video] : []);
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  return (
    <article className="pb-detail">
      <header>
        <div>
          <h1>{p.name}</h1>
          <p>{p.subtitle}</p>
          <small>{p.badge} · {p.meta}</small>
        </div>
        <div className="pb-links">
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="is-dark">Live site &#8599;</a>}
          {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">GitHub &#8599;</a>}
        </div>
      </header>

      {clips.length > 0 && (
        <div className={`pb-clips ${clips.length > 1 ? 'is-pair' : ''}`}>
          {clips.map((v) => <div key={v.src}>{v.label && <h3>{v.label}</h3>}<LoopVideo {...v} /></div>)}
        </div>
      )}

      <section className="pb-intro">
        <p className="pb-pitch">{p.pitch}</p>
        {p.achievement && <p><b>{p.achievement}</b></p>}
        <Metrics items={p.metrics} />
        <p className="pb-tech"><b>Built with</b> {p.tech}</p>
      </section>

      {(p.points || p.paras) && (
        <section>
          <h2>What I built</h2>
          {p.role && <p><b>My role:</b> {p.role}</p>}
          {p.paras?.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
          {p.points && <ul>{p.points.map((t) => <li key={t.slice(0, 24)}>{t}</li>)}</ul>}
        </section>
      )}

      {p.diagram && (
        <section>
          <h2>How it works</h2>
          <button type="button" className="pb-pic" onClick={() => open([p.diagram], 0)}><img src={p.diagram.src} alt={p.diagram.caption} width="2000" height="1282" loading="lazy" decoding="async" /></button>
        </section>
      )}

      {shots.length > 0 && (
        <section>
          <h2>Screenshots</h2>
          <div className="pb-shots">
            {shots.map((it, k) => (
              <button key={it.src} type="button" onClick={() => open(shots, k)}><img src={it.src} alt={it.caption} loading="lazy" decoding="async" /><span>{it.caption}</span></button>
            ))}
          </div>
        </section>
      )}
      <button type="button" className="pb-next" onClick={() => onOpen(next.name)}>Next: <b>{next.name}</b> &rarr;</button>
    </article>
  );
}

// `open(list, i)` shows pictures full size (the viewer belongs to the page around this board)
export default function ProjectBoard({ open }) {
  const root = useRef(null);
  const [name, setName] = useState(null);
  const p = PROJECTS.find((x) => x.name === name);
  const first = useRef(true);

  // a new level starts at its top
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    let el = root.current?.parentElement;
    while (el && el !== document.body && !/auto|scroll/.test(getComputedStyle(el).overflowY)) el = el.parentElement;
    if (el && el !== document.body) el.scrollTop = 0;
    else root.current?.scrollIntoView({ block: 'start' });
  }, [name]);

  return (
    <div className="pb" ref={root}>
      {!p && <h1 className="pb-title">Projects</h1>}
      <nav className="pb-names" aria-label="Projects">
        {p && <button type="button" className="pb-all" onClick={() => setName(null)}>&larr; All projects</button>}
        {PROJECTS.map((x) => <button key={x.name} type="button" aria-current={x === p ? 'true' : undefined} onClick={() => setName(x.name)}>{x.name}</button>)}
      </nav>
      {p ? <Detail key={p.name} p={p} open={open} onOpen={setName} /> : (
        <>
          <Group title="Built with a team" note={TEAM.length} list={TEAM} big onOpen={setName} />
          <Group title="Built on my own" note={SOLO.length} list={SOLO} onOpen={setName} />
        </>
      )}
    </div>
  );
}
