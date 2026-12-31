// Builds the pages Google reads: one static page per product (p/<id>/index.html),
// sitemap.xml and robots.txt. Run from the repo root: node tools/build-seo.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://chinakams.com';
const WA = 'https://wa.me/972584377081';
const src = fs.readFileSync(path.join(ROOT, 'projects.js'), 'utf8');
const { PROJECTS } = new Function(src + ';return {PROJECTS}')();

const strip = s => String(s || '').replace(/<[^>]+>/g, '');
const esc = s => strip(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const img = k => (k.startsWith('img/') ? k : `img/${k}.webp`);
const exists = f => fs.existsSync(path.join(ROOT, f));
const today = new Date().toISOString().slice(0, 10);

const css = `:root{--clay:#b54a20;--deep:#8a3313;--sun:#fae240;--ink:#34160b;--soft:#6b4536;--line:#e9c9b4}
*{box-sizing:border-box}body{margin:0;background:#fff;color:var(--ink);font:400 1.0625rem/1.6 'IBM Plex Sans Hebrew',Arial,sans-serif}
@font-face{font-family:'IBM Plex Sans Hebrew';font-weight:400;font-display:swap;src:url(/fonts/plex-hebrew-400.woff2) format('woff2')}
@font-face{font-family:'IBM Plex Sans Hebrew';font-weight:700;font-display:swap;src:url(/fonts/plex-hebrew-700.woff2) format('woff2')}
a{color:inherit}.w{width:min(1040px,100% - 40px);margin-inline:auto}
header{border-bottom:1px solid var(--line)}header .w{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-block:14px}
header img{height:34px;width:auto}nav a{margin-inline-start:16px;text-decoration:none;font-weight:500;white-space:nowrap}@media(max-width:420px){header img{height:26px}nav a{margin-inline-start:12px;font-size:.95rem}}
main{padding-block:48px 72px}.crumb{font-size:.9rem;color:var(--soft)}.crumb a{text-decoration:none}
h1{font-size:clamp(1.9rem,4.4vw,3rem);line-height:1.1;margin:10px 0 12px}.cat{color:var(--clay);font-weight:500;margin:0}
.intro{font-size:1.2rem;max-width:36em;margin:0 0 26px}.hero{width:100%;max-width:640px;aspect-ratio:1;object-fit:contain;background:#fff;border:1px solid var(--line);border-radius:18px;display:block}
.pics{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;margin:26px 0 0;padding:0;list-style:none}
.pics img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;border:1px solid var(--line);display:block}
.b{display:inline-flex;align-items:center;min-height:52px;padding:10px 28px;border-radius:99px;background:var(--clay);color:#fff;text-decoration:none;font-weight:500;margin-top:28px}
.b:hover{background:var(--deep)}.more{margin-top:56px;border-top:1px solid var(--line);padding-top:28px}
.more ul{display:flex;flex-wrap:wrap;gap:10px 22px;padding:0;list-style:none}footer{background:var(--clay);color:#fff;padding:28px 0;font-size:.95rem}
:focus-visible{outline:3px solid #244da3;outline-offset:3px}`;

function page(p) {
  const name = strip(p.name);
  const desc = `${name}: ${strip(p.intro)} ייצור בסין וליווי עד הדלת עם ChinaKams.`.slice(0, 300);
  const url = `${SITE}/p/${p.id}/`;
  const hero = [p.cover, p.cut].find(f => f && exists(f)) || 'og.jpg';
  const pics = (p.pics || []).filter(x => x[2] !== 'video').map(x => img(x[0]))
    .filter(f => f !== hero && exists(f));
  const others = PROJECTS.filter(o => o.id !== p.id).slice(0, 12);
  const quote = `${WA}?text=${encodeURIComponent(`שלום מנחם, אשמח לקבל הצעת מחיר עבור המוצר: ${name}\n${url}`)}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', name, description: desc, url, image: `${SITE}/${hero}`, inLanguage: 'he' },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ChinaKams', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'העבודות שלנו', item: `${SITE}/#work` },
        { '@type': 'ListItem', position: 3, name, item: url }] }]
  };
  return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)} | ייצור בסין | ChinaKams</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:locale" content="he_IL">
<meta property="og:site_name" content="ChinaKams">
<meta property="og:title" content="${esc(name)} | ChinaKams">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/${hero}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${css}</style>
</head>
<body>
<header><div class="w"><a href="/"><img src="/logo.png" alt="ChinaKams" width="160" height="34"></a>
<nav><a href="/#work">העבודות שלנו</a><a href="/#contact">צור קשר</a></nav></div></header>
<main class="w">
<p class="crumb"><a href="/">ראשי</a> / <a href="/#work">העבודות שלנו</a></p>
<h1>${esc(name)}</h1>
<p class="cat">${esc(p.cat)}</p>
<p class="intro">${esc(p.intro)}</p>
<img class="hero" src="/${hero}" alt="${esc(name)}" width="640" height="640">
${pics.length ? `<ul class="pics">${pics.map(f => `<li><img src="/${f}" alt="${esc(name)}" loading="lazy" width="300" height="300"></li>`).join('')}</ul>` : ''}
<a class="b" href="${quote}">לקבלת הצעת מחיר בוואטסאפ</a>
<section class="more"><h2>עוד עבודות</h2><ul>${others.map(o => `<li><a href="/p/${o.id}/">${esc(o.name)}</a></li>`).join('')}</ul></section>
</main>
<footer><div class="w">ChinaKams · ניהול ייבוא וייצור מסין · <a href="tel:+972584377081">058-437-7081</a> · <a href="mailto:chinakams22@gmail.com">chinakams22@gmail.com</a></div></footer>
</body>
</html>
`;
}

for (const p of PROJECTS) {
  const dir = path.join(ROOT, 'p', p.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(p));
}

const urls = [`${SITE}/`, ...PROJECTS.map(p => `${SITE}/p/${p.id}/`)];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') + `\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`built ${PROJECTS.length} product pages, sitemap with ${urls.length} urls`);
