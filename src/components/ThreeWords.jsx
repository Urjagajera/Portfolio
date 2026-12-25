import React from 'react';
import { THREE_WORDS, WORDS_TITLE } from '../data/personality';
import './threewords.css';

// Adaptable, curious, creative: each word sits on a card with an object that shows it and the reason I chose it.
export default function ThreeWords() {
  return (
    <section className="tw" aria-labelledby="tw-title">
      <h2 id="tw-title">{WORDS_TITLE}</h2>
      <div className="tw-row">
        {THREE_WORDS.map((t) => (
          <article key={t.word} style={{ background: t.bg }}>
            <div className="tw-obj"><img className="obj" src={`/assets/obj/${t.obj}.webp`} alt="" loading="lazy" decoding="async" draggable={false} style={{ width: t.w }} /></div>
            <h3>{t.word}</h3>
            <p>{t.why}</p>
            <p>{t.more}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
