import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import * as R from './src/data/resume.js'
import { HOME_TITLE, SITE, projectPath, projectTitle, slug } from './src/lib/links.js'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const jsonLd = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`

const ME = {
  '@type': 'Person', '@id': `${SITE}/#me`, name: 'Urja Gajera', url: `${SITE}/`, image: `${SITE}/assets/thumbs/me-gbm.webp`,
  jobTitle: 'Full-stack and AI developer, B.Tech CSE student',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Charotar University of Science and Technology (CHARUSAT)' },
  knowsAbout: ['Full-stack web development', 'React', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Generative AI'],
  sameAs: [R.LINKS.linkedin, R.LINKS.github, R.LINKS.codechef, R.LINKS.codolio],
}

// what a search engine or link preview sees on each address, on top of the site itself
const home = {
  ld: { '@context': 'https://schema.org', '@graph': [ME, { '@type': 'WebSite', name: 'Urja Gajera', url: `${SITE}/`, author: { '@id': ME['@id'] } }] },
  text: `<h1>Urja Gajera</h1><p>${esc(R.HEADLINE)}</p><p>${esc(R.SUMMARY)}</p><h2>Projects</h2><ul>${R.PROJECTS.map((p) => `<li><a href="${projectPath(p.name)}">${esc(p.name)}</a>: ${esc(p.subtitle)}</li>`).join('')}</ul>`,
}
const project = (p) => ({
  title: projectTitle(p), about: p.pitch, url: SITE + projectPath(p.name), image: `${SITE}/og/${slug(p.name)}.jpg`, alt: `${p.name}: ${p.subtitle}`,
  ld: {
    '@context': 'https://schema.org', '@graph': [ME, {
      '@type': p.repo ? 'SoftwareSourceCode' : 'CreativeWork', name: p.name, headline: p.subtitle, description: p.pitch, url: SITE + projectPath(p.name),
      image: `${SITE}/og/${slug(p.name)}.jpg`, keywords: p.tech, [p.team ? 'contributor' : 'author']: { '@id': ME['@id'] },
      ...(p.repo && { codeRepository: p.repo }), ...(p.live && { sameAs: p.live }),
    }],
  },
  text: `<h1>${esc(p.name)}</h1><p>${esc(p.subtitle)}</p><p>${esc(p.pitch)}</p>${p.points ? `<ul>${p.points.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}<p>Built with ${esc(p.tech)}</p><p><a href="/">More projects by Urja Gajera</a></p>`,
})

const addTo = (html, d) => html.replace('</head>', () => `  ${jsonLd(d.ld)}\n</head>`).replace('<div id="root"></div>', () => `<div id="root"></div>\n  <noscript>${d.text}</noscript>`)

// Writes one real HTML page per project (/projects/courtcall, ...) with its own title, description and preview picture,
// plus sitemap.xml. The pages load the same site, which opens that project by itself.
function pages() {
  return {
    name: 'project-pages', apply: 'build',
    writeBundle({ dir }) {
      const base = readFileSync(path.join(dir, 'index.html'), 'utf8')
      const put = (html, find, to) => {
        if (!find.test(html)) throw new Error(`index.html no longer has ${find}`)
        return html.replace(find, (_, a, b) => a + esc(to) + b)
      }
      const meta = (k) => new RegExp(`(<meta (?:name|property)="${k}" content=")[^"]*(")`)
      if (!base.includes(`<title>${HOME_TITLE}</title>`)) throw new Error('HOME_TITLE and the title in index.html differ')
      for (const p of R.PROJECTS) {
        const d = project(p)
        let html = put(base, /(<title>)[^<]*(<\/title>)/, d.title)
        html = put(html, /(<link rel="canonical" href=")[^"]*(")/, d.url)
        for (const [k, v] of [['description', d.about], ['og:title', d.title], ['og:description', d.about], ['og:url', d.url], ['og:image', d.image], ['og:image:alt', d.alt],
          ['twitter:title', d.title], ['twitter:description', d.about], ['twitter:image', d.image]]) html = put(html, meta(k), v)
        const to = path.join(dir, projectPath(p.name))
        mkdirSync(to, { recursive: true })
        writeFileSync(path.join(to, 'index.html'), addTo(html, d))
      }
      writeFileSync(path.join(dir, 'index.html'), addTo(base, home))
      const urls = [`${SITE}/`, ...R.PROJECTS.map((p) => SITE + projectPath(p.name))]
      writeFileSync(path.join(dir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), pages()],
  server: {
    port: 5173,
    host: true,
    watch: { ignored: ['**/.video-work/**'] },
  }
})
