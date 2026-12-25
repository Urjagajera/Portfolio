// Private visitor stats (Vercel Web Analytics): no cookies, and the numbers are only in the owner's Vercel dashboard.
// Page views are counted by Vercel's own script, including each project's address. Two extra "pages" are reported so
// PDF downloads show up in the same list: /downloaded/resume and /downloaded/cv.
//
// Opening the site once with ?me at the end stops counting that browser (?me=0 counts it again).
const MINE = 'stats:not-me';
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$|\.local$|^192\.168\./.test(window.location.hostname);

const me = new URLSearchParams(window.location.search).get('me');
try {
  if (me === '0') localStorage.removeItem(MINE);
  else if (me !== null) localStorage.setItem(MINE, '1');
} catch { /* private mode: fine */ }
const mine = () => { try { return localStorage.getItem(MINE) === '1'; } catch { return false; } };

export function startStats() {
  if (LOCAL || mine()) return;
  let extra = null;
  window.va = window.va || function va(...a) { (window.vaq = window.vaq || []).push(a); };
  window.va('beforeSend', (e) => (extra ? { ...e, url: window.location.origin + extra } : e));
  const s = document.createElement('script');
  s.src = '/_vercel/insights/script.js';
  s.defer = true;
  document.head.appendChild(s);

  document.addEventListener('click', (e) => {
    const file = e.target.closest?.('a[href*=".pdf"]')?.getAttribute('href') || '';
    const what = /_CV\.pdf/.test(file) ? 'cv' : /_Resume\.pdf/.test(file) ? 'resume' : null;
    if (!what || !window.vai) return; // vai: Vercel's script is running
    extra = `/downloaded/${what}`;
    window.va('pageview', {});
    extra = null;
  }, true);
}
