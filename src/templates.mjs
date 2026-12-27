import { esc, inline, widgetImg } from './markdown.mjs';

const icon = '<img src="/favicon.svg" width="32" height="32" alt="">';
const img = (ctx, src, alt, o = {}) => { const [w, h] = ctx.size(src); return `<img src="${src}"${o.set ? ` srcset="${o.set}" sizes="${o.sizes}"` : ''} width="${w}" height="${h}" alt="${esc(alt)}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${o.cls ? ` class="${o.cls}"` : ''}${o.attr || ''}>`; };
const both = (dir, n) => `/assets/img/${dir}/${n}-s.webp 400w, /assets/img/${dir}/${n}.webp 720w`;
const setImg = (ctx, s, o = {}) => img(ctx, `/assets/img/sets/${s.id}-s.webp`, `${s.name} Set: ${s.n} glass widgets in the ${s.style} style on one phone screen`, { set: both('sets', s.id), sizes: '(max-width:700px) 60vw, 300px', ...o });
const shot = (ctx, n, alt, o = {}) => img(ctx, `/assets/img/app/${n}-s.webp`, alt, { set: both('app', n), sizes: '(max-width:700px) 70vw, 300px', ...o });

/** The one download button. One setting in site.config.json turns every one into a Play Store link. */
export function cta({ cfg }, from, cls = '') {
  const [href, big, small] = cfg.play.live
    ? [`${cfg.play.url}&referrer=${encodeURIComponent(`utm_source=website&utm_medium=cta&utm_campaign=${from}`)}`, 'Get it on Google Play', 'Free, with Pro inside']
    : ['/download/', 'Coming to Google Play', 'See what you need'];
  return `<a class="btn ${cls}" href="${esc(href)}"${cfg.play.live ? ' rel="noopener"' : ''}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M5 3.3v17.4c0 .7.8 1.1 1.4.7l14-8.7a.8.8 0 0 0 0-1.4l-14-8.7c-.6-.4-1.4 0-1.4.7Z"/></svg><span><b>${big}</b><small>${small}</small></span></a>`;
}
const crumbs = (list) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${list.map(([n, u], i) => `<li>${i < list.length - 1 ? `<a href="${u}">${esc(n)}</a>` : `<span aria-current="page">${esc(n)}</span>`}</li>`).join('')}</ol></nav>`;
const crumbLd = ({ cfg }, list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: cfg.siteUrl + u })) });
const faqLd = faq => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '') } })) });
const faqHtml = faq => `<div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${inline(a)}</p></details>`).join('')}</div>`;
const org = ({ cfg }) => ({ '@type': 'Organization', '@id': `${cfg.siteUrl}/#org`, name: 'Glassmint', url: `${cfg.siteUrl}/`, logo: `${cfg.siteUrl}/assets/icon-512.png` });

export function layout(ctx, url, p) {
  const { cfg, data } = ctx, canon = cfg.siteUrl + url, og = `${cfg.siteUrl}/assets/og/${p.og || 'home'}.jpg`;
  const nav = [['/widgets/', 'Widgets'], ['/#sets', 'Sets'], ['/#pro', 'Free and Pro'], ['/blog/', 'Guides']];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canon}">
