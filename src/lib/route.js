import { useSyncExternalStore } from 'react';
import { PROJECTS } from '../data/resume';
import { HOME_TITLE, projectPath, projectTitle, slug } from './links';

// Which project the address bar points at: /projects/courtcall -> "CourtCall", anything else -> null.
const read = () => {
  const m = /^\/projects\/([a-z0-9-]+)\/?$/i.exec(window.location.pathname);
  return (m && PROJECTS.find((p) => slug(p.name) === m[1].toLowerCase())?.name) || null;
};

let current = read();
const listeners = new Set();
const sync = () => {
  current = read();
  const p = PROJECTS.find((x) => x.name === current);
  document.title = p ? projectTitle(p) : HOME_TITLE;
  listeners.forEach((f) => f());
};
window.addEventListener('popstate', sync);
if (current) sync();

const subscribe = (f) => { listeners.add(f); return () => listeners.delete(f); };
export const useProject = () => useSyncExternalStore(subscribe, () => current);

// name = null goes back to the list. `replace` leaves no step for the Back button.
export function goToProject(name, { replace = false } = {}) {
  if (name === current) return;
  window.history[replace ? 'replaceState' : 'pushState'](null, '', name ? projectPath(name) : '/');
  sync();
}

// Someone opened a project's own link, so the page should start there. On a refresh or the Back button the browser
// puts the visitor back where they were, which is better.
const arrival = performance.getEntriesByType?.('navigation')[0]?.type;
export const cameForProject = !!current && (!arrival || arrival === 'navigate');
