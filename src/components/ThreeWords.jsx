import React from 'react';
import { GitBranch, PenTool, Search } from 'lucide-react';
import { THREE_WORDS, WORDS_TITLE } from '../data/personality';
import './threewords.css';

const ICONS = { Adaptable: GitBranch, Curious: Search, Creative: PenTool };

// Adaptable, curious, creative: each word with the reason I chose it.
export default function ThreeWords() {
  return (
    <section className="tw" aria-labelledby="tw-title">
      <h2 id="tw-title">{WORDS_TITLE}</h2>
      <div className="tw-row">
        {THREE_WORDS.map(({ word, why, more }) => {
          const Icon = ICONS[word];
          return (
            <article key={word}>
              <h3><Icon aria-hidden="true" strokeWidth={1.75} />{word}</h3>
              <p>{why}</p>
              <p>{more}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