<meta name="robots" content="max-image-preview:large">
<meta property="og:type" content="${p.type || 'website'}">
<meta property="og:site_name" content="Glassmint">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.h1 || p.title)}">
<meta name="twitter:card" content="summary_large_image">${p.type === 'article' ? `\n<meta property="article:published_time" content="${p.date}">\n<meta property="article:modified_time" content="${p.updated}">` : ''}`}
<meta name="theme-color" content="#0b0c11">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/icon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/assets/icon-180.png">
<link rel="alternate" type="application/rss+xml" title="Glassmint guides" href="/blog/feed.xml">
<link rel="preload" href="/assets/fonts/outfit_semibold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter_regular.woff2" as="font" type="font/woff2" crossorigin>
${p.preload || ''}<link rel="stylesheet" href="/assets/site.css">
${p.ld ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': p.ld }).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body class="${p.body || ''}">
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="brand" href="/">${icon}<span>Glassmint</span></a>
<nav aria-label="Main" class="nav">${nav.map(([u, n]) => `<a href="${u}"${url.startsWith(u) ? ' aria-current="true"' : ''}>${n}</a>`).join('')}</nav>
<a class="btn btn-s" href="${cfg.play.live ? esc(cfg.play.url) : '/download/'}">${cfg.play.live ? 'Get the app' : 'Coming soon'}</a>
<button class="menu" aria-expanded="false" aria-controls="mnav">Menu</button>
</div><nav id="mnav" class="mnav" aria-label="Menu" hidden>${nav.map(([u, n]) => `<a href="${u}">${n}</a>`).join('')}</nav></header>
<main id="main">
${p.main}
</main>
<footer class="foot"><div class="wrap">
<div class="foot-a"><a class="brand" href="/">${icon}<span>Glassmint</span></a><p>Liquid glass widgets for Android ${cfg.app.minAndroid} and later.</p></div>
<nav aria-label="Footer"><div><h2>App</h2><a href="/widgets/">All widgets</a><a href="/#styles">Glass styles</a><a href="/#pro">Free and Pro</a><a href="/download/">Download</a><a href="/privacy/">Privacy</a></div>
<div><h2>Guides</h2>${data.clusters.map(c => `<a href="/blog/topic/${c.id}/">${c.name}</a>`).join('')}</div></nav>
<p class="legal">Glassmint is an independent app and is not affiliated with Apple or Google. “Liquid glass” describes the look of its widgets. Google Play and Android are trademarks of Google LLC.</p>
</div></footer>
<script src="/assets/site.js" defer></script>
</body>
</html>`;
}

