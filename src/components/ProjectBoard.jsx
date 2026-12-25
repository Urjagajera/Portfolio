import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/resume';
import { projectPath } from '../lib/links';
import { goToProject, useProject } from '../lib/route';
import LoopVideo from './LoopVideo';
import './projectboard.css';

// Projects, in two levels: a list of every project beside one picture, and one page per project.
const Cover = ({ p }) => (p.thumb
  ? <img src={p.thumb} alt="" width="560" height="350" loading="lazy" decoding="async" draggable={false} />
  : <div className="pb-type" style={{ background: p.cover }}>{p.name}</div>);

// A real link (it can be copied or opened in a new tab) that switches the page without reloading it.
// `to` is a project's name, or null for the list.
function Go({ to, children, ...rest }) {
  const click = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    goToProject(to);
  };
  return <a href={to ? projectPath(to) : '/'} onClick={click} {...rest}>{children}</a>;
}

// Pointing at a name (or tabbing to it) shows that project on the right; a click opens it. Phones have no pointer, so
// there each row carries its own small picture instead.
function Overview() {
  const [at, setAt] = useState(PROJECTS[0]);
  return (
    <>
      <h1 className="pb-title">Projects</h1>
      <div className="pb-over">
        <ul className="pb-list">
          {PROJECTS.map((p) => (
            <li key={p.name}>
              <Go to={p.name} className={p === at ? 'is-on' : ''} onMouseEnter={() => setAt(p)} onFocus={() => setAt(p)}>
                <span className="pb-mini" aria-hidden="true"><Cover p={p} /></span>
                <span className="pb-row"><b>{p.name}</b><small>{p.subtitle}</small></span>
                <i aria-hidden="true">&rarr;</i>
              </Go>
            </li>
          ))}
        </ul>
        <div className="pb-stage" onClick={() => goToProject(at.name)} aria-hidden="true">
          <div className="pb-frame">{PROJECTS.map((p) => <div key={p.name} className={p === at ? 'is-on' : ''}><Cover p={p} /></div>)}</div>
          <p className="pb-about">{at.pitch}</p>
          <p className="pb-tag">{at.team ? `${at.badge} · Team project` : 'Built on my own'}</p>
        </div>
      </div>
    </>
  );
}

function Metrics({ items }) {
  if (!items?.length) return null;
  return <dl className="pb-metrics">{items.map(([v, l]) => <div key={l}><dt>{v}</dt><dd>{l}</dd></div>)}</dl>;
}

// one project, top to bottom in one scroll: video, summary, what I built, how it works, screenshots
function Detail({ p, open }) {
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
      <Go to={next.name} className="pb-next">Next: <b>{next.name}</b> &rarr;</Go>
    </article>
  );
}

// `open(list, i)` shows pictures full size (the viewer belongs to the page around this board)
export default function ProjectBoard({ open }) {
  const root = useRef(null);
  const name = useProject(); // the address bar decides, so every project has its own link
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
      {p ? (
        <>
          <nav className="pb-names" aria-label="Projects">
            <Go to={null} className="pb-all">&larr; All projects</Go>
            {PROJECTS.map((x) => <Go key={x.name} to={x.name} aria-current={x === p ? 'true' : undefined}>{x.name}</Go>)}
          </nav>
          <Detail key={p.name} p={p} open={open} />
        </>
      ) : <Overview />}
    </div>
  );
}
