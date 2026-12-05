// Writes dist/sitemap.xml and adds it to dist/robots.txt when SITE_URL is set
// (e.g. SITE_URL=https://www.example.com). Skipped otherwise.
import { readFileSync, writeFileSync } from 'node:fs'

const site = (process.env.SITE_URL || '').replace(/\/+$/, '')
if (!site) {
  console.log('[seo] SITE_URL not set: sitemap skipped')
  process.exit(0)
}
const services = [...readFileSync('src/data/services.ts', 'utf8').matchAll(/slug: '([a-z-]+)'/g)].map((m) => m[1])
const paths = ['/', '/about', '/services', ...services.map((s) => `/services/${s}`), '/calculators/sip', '/calculators/lumpsum', '/calculators/goal', '/calculators/emi', '/calculators/fd', '/contact', '/disclaimer', '/privacy']
const today = new Date().toISOString().slice(0, 10)
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
  .map((p) => `  <url><loc>${site}${p}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}\n</urlset>\n`
writeFileSync('dist/sitemap.xml', xml)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`)
console.log(`[seo] sitemap.xml written with ${paths.length} URLs for ${site}`)