const card = (ctx, p) => `<a class="post" href="/blog/${p.slug}/" data-c="${p.cluster}" data-s="${esc((p.title + ' ' + p.description + ' ' + p.keyword + ' ' + (p.tags || '')).toLowerCase())}"><span class="post-pic" style="background-image:url(/assets/img/walls/${p.wall}.webp)" data-wall="${p.wall}">${widgetImg(ctx, p.pic)}</span><span class="post-t"><small>${ctx.data.clusters.find(c => c.id === p.cluster).name} · ${p.minutes} min</small><b>${esc(p.title)}</b><span>${esc(p.description)}</span></span></a>`;
const fixBg = (h, up) => h.replace(/url\(\/assets/g, `url(${up}assets`);

export function home(ctx) {
  const { cfg, data, looks } = ctx, free = data.sets.filter(s => !s.pro), f = free[0];
  const pick = { clocks: 'clock_flip', analog: 'analog_orbit', weather: 'wx_week', calendar: 'cal_datemonth', controls: 'ctl_centre', phone: 'bat_tank', planner: 'plan_checklist', health: 'health_water', media: 'media_nowplaying', dashboard: 'dash_trio', shortcuts: 'phone_search', money: 'money_rates' };
  const uses = [
    ['Before you leave', 'The next few hours, the chance of rain this week and when the alarm goes off.', ['wx_hourly', 'wx_rain', 'phone_alarm']],
    ['At your desk', 'A 25 minute timer, the three things that matter and the next meeting.', ['plan_focus', 'plan_three', 'cal_nextup']],
    ['Keeping a habit', 'Log a glass of water or tick a day without opening an app.', ['health_water', 'health_habitweek', 'health_streak']],
    ['Phone at a glance', 'Charge, storage and the switches you reach for most.', ['phone_batring', 'ctl_connect', 'phone_status']]
  ];
  const main = `
<section class="hero" data-hero style="--accent:${f.accent};--deep:${f.deep}">
<div class="hero-bg" aria-hidden="true">${img(ctx, `/assets/img/walls/${f.wall}-bg.webp`, '', { eager: true, attr: ' data-bgimg' })}</div>
<div class="wrap hero-in">
<div class="hero-t">
<h1>Liquid glass widgets that let your wallpaper through</h1>
<p class="lead">150 ready-made clocks, forecasts, calendars and controls for Android. Each one bends and blurs the picture behind it, like a pane of real glass.</p>
<div class="acts">${cta(ctx, 'hero')}<a class="btn btn-g" href="/widgets/"><b>See all 150 widgets</b></a></div>
<p class="fine">Android ${cfg.app.minAndroid} and later. The free version has 96 widgets. No account.</p>
</div>
<div class="hero-p">
<div class="phone" data-phone>${setImg(ctx, f, { eager: true, sizes: '(max-width:700px) 250px, 320px' })}</div>
<fieldset class="swap"><legend>Pick a Set</legend>${free.map((s, i) => `<label><input type="radio" name="set" value="${s.id}"${i ? '' : ' checked'} data-src="/assets/img/sets/${s.id}-s.webp" data-src2="/assets/img/sets/${s.id}.webp" data-bg="/assets/img/walls/${s.wall}-bg.webp" data-accent="${s.accent}" data-deep="${s.deep}" data-alt="${s.name} Set: ${s.n} glass widgets in the ${s.style} style on one phone screen"><span>${img(ctx, `/assets/img/walls/${s.wall}.webp`, '')}<b>${s.name}</b></span></label>`).join('')}</fieldset>
</div></div></section>

<section class="wrap sec real">
<div class="sec-h"><h2>Straight from a home screen</h2><p>These are captures of Glassmint running on Android 16 with the standard Pixel launcher. The widgets are live; only the status bar is tidied for the picture. Look at the edges, where each pane bends the hills and the silk behind it.</p></div>
<div class="shots">
<figure>${shot(ctx, 'home-moss', 'Android home screen with Glassmint battery, analog clock, date, quick controls, charge and time widgets in frosted glass over green hills')}<figcaption>Frosted glass over Green valley</figcaption></figure>
<figure>${shot(ctx, 'home-iris', 'Android home screen with Glassmint battery, date and quick control widgets in liquid glass over a violet silk wallpaper')}<figcaption>Liquid glass over Iris silk</figcaption></figure>
<figure>${shot(ctx, 'home-calendar', 'Android home screen with a Glassmint month calendar and an air quality widget in frosted glass')}<figcaption>Month calendar and air quality</figcaption></figure>
</div></section>

<section class="sec pale" id="how"><div class="wrap">
<div class="sec-h"><h2>How the glass works</h2><p>Android never lets a widget see what is behind it. Most “glass” widgets are a see-through white box for that reason. Glassmint takes another route.</p></div>
<ol class="steps">
<li><h3>Set a wallpaper in Glassmint</h3><p>Use one of its 18 or your own photo. Glassmint keeps a softly blurred copy on your phone.</p></li>
<li><h3>Add a widget</h3><p>Tap a design, tap Add to home screen, and confirm when your launcher asks.</p></li>
<li><h3>Tap it once</h3><p>The tap tells Glassmint where the widget sits, and the glass lines up with the picture. Move it, tap it again.</p></li>
</ol>
<p class="note">Prefer another wallpaper? The widgets still work on it. They stay see-through, without the blur. <a href="/blog/liquid-glass-widgets-android/">Read the full explanation</a>.</p>
</div></section>

<section class="wrap sec" id="widgets">
<div class="sec-h"><h2>One pane for each part of your day</h2><p>Every design arrives finished. There is no editor to learn and nothing to assemble.</p></div>
<div class="bento">${data.shelves.map(s => `<a class="cell c-${s.id}" href="/widgets/#${s.id}"><span class="cell-w">${widgetImg(ctx, pick[s.id])}</span><span class="cell-t"><b>${s.name} <i>${looks.filter(l => l.shelf === s.id).length}</i></b><span>${s.text}</span></span></a>`).join('')}</div>
<p class="more"><a class="btn btn-g" href="/widgets/"><b>Browse all 150</b></a></p>
</section>

<section class="sec styles" id="styles"><div class="wrap styles-in">
<div><h2>Change every widget at once</h2><p>Glass is a setting, not a widget. Pick a style in Studio and your whole home screen follows, so nothing looks out of place.</p>
<div class="pick" role="radiogroup" aria-label="Glass style">${data.styles.map((s, i) => `<label><input type="radio" name="style" value="${s.id}"${i ? '' : ' checked'} data-src="/assets/img/styles/${s.id}.webp" data-alt="${s.name} glass style on a time and weather widget"><span><b>${s.name}</b>${s.text}${s.pro ? '<em>Pro</em>' : ''}</span></label>`).join('')}</div></div>
<figure data-style>${img(ctx, '/assets/img/styles/liquid.webp', 'Liquid glass style on a time and weather widget')}<figcaption>Drawn by the app's own renderer on the Violet sheets wallpaper.</figcaption></figure>
</div></section>

<section class="sec sets" id="sets"><div class="wrap"><div class="sec-h"><h2>Sets: a whole home screen that belongs together</h2><p>A Set brings a wallpaper, a glass style and four to six widgets that match. Glassmint places them one after another and you confirm each one.</p></div></div>
<div class="rail" tabindex="0" role="region" aria-label="The eight Sets">${data.sets.map(s => `<figure>${setImg(ctx, s)}<figcaption><b>${s.name}</b>${s.pro ? '<em>Pro</em>' : '<em class="free">Free</em>'}<span>${s.text}</span></figcaption></figure>`).join('')}</div>
</section>

<section class="wrap sec"><div class="sec-h"><h2>Useful first, pretty second</h2></div>
<div class="uses">${uses.map(([h, t, w]) => `<div><div class="uses-w">${w.map(i => widgetImg(ctx, i)).join('')}</div><h3>${h}</h3><p>${t}</p></div>`).join('')}</div></section>

<section class="sec pale" id="privacy"><div class="wrap">
<div class="sec-h"><h2>What it asks for, and why</h2><p>You can start without granting anything. Three things are optional, and only for the widgets that need them.</p></div>
<div class="table" tabindex="0" role="region" aria-label="Permissions"><table><thead><tr><th scope="col">Access</th><th scope="col">Used for</th><th scope="col">If you say no</th></tr></thead><tbody>
<tr><th scope="row">Calendar</th><td>Showing your events in agenda widgets. Read on your phone, never sent.</td><td>Month and date widgets still work.</td></tr>
<tr><th scope="row">Notification access</th><td>Reading the title, artist and artwork of what is playing.</td><td>Only the music widgets stay empty.</td></tr>
<tr><th scope="row">Alarms &amp; reminders</th><td>Redrawing clocks each minute in their designed digits. No alarm rings.</td><td>Clocks use your phone's own digits.</td></tr>
</tbody></table></div>
<ul class="nots"><li>No account or sign-in</li><li>No accessibility service</li><li>No location permission</li><li>No access to all your files</li><li>No ads on your widgets</li></ul>
<p class="note">The free version shows ads inside the app through Google AdMob, and Glassmint uses Firebase for usage statistics and crash reports, which you can turn off in Settings. <a href="/privacy/">Read the privacy policy</a>.</p>
</div></section>

<section class="wrap sec" id="pro"><div class="sec-h"><h2>Free is a full app. Pro is everything.</h2><p>Widgets already on your home screen keep working whichever you choose.</p></div>
<div class="table plans" tabindex="0" role="region" aria-label="Free and Pro compared"><table><thead><tr><th scope="col"><span class="vh">Feature</span></th><th scope="col">Free</th><th scope="col">Pro</th></tr></thead><tbody>
${[['Widgets', '96', 'All 150'], ['Glass styles', '4', 'All 12'], ['Sets', '4', 'All 8'], ['Wallpapers', '8, plus your own photos', 'All 18, plus your own photos'], ['Accent colour', 'From your wallpaper', 'Any colour you like'], ['Ads', 'Inside the app only', 'None'], ['Payment', 'Nothing', 'Yearly, or once']].map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
</tbody></table></div></section>

<section class="wrap sec"><div class="sec-h"><h2>Guides worth reading first</h2><p>Straight answers about widgets on Android, including what does not work.</p></div>
<div class="posts">${['liquid-glass-widgets-android', 'best-wallpaper-for-glass-widgets', 'clock-widget-not-updating-android'].map(s => card(ctx, ctx.posts.find(p => p.slug === s))).join('')}</div><p class="more"><a class="btn btn-g" href="/blog/"><b>All guides</b></a></p></section>

<section class="wrap sec narrow" id="faq"><div class="sec-h"><h2>Questions</h2></div>${faqHtml(data.faq)}</section>
${final(ctx, 'home')}`;
  const appLd = { '@type': 'MobileApplication', '@id': `${cfg.siteUrl}/#app`, name: 'Glassmint: Glass Widgets', operatingSystem: `Android ${cfg.app.minAndroid} or later`, applicationCategory: 'LifestyleApplication', softwareVersion: cfg.app.version, description: data.entity, url: `${cfg.siteUrl}/`, image: `${cfg.siteUrl}/assets/icon-512.png`, screenshot: ['home-moss', 'home-iris', 'studio'].map(n => `${cfg.siteUrl}/assets/img/app/${n}.webp`), publisher: { '@id': `${cfg.siteUrl}/#org` }, ...(cfg.play.live ? { installUrl: cfg.play.url, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } } : {}) };
  return { title: 'Glassmint: Liquid Glass Widgets for Android', description: '150 ready-made liquid glass widgets for Android. Clocks, weather, calendars and controls that blur and bend your wallpaper. No KWGT, no account.', body: 'p-home', preload: `<link rel="preload" as="image" href="/assets/img/walls/${f.wall}-bg.webp" type="image/webp">\n`, ld: [org(ctx), { '@type': 'WebSite', '@id': `${cfg.siteUrl}/#site`, name: 'Glassmint', url: `${cfg.siteUrl}/`, publisher: { '@id': `${cfg.siteUrl}/#org` } }, appLd, faqLd(data.faq)], main: fixBg(main, './') };
}
const final = (ctx, from) => `<section class="final"><div class="final-bg" aria-hidden="true">${img(ctx, '/assets/img/walls/moss-bg.webp', '')}</div><div class="wrap"><h2>${ctx.cfg.play.live ? 'Turn your home screen into glass' : 'Glassmint is on its way to Google Play'}</h2><p>${ctx.cfg.play.live ? 'Start with 96 free widgets and the wallpaper you already love.' : 'Look through the collection now and choose what goes on your home screen first.'}</p><div class="acts">${cta(ctx, from + '-end')}<a class="btn btn-g" href="/widgets/"><b>See the widgets</b></a></div></div></section>`;

