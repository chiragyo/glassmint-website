// The small part of Markdown the articles use, plus three blocks of their own:
//   [[widgets: id id | caption]]   app renders of those designs
//   [[shot: name | alt | caption]] a real capture from src/assets/img/app
//   [[styles: id id | caption]]    glass styles
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const slugify = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const inline = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => u.startsWith('http') ? `<a href="${u}" rel="noopener">${t}</a>` : `<a href="${u}">${t}</a>`);

export function widgetImg({ byId, size }, id, eager) {
  const l = byId.get(id); if (!l) throw new Error(`Unknown widget ${id}`);
  const f = `/assets/img/w/${id}.webp`, [w, h] = size(f);
  return `<img src="${f}" width="${w}" height="${h}" alt="${esc(`${l.name}, a ${l.size.replace('x', ' by ')} glass widget`)}"${eager ? '' : ' loading="lazy"'} decoding="async" class="w w${l.size}">`;
}
const cap = c => c ? `<figcaption>${inline(c)}</figcaption>` : '';

export function markdown(src, ctx) {
  const toc = [], out = [];
  for (const raw of src.trim().split(/\n{2,}/)) {
    const b = raw.trim(); let m;
    if ((m = b.match(/^\[\[(\w+):\s*([\s\S]*?)\]\]$/))) {
      const [a, ...r] = m[2].split('|').map(s => s.trim());
      if (m[1] === 'widgets') out.push(`<figure class="fig fig-w"><div class="fig-row">${a.split(/\s+/).map(i => widgetImg(ctx, i)).join('')}</div>${cap(r[0])}</figure>`);
      else if (m[1] === 'styles') out.push(`<figure class="fig fig-s"><div class="fig-row">${a.split(/\s+/).map(i => { const f = `/assets/img/styles/${i}.webp`, [w, h] = ctx.size(f), s = ctx.data.styles.find(s => s.id === i); return `<span><img src="${f}" width="${w}" height="${h}" alt="${s.name} glass style on a time and weather widget" loading="lazy" decoding="async"><b>${s.name}</b></span>`; }).join('')}</div>${cap(r[0])}</figure>`);
      else if (m[1] === 'shot') { const f = `/assets/img/app/${a}-s.webp`, [w, h] = ctx.size(f); out.push(`<figure class="fig fig-shot"><img src="${f}" srcset="${f} 400w, /assets/img/app/${a}.webp 720w" sizes="280px" width="${w}" height="${h}" alt="${esc(r[0])}" loading="lazy" decoding="async">${cap(r[1])}</figure>`); }
      else throw new Error(`Unknown block ${m[1]}`);
    } else if ((m = b.match(/^(#{2,3}) (.+)$/))) {
      const id = slugify(m[2]); if (m[1].length === 2) toc.push([id, m[2]]);
      out.push(`<h${m[1].length} id="${id}">${inline(m[2])}</h${m[1].length}>`);
    } else if (/^\|/.test(b)) {
      const rows = b.split('\n').filter(r => !/^\|[\s|:-]+\|$/.test(r)).map(r => r.slice(1, -1).split('|').map(c => inline(c.trim())));
      out.push(`<div class="table" tabindex="0" role="region" aria-label="Table"><table><thead><tr>${rows[0].map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if (/^(-|\d+\.) /.test(b)) {
      const ol = /^\d/.test(b);
      out.push(`<${ol ? 'ol' : 'ul'}>${b.split(/\n(?=(?:-|\d+\.) )/).map(i => `<li>${inline(i.replace(/^(-|\d+\.) /, '').replace(/\n/g, ' '))}</li>`).join('')}</${ol ? 'ol' : 'ul'}>`);
    } else if (b.startsWith('> ')) out.push(`<p class="note">${inline(b.replace(/^> /gm, '').replace(/\n/g, ' '))}</p>`);
    else out.push(`<p>${inline(b.replace(/\n/g, ' '))}</p>`);
  }
  return { html: out, toc };
}
