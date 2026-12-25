// Addresses of the pages. Shared by the site and by the build (vite.config.js), so nothing here may touch the browser.
export const SITE = 'https://urjagajera.vercel.app'; // if the site moves, change this and the addresses in index.html and public/robots.txt
export const HOME_TITLE = 'Urja Gajera · Full-stack & AI Developer';

export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const projectPath = (name) => `/projects/${slug(name)}`;
export const projectTitle = (p) => `${p.name}: ${p.subtitle} · Urja Gajera`;