export function widgetsPage(ctx) {
  const { data, looks, cfg } = ctx, list = [['Home', '/'], ['Widgets', '/widgets/']];
  const sizes = [['1x1', 'Mini 1×1'], ['2x1', 'Pill 2×1'], ['2x2', 'Small 2×2'], ['4x1', 'Slim 4×1'], ['4x2', 'Wide 4×2'], ['4x4', 'Large 4×4']];
  const guide = { clocks: 'clock-widget-with-seconds-android', analog: 'analog-clock-widget-android', weather: 'weather-widget-without-location', calendar: 'month-calendar-widget-android', controls: 'control-center-widget-android', planner: 'to-do-list-widget-android', health: 'water-tracker-widget-android', media: 'music-widget-android', money: 'exchange-rate-widget-android' };
  const main = `<div class="wrap page">${crumbs(list)}
<h1>All 150 glass widgets</h1><p class="lead">Every design in Glassmint, drawn by the app itself. 96 are free. The rest come with Pro. The numbers and names in them are samples.</p>
<form class="filter" data-filter role="search"><label class="f-q"><span class="vh">Search widgets</span><input type="search" placeholder="Search, for example rain or flip" data-q></label>
<label><span>Size</span><select data-size><option value="">Any size</option>${sizes.map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select></label>
<label class="f-c"><input type="checkbox" data-free> Free only</label><output data-count>150 widgets</output></form>
<nav class="jump" aria-label="Categories">${data.shelves.map(s => `<a href="#${s.id}">${s.name}</a>`).join('')}</nav>
${data.shelves.map(s => { const l = looks.filter(x => x.shelf === s.id); return `<section class="shelf" id="${s.id}" data-shelf><h2>${s.name} <i>${l.length}</i></h2><p>${s.text}${guide[s.id] ? ` <a href="/blog/${guide[s.id]}/">Read the guide</a>` : ''}</p><ul class="grid">${l.map(w => `<li class="g${w.size}" data-size="${w.size}" data-pro="${+w.pro}" data-s="${esc((w.name + ' ' + s.name + ' ' + w.id.replace(/_/g, ' ')).toLowerCase())}">${widgetImg(ctx, w.id)}<span><b>${esc(w.name)}</b><small>${w.size.replace('x', '×')}${w.pro ? ' · <em>Pro</em>' : ''}</small></span></li>`).join('')}</ul></section>`; }).join('')}
<p class="empty" data-empty hidden>No widget matches. Try a shorter word or another size.</p></div>${final(ctx, 'widgets')}`;
  return { title: 'All 150 Glass Widgets for Android | Glassmint', h1: 'All 150 glass widgets', description: 'Browse every Glassmint widget by type and size: clocks, weather, calendar, battery, music, controls, habits and more. 96 of the 150 are free.', og: 'widgets', ld: [crumbLd(ctx, list), { '@type': 'CollectionPage', name: 'All 150 glass widgets', url: `${cfg.siteUrl}/widgets/`, about: { '@type': 'MobileApplication', name: 'Glassmint: Glass Widgets', operatingSystem: 'Android' } }], main };
}

