import React, { Suspense, useEffect, useState } from 'react';
import { lazyPart, preloadWhenIdle } from '../lib/lazy';

const Terminal = lazyPart(() => import('./Terminal'));

// Listens for the ` key and the terminal buttons; the terminal's own code is fetched the first time it is opened
// (or earlier, while the browser is idle). After that the terminal listens for itself.
export default function TerminalLoader() {
  const [on, setOn] = useState(false);
  useEffect(() => preloadWhenIdle([Terminal], 6000), []);
  useEffect(() => {
    if (on) return undefined;
    const open = () => setOn(true);
    const key = (e) => {
      const typing = e.target?.closest?.('input, textarea, [contenteditable="true"]');
      if (e.key === '`' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); open(); }
    };
    window.addEventListener('keydown', key);
    window.addEventListener('open-terminal', open);
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('open-terminal', open); };
  }, [on]);
  return on ? <Suspense fallback={null}><Terminal startOpen /></Suspense> : null;
}
