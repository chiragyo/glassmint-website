// Checks dist/: links, anchors, images, headings, titles, canonicals, structured data. --release also fails on unfinished settings.
import { readFileSync as read, readdirSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
const cfg = JSON.parse(read('site.config.json', 'utf8')), bad = [], todo = [], files = [];
const walk = d => readdirSync(d, { withFileTypes: true }).forEach(e => e.isDirectory() ? walk(`${d}/${e.name}`) : e.name.endsWith('.html') && files.push(`${d}/${e.name}`));
walk('dist');
const ids = new Map(files.map(f => [f, new Set([...read(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))]));
const titles = new Map(), descs = new Map(), linked = new Set(); let links = 0, images = 0;
const base = new URL(cfg.siteUrl + '/').pathname, map = read('dist/sitemap.xml', 'utf8');
for (const f of files) {
  const h = read(f, 'utf8'), say = m => bad.push(`${f.slice(5)}: ${m}`), noindex = h.includes('content="noindex"');
  const resolve = u => { const [p, a] = u.split('#'); let t = !p ? f : p.startsWith('/') ? path.join('dist', p.replace(base, '/')) : path.join(path.dirname(f), p); if (p && (p.endsWith('/') || p === '.')) t = path.join(t, 'index.html'); return [t.split('?')[0], a]; };
  for (const [, , u] of h.matchAll(/\s(href|src|data-src|data-src2|data-bg)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(u)) continue;
    links++; const [t, a] = resolve(u);
    if (!existsSync(t)) say(`broken ${u}`); else if (a && ids.get(t) && !ids.get(t).has(a)) say(`missing anchor ${u}`);
    if (t !== f) linked.add(t);
  }
  for (const [, v] of h.matchAll(/srcset="([^"]+)"/g)) for (const p of v.split(',')) if (!existsSync(resolve(p.trim().split(' ')[0])[0])) say(`broken srcset ${p}`);
  for (const [, p] of h.matchAll(/url\(([^)]+)\)/g)) if (!existsSync(resolve(p)[0])) say(`broken background ${p}`);
  for (const [t] of h.matchAll(/<img [^>]*>/g)) { images++; if (!/ alt="/.test(t)) say(`no alt: ${t.slice(0, 80)}`); if (!/ width="\d+" height="\d+"/.test(t)) say(`no size: ${t.slice(0, 80)}`); }
  if ((h.match(/<h1[ >]/g) || []).length !== 1) say('needs exactly one h1');
  let last = 1; for (const [, n] of h.replace(/<footer[\s\S]*/, '').matchAll(/<h([1-6])[ >]/g)) { if (+n > last + 1) say(`heading jumps from h${last} to h${n}`); last = +n; }
  const all = [...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]), dup = all.filter((x, i) => all.indexOf(x) !== i); if (dup.length) say(`duplicate id ${dup}`);
  const un = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  const t = un(h.match(/<title>([^<]*)/)[1]), d = un(h.match(/name="description" content="([^"]*)/)[1]);
  if (!noindex) {
    if (t.length > 65) say(`title is ${t.length} characters`); if (d.length < 70 || d.length > 165) say(`description is ${d.length} characters`);
    if (titles.has(t)) say(`same title as ${titles.get(t)}`); if (descs.has(d)) say(`same description as ${descs.get(d)}`); titles.set(t, f); descs.set(d, f);
    const want = cfg.siteUrl + f.slice(4).replace(/index\.html$/, ''); if (!h.includes(`rel="canonical" href="${want}"`)) say('wrong canonical'); if (!map.includes(`<loc>${want}</loc>`)) say('not in sitemap');
    const og = h.match(/og:image" content="([^"]+)/)[1]; if (!existsSync('dist' + og.replace(cfg.siteUrl, ''))) say(`missing share image ${og}`);
  }
  for (const [, j] of h.matchAll(/ld\+json">([\s\S]*?)<\/script>/g)) try { const g = JSON.parse(j)['@graph']; for (const q of g.filter(x => x['@type'] === 'FAQPage').flatMap(x => x.mainEntity)) if (!un(h).includes(q.name.replace(/</g, '&lt;'))) say(`FAQ markup not on the page: ${q.name}`); } catch (e) { say(`structured data: ${e.message}`); }
  if (h.includes('data-todo')) todo.push(`${f.slice(5)}: fill in "legal" in site.config.json (page is noindex until then)`);
  if (/\blucent\b/i.test(h)) say('mentions the old name Lucent');
  if (h.length > 250000) say(`page is ${(h.length / 1024).toFixed(0)} KB`);
}
for (const f of files) if (!linked.has(f) && !f.endsWith('404.html')) bad.push(`${f.slice(5)}: no page links here`);
for (const [, u] of map.matchAll(/<loc>([^<]+)/g)) if (!existsSync('dist' + u.replace(cfg.siteUrl, '') + 'index.html')) bad.push(`sitemap: ${u} does not exist`);
if (!cfg.play.live) todo.push('play.live is false: buttons say "Coming to Google Play"');
console.log(`${files.length} pages, ${links} links, ${images} images checked`);
if (todo.length) console.log('\nStill to do:\n- ' + todo.join('\n- '));
if (bad.length) console.log('\nProblems:\n- ' + bad.join('\n- ')); else console.log('\nNo problems found.');
process.exit(bad.length || (process.argv.includes('--release') && todo.length) ? 1 : 0);