export function blogIndex(ctx) {
  const { data, posts, cfg } = ctx, list = [['Home', '/'], ['Guides', '/blog/']];
  const main = `<div class="wrap page">${crumbs(list)}<h1>Android widget guides</h1><p class="lead">${data.blogDescription}</p>
<form class="filter" data-blog role="search"><label class="f-q"><span class="vh">Search guides</span><input type="search" placeholder="Search ${posts.length} guides" data-q></label>
<div class="chips" role="group" aria-label="Topic"><button type="button" aria-pressed="true" data-c="">All</button>${data.clusters.map(c => `<button type="button" aria-pressed="false" data-c="${c.id}">${c.name}</button>`).join('')}</div><output data-count>${posts.length} guides</output></form>
<div class="posts" data-posts>${posts.map(p => card(ctx, p)).join('')}</div><p class="empty" data-empty hidden>No guide matches. Try one word, such as clock or permission.</p>
<h2 class="topics-h">By topic</h2><ul class="topics">${data.clusters.map(c => `<li><a href="/blog/topic/${c.id}/"><b>${c.name}</b><span>${c.lead}</span></a></li>`).join('')}</ul></div>`;
  return { title: 'Android Widget Guides | Glassmint', h1: 'Android widget guides', description: data.blogDescription, og: 'blog', ld: [crumbLd(ctx, list), { '@type': 'Blog', name: 'Glassmint guides', url: `${cfg.siteUrl}/blog/`, blogPost: posts.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${cfg.siteUrl}/blog/${p.slug}/` })) }], main: fixBg(main, '../') };
}

export function topicPage(ctx, c) {
  const list = [['Home', '/'], ['Guides', '/blog/'], [c.name, `/blog/topic/${c.id}/`]], l = ctx.posts.filter(p => p.cluster === c.id);
  const main = `<div class="wrap page">${crumbs(list)}<h1>${c.name}</h1><p class="lead">${c.lead}</p><div class="posts">${l.map(p => card(ctx, p)).join('')}</div><h2 class="topics-h">Other topics</h2><ul class="topics">${ctx.data.clusters.filter(o => o !== c).map(o => `<li><a href="/blog/topic/${o.id}/"><b>${o.name}</b><span>${o.lead}</span></a></li>`).join('')}</ul></div>`;
  return { title: `${c.title} | Glassmint`, h1: c.name, description: c.lead, og: 'blog', ld: [crumbLd(ctx, list), { '@type': 'CollectionPage', name: c.title, url: `${ctx.cfg.siteUrl}/blog/topic/${c.id}/`, hasPart: l.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${ctx.cfg.siteUrl}/blog/${p.slug}/` })) }], main: fixBg(main, '../../../') };
}

