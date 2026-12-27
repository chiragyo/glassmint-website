// Everything here is an extra: the pages read and work without it.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

const menu = $('.menu'), mnav = $('#mnav');
menu?.addEventListener('click', () => { const open = mnav.hidden; mnav.hidden = !open; menu.setAttribute('aria-expanded', open); });
mnav?.addEventListener('click', () => { mnav.hidden = true; menu.setAttribute('aria-expanded', false); });

// Hero: the chosen Set brings its wallpaper and accent colour, as it does in the app.
const hero = $('[data-hero]');
if (hero) {
  const show = async i => {
    const d = i.dataset, phone = $('[data-phone] img', hero), bg = $('[data-bgimg]', hero), next = new Image();
    next.src = d.src; await next.decode().catch(() => {});
    if (!i.checked) return;
    phone.srcset = `${d.src} 400w, ${d.src2} 720w`; phone.src = d.src; phone.alt = d.alt; bg.src = d.bg;
    hero.style.setProperty('--accent', d.accent); hero.style.setProperty('--deep', d.deep);
  };
  $$('input[name=set]', hero).forEach(i => { i.addEventListener('change', () => show(i)); if (i.checked && !i.defaultChecked) show(i); });
}
$$('input[name=style]').forEach(i => i.addEventListener('change', () => { const m = $('[data-style] img'); m.src = i.dataset.src; m.alt = i.dataset.alt; }));

const words = q => q.toLowerCase().split(/\s+/).filter(Boolean);
const said = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const wf = $('[data-filter]');
if (wf) {
  const run = () => {
    const w = words($('[data-q]', wf).value), size = $('[data-size]', wf).value, free = $('[data-free]', wf).checked; let n = 0;
    $$('[data-shelf]').forEach(s => { let k = 0; $$('li[data-s]', s).forEach(li => { const on = w.every(x => li.dataset.s.includes(x)) && (!size || li.dataset.size === size) && (!free || li.dataset.pro === '0'); li.hidden = !on; k += on; }); s.hidden = !k; n += k; });
    $('[data-count]', wf).textContent = said(n, 'widget', 'widgets'); $('[data-empty]').hidden = n > 0;
  };
  wf.addEventListener('input', run); wf.addEventListener('submit', e => e.preventDefault());
}

const bf = $('[data-blog]');
if (bf) {
  const q = $('[data-q]', bf); let topic = '';
  const run = () => {
    const w = words(q.value); let n = 0;
    $$('[data-posts] .post').forEach(p => { const on = w.every(x => p.dataset.s.includes(x)) && (!topic || p.dataset.c === topic); p.hidden = !on; n += on; });
    $('[data-count]', bf).textContent = said(n, 'guide', 'guides'); $('[data-empty]').hidden = n > 0;
  };
  bf.addEventListener('input', run); bf.addEventListener('submit', e => e.preventDefault());
  $$('button[data-c]', bf).forEach(b => b.addEventListener('click', () => { topic = b.dataset.c; $$('button[data-c]', bf).forEach(o => o.setAttribute('aria-pressed', o === b)); run(); }));
}
