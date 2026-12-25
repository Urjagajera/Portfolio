import React from 'react';
import './postcard.css';

// The pieces that make the contact form a postcard: stamp, postmark and message starters.

export function Stamp() {
  return (
    <div className="pc-stamp" aria-hidden="true">
      <img src="/assets/thumbs/me-gbm.webp" alt="" loading="lazy" decoding="async" draggable={false} />
      <span>URJA <i>2026</i></span>
    </div>
  );
}

// stamped with today's date
export function Postmark() {
  const d = new Date();
  const day = `${d.getDate()} ${d.toLocaleString('en', { month: 'short' }).toUpperCase()}`;
  return (
    <svg className="pc-mark" viewBox="0 0 250 130" aria-hidden="true">
      <defs><path id="pc-ring" d="M65 65m-43 0a43 43 0 1 1 86 0a43 43 0 1 1 -86 0" /></defs>
      <g fill="none" stroke="currentColor" strokeWidth="2.4">
        <circle cx="65" cy="65" r="58" /><circle cx="65" cy="65" r="34" />
        {[38, 56, 74, 92].map((y) => <path key={y} d={`M126 ${y}q14 -9 28 0t28 0t28 0t28 0`} />)}
      </g>
      <g fill="currentColor" fontWeight="700" textAnchor="middle">
        <text fontSize="13" letterSpacing="1.5" textAnchor="start"><textPath href="#pc-ring" textLength="262">OPEN TO INTERNSHIPS · CHARUSAT ·</textPath></text>
        <text x="65" y="63" fontSize="16">{day}</text><text x="65" y="80" fontSize="14">{d.getFullYear()}</text>
      </g>
    </svg>
  );
}

export const STARTERS = [
  ['An internship', 'Hi Urja, we have an internship opening and I would like to talk to you about it.'],
  ['A project', 'Hi Urja, I have a project in mind and would like to work on it with you.'],
  ['Just hello', 'Hi Urja, I saw your portfolio and wanted to say hello.'],
];

// one click writes the first line, so nobody faces an empty box
export function Starters({ value, onPick }) {
  return (
    <div className="pc-start" role="group" aria-label="Start the message for me">
      <span>It is about</span>
      {STARTERS.map(([label, text]) => <button key={label} type="button" aria-pressed={value.startsWith(text)} onClick={() => onPick(text)}>{label}</button>)}
    </div>
  );
}