export function articlePage(ctx, p) {
  const { cfg, data, posts } = ctx, c = data.clusters.find(c => c.id === p.cluster), url = `${cfg.siteUrl}/blog/${p.slug}/`;
  const list = [['Home', '/'], ['Guides', '/blog/'], [c.name, `/blog/topic/${c.id}/`], [p.crumb, `/blog/${p.slug}/`]];
  const rel = p.related.map(s => { const r = posts.find(q => q.slug === s); if (!r) throw new Error(`${p.slug}: unknown related ${s}`); return r; });
  // The app is mentioned once in the flow, after the second section, and once at the end.
  const heads = p.html.map((h, i) => h.startsWith('<h2') ? i : -1).filter(i => i > 0), at = heads[2] ?? p.html.length;
  const box = `<aside class="inapp"><div>${widgetImg(ctx, p.pic)}</div><div><p>${inline(p.pitch)}</p>${cta(ctx, p.slug, 'btn-m')}</div></aside>`;
  const main = `<article class="art"><header class="art-h"><div class="art-bg" aria-hidden="true">${img(ctx, `/assets/img/walls/${p.wall}.webp`, '', { eager: true })}</div><div class="wrap">${crumbs(list)}<h1>${esc(p.title)}</h1><p class="meta">By the Glassmint team · <time datetime="${p.updated}">${new Date(p.updated + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time> · ${p.minutes} min read</p></div></header>
<div class="wrap art-in"><nav class="toc" aria-labelledby="toc-h"><h2 id="toc-h">On this page</h2><ol>${p.toc.map(([i, t]) => `<li><a href="#${i}">${esc(t)}</a></li>`).join('')}<li><a href="#questions">Questions</a></li></ol></nav>
<div class="prose"><div class="answer"><b>Short answer</b><p>${inline(p.answer)}</p></div>
${[...p.html.slice(0, at), box, ...p.html.slice(at)].join('\n')}
<h2 id="questions">Questions</h2>${faqHtml(p.faq)}
<section class="next"><h2>Read next</h2><ul>${rel.map(r => `<li><a href="/blog/${r.slug}/">${esc(r.title)}</a><span>${esc(r.description)}</span></li>`).join('')}</ul></section></div></div></article>`;
  return { title: `${p.seo || p.title} | Glassmint`, h1: p.title, description: p.description, og: `p-${p.slug}`, type: 'article', date: p.date, updated: p.updated, body: 'p-art', ld: [{ '@type': 'BlogPosting', headline: p.title, description: p.description, image: `${cfg.siteUrl}/assets/og/p-${p.slug}.jpg`, datePublished: p.date, dateModified: p.updated, author: org(ctx), publisher: { '@id': `${cfg.siteUrl}/#org` }, mainEntityOfPage: url, wordCount: p.words, keywords: p.keyword, inLanguage: 'en' }, crumbLd(ctx, list), faqLd(p.faq)], main };
}

