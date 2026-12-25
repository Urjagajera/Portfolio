import React from 'react';
import { THREE_WORDS, WORDS_TITLE } from '../data/personality';
import './threewords.css';

// Adaptable, curious, creative: a small 3D object, the word, and the reason I chose it.
export default function ThreeWords() {
  return (
    <section className="tw" aria-labelledby="tw-title">
      <h2 id="tw-title">{WORDS_TITLE}</h2>
      <div className="tw-row">
        {THREE_WORDS.map(({ word, obj, why, more }) => (
          <article key={word}>
            <div className="tw-obj"><img src={`/assets/obj/${obj}.webp`} alt="" loading="lazy" decoding="async" draggable={false} /></div>
            <h3>{word}</h3>
            <p>{why}</p>
            <p>{more}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
