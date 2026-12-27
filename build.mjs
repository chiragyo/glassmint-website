// Builds src/ into dist/. No dependencies: node build.mjs
import { readFileSync as read, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, existsSync, statSync, openSync, readSync, closeSync } from 'node:fs';
import path from 'node:path';
import { layout, home, widgetsPage, blogIndex, topicPage, articlePage, downloadPage, privacyPage, termsPage, notFound } from './src/templates.mjs';
import { markdown } from './src/markdown.mjs';

const cfg = JSON.parse(read('site.config.json', 'utf8'));
cfg.siteUrl = (process.env.SITE_URL || cfg.siteUrl).replace(/\/$/, '');
const dist = 'dist';
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
cpSync('src/assets', `${dist}/assets`, { recursive: true });
for (const f of readdirSync('src/root')) cpSync(`src/root/${f}`, `${dist}/${f}`);

/** Width and height of a WebP or JPEG/PNG written by our own tools, so every image reserves its space. */
const sizes = new Map();
function size(file) {
  if (sizes.has(file)) return sizes.get(file);
  const b = Buffer.alloc(40), fd = openSync(`src${file}`, 'r'); readSync(fd, b, 0, 40, 0); closeSync(fd);
  const k = b.toString('latin1', 12, 16);
  const s = k === 'VP8X' ? [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]
    : k === 'VP8L' ? [(b.readUInt16LE(21) & 0x3fff) + 1, ((b.readUInt32LE(21) >> 14) & 0x3fff) + 1]
    : [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  sizes.set(file, s); return s;
}

const looks = JSON.parse(read('src/data/looks.json', 'utf8'));
const data = JSON.parse(read('src/data/site.json', 'utf8'));
const byId = new Map(looks.map(l => [l.id, l]));
const ctx = { cfg, data, looks, byId, size };

// Articles: front matter as JSON between --- lines, then markdown.
const posts = readdirSync('src/posts').filter(f => f.endsWith('.md')).map(f => {
  const [, head, body] = read(`src/posts/${f}`, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const p = { slug: f.slice(0, -3), ...JSON.parse(head) };
  p.words = (body + p.answer + p.faq.flat().join(' ')).replace(/\[\[.*?\]\]/g, '').split(/\s+/).length;
  p.minutes = Math.max(2, Math.round(p.words / 220));
  return Object.assign(p, markdown(body, ctx));
}).sort((a, b) => a.order - b.order);
ctx.posts = posts;

const pages = [];
/** Root-relative addresses in templates become relative ones, so the site works in a subfolder. */
function emit(url, page) {
  const depth = url.split('/').length - 2;
  const base = page.absolute ? new URL(cfg.siteUrl + '/').pathname : (depth ? '../'.repeat(depth) : './');
  const html = layout(ctx, url, page)
    .replace(/(\s(?:href|src|data-src|data-src2|data-bg|content)=")\/(?!\/)/g, `$1${base}`)
    .replace(/(srcset=")([^"]+)"/g, (_, a, v) => a + v.replace(/(^|,\s*)\//g, `$1${base}`) + '"');
  const file = url.endsWith('/') ? `${dist}${url}index.html` : `${dist}${url}`;
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, html);
  if (!page.noindex) pages.push({ url, lastmod: page.updated || data.updated });
}

emit('/', home(ctx));
emit('/widgets/', widgetsPage(ctx));
emit('/download/', downloadPage(ctx));
emit('/privacy/', privacyPage(ctx));
emit('/terms/', termsPage(ctx));
emit('/blog/', blogIndex(ctx));
for (const c of data.clusters) emit(`/blog/topic/${c.id}/`, topicPage(ctx, c));
for (const p of posts) emit(`/blog/${p.slug}/`, articlePage(ctx, p));
emit('/404.html', notFound(ctx));

const x = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
writeFileSync(`${dist}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `<url><loc>${cfg.siteUrl}${p.url}</loc><lastmod>${p.lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(`${dist}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${cfg.siteUrl}/sitemap.xml\n`);
writeFileSync(`${dist}/blog/feed.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Glassmint guides</title><link>${cfg.siteUrl}/blog/</link><description>${x(data.blogDescription)}</description><language>en</language><atom:link href="${cfg.siteUrl}/blog/feed.xml" rel="self" type="application/rss+xml"/>\n${posts.map(p => `<item><title>${x(p.title)}</title><link>${cfg.siteUrl}/blog/${p.slug}/</link><guid>${cfg.siteUrl}/blog/${p.slug}/</guid><pubDate>${new Date(p.date + 'T06:00:00Z').toUTCString()}</pubDate><description>${x(p.description)}</description></item>`).join('\n')}\n</channel></rss>\n`);
writeFileSync(`${dist}/llms.txt`, `# Glassmint\n\n> ${data.entity}\n\n${data.facts.map(f => `- ${f}`).join('\n')}\n\n## Pages\n\n- [Home](${cfg.siteUrl}/)\n- [All 150 widgets](${cfg.siteUrl}/widgets/)\n- [Privacy](${cfg.siteUrl}/privacy/)\n- [Terms of use](${cfg.siteUrl}/terms/)\n\n${data.clusters.map(c => `## ${c.name}\n\n${posts.filter(p => p.cluster === c.id).map(p => `- [${p.title}](${cfg.siteUrl}/blog/${p.slug}/): ${p.description}`).join('\n')}`).join('\n\n')}\n`);
const bytes = d => readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? bytes(`${d}/${e.name}`) : statSync(`${d}/${e.name}`).size), 0);
console.log(`Built ${pages.length} pages, ${posts.length} articles, ${(bytes(dist) / 1048576).toFixed(1)} MB in ${dist}/`);