export function downloadPage(ctx) {
  const { cfg } = ctx, live = cfg.play.live, list = [['Home', '/'], ['Download', '/download/']];
  const main = `<div class="wrap page narrow">${crumbs(list)}<h1>${live ? 'Get Glassmint' : 'Glassmint is coming to Google Play'}</h1>
<p class="lead">${live ? 'Glassmint is free to install, with 96 widgets included.' : 'The app is finished and being prepared for release. It is not in the store yet, so there is nothing to install today. This page will carry the link on the day it opens.'}</p>
${live ? cta(ctx, 'download') : `<p class="note">Please do not install a file named Glassmint from another website. Google Play will be the only place we publish it.</p>`}
<h2>What you need</h2><ul><li>A phone with Android ${cfg.app.minAndroid} or later</li><li>A home screen that supports widgets, which is almost every Android launcher</li><li>An internet connection for weather and exchange rates. Everything else works offline</li></ul>
<h2>Your first five minutes</h2><ol><li>Open Glassmint and set a wallpaper, or choose your own photo.</li><li>Pick a Set for a whole screen, or a single widget.</li><li>Tap Add to home screen and confirm.</li><li>Tap each widget once so its glass lines up.</li><li>If you added weather, choose your city.</li></ol>
<p><a href="/widgets/">Choose your first widgets</a> or read <a href="/blog/widgets-not-showing-android/">what to do if a widget does not appear</a>.</p></div>`;
  return { title: live ? 'Download Glassmint for Android | Glassmint' : 'Glassmint for Android: Release and Requirements', h1: 'Download Glassmint', description: 'Where to get Glassmint for Android, which phones it works on, and how to set up your first glass widgets in five minutes.', ld: [crumbLd(ctx, list)], main };
}

export function privacyPage(ctx) {
  const { developerName: n, contactEmail: e, effectiveDate: d } = ctx.cfg.legal, gap = t => `<mark data-todo>${t}</mark>`, list = [['Home', '/'], ['Privacy', '/privacy/']];
  const main = `<div class="wrap page narrow prose">${crumbs(list)}<h1>Privacy policy</h1><p>Effective ${d ? new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : gap('[date]')}. Glassmint: Glass Widgets is made by ${n ? esc(n) : gap('[developer name]')}. Contact: ${e ? `<a href="mailto:${esc(e)}">${esc(e)}</a>` : gap('[contact email]')}.</p>
<h2>What stays on your phone</h2><ul>
<li><strong>Calendar.</strong> If you add a calendar widget and allow access, Glassmint reads your upcoming events to draw them. It does not change or upload them.</li>
<li><strong>Music.</strong> If you allow notification access, Glassmint reads the title, artist and artwork of what is playing. It does not read other notifications' content or keep a history.</li>
<li><strong>Alarms &amp; reminders.</strong> On Android 12 and later this lets Glassmint redraw clocks at the start of each minute. It never wakes the phone and never rings.</li>
<li><strong>Photos.</strong> A photo you pick is copied into Glassmint's private storage. Android's photo picker hands over only that photo.</li>
<li><strong>Wallpaper.</strong> When you set a wallpaper in Glassmint, it keeps a small blurred copy so widgets can show glass over it.</li>
<li><strong>Your settings, notes, lists, habits and favourites</strong> are stored on the phone.</li>
<li><strong>Switch states</strong>, such as Wi-Fi, Bluetooth, battery and storage, are read to draw the control widgets. Glassmint does not read your location.</li></ul>
<h2>What leaves your phone</h2><ul>
<li><strong>Weather and air quality.</strong> When you set a city, its name (while you search) and then its coordinates go to Open-Meteo to fetch the forecast. No name, account or device identifier is sent with them.</li>
<li><strong>Exchange rates.</strong> Money widgets ask Frankfurter for daily reference rates. The request holds no personal data.</li>
<li><strong>Purchases.</strong> Glassmint Pro is sold through Google Play, which handles payment. Glassmint receives only whether you own Pro.</li>
<li><strong>Ads, in the free version only.</strong> Ads come from Google AdMob, which may use your advertising ID, approximate location from your IP address, and app and device information to show and measure ads, and to personalise them where you consent. Where the law requires it, Glassmint asks before any ad is requested. You can change your choice in Settings, Ad choices. Pro shows no ads.</li>
<li><strong>Usage statistics and crash reports.</strong> Glassmint uses Google Analytics for Firebase and Firebase Crashlytics. They receive app events (such as a widget added), how the app is set up, device and app information, an installation identifier, the advertising ID where Android provides it, and technical details of a crash. They never receive your notes, lists, habits, photos, calendar, music, city, searches or the apps you choose. In the European Economic Area, the United Kingdom and Switzerland, Glassmint asks first. Everywhere, you can turn both off in Settings, Privacy, Share usage and crash reports.</li></ul>
<h2>What Glassmint does not do</h2><p>There is no account, no accessibility service, no all-files access and no permanent notification. We do not sell personal data.</p>
<h2>Your choices</h2><ul><li>Remove a permission in Android Settings, Apps, Glassmint, Permissions.</li><li>Delete everything Glassmint keeps on the phone by uninstalling it or clearing its storage.</li><li>Reset your advertising ID in Android's settings.</li></ul>
<h2>Children</h2><p>Glassmint is not directed at children under 13.</p>
<h2>This website</h2><p>This website sets no cookies, runs no analytics and loads nothing from other companies. Its host may keep ordinary server logs.</p>
<h2>Changes</h2><p>We will update this page, and the date above, if the app's use of data changes.</p></div>`;
  return { title: 'Privacy Policy | Glassmint', description: 'What Glassmint keeps on your phone, what it sends and to whom, and how to turn statistics and ad personalisation off.', noindex: !(n && e && d), main };
}

export const notFound = ctx => ({ title: 'Page not found | Glassmint', description: 'This page does not exist.', noindex: true, absolute: true, main: `<div class="wrap page narrow"><h1>This page is not here</h1><p class="lead">The address may have changed. These will get you moving again.</p><div class="acts"><a class="btn" href="/"><b>Go to the home page</b></a><a class="btn btn-g" href="/blog/"><b>Browse the guides</b></a></div></div>` });
