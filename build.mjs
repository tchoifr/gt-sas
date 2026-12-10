// Générateur statique sans dépendance : node build.mjs  →  dist/
// Pages : src/pages/*.html (front-matter + contenu) ; gabarit : src/partials/layout.html
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'dist');

// ---------- configuration ----------
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
if (process.env.SITE_URL) cfg.siteUrl = process.env.SITE_URL;
if (process.env.INDEXABLE) cfg.indexable = process.env.INDEXABLE === 'true';
if (!cfg.siteUrl.endsWith('/')) cfg.siteUrl += '/';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escDeep = (o) =>
  typeof o === 'string' ? esc(o) : Array.isArray(o) ? o.map(escDeep) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, escDeep(v)])) : o;

const get = (obj, p) => p.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
const read = (rel) => fs.readFileSync(path.join(SRC, rel), 'utf8');
const truthy = (v) => v !== undefined && v !== null && v !== '' && v !== false;

// ---------- icônes ----------
const iconCache = new Map();
function icon(name, cls = '') {
  if (!iconCache.has(name)) {
    const file = path.join(SRC, 'icons', `${name}.svg`);
    if (!fs.existsSync(file)) throw new Error(`Icône introuvable : ${name}`);
    const inner = fs
      .readFileSync(file, 'utf8')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<svg[\s\S]*?>/, '')
      .replace(/<\/svg>\s*$/, '')
      .trim();
    iconCache.set(name, inner);
  }
  return `<svg class="icon${cls ? ' ' + cls : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconCache.get(name)}</svg>`;
}

// ---------- moteur de gabarits ----------
function render(tpl, ctx) {
  // 1. partiels
  tpl = tpl.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, n) => render(read(`partials/${n}.html`), ctx));
  // 2. blocs conditionnels (imbrication gérée, du plus interne au plus externe)
  const ifRe = /\{\{#if ([\w.]+)\}\}((?:(?!\{\{#if)[\s\S])*?)\{\{\/if\}\}/g;
  let prev;
  do {
    prev = tpl;
    tpl = tpl.replace(ifRe, (_, k, body) => {
      const [yes, no = ''] = body.split('{{else}}');
      return truthy(get(ctx, k)) ? yes : no;
    });
  } while (tpl !== prev);
  // 3. icônes
  tpl = tpl.replace(/\{\{icon:([\w-]+)(?:\s+([\w -]+))?\}\}/g, (_, n, cls) => icon(n, cls));
  // 4. variables  {{chemin}}  ou  {{chemin|todo}}
  tpl = tpl.replace(/\{\{\s*([\w.]+)(?:\|(\w+))?\s*\}\}/g, (_, k, f) => {
    const v = get(ctx, k);
    if (v === undefined) throw new Error(`Variable inconnue : {{${k}}}`);
    if (f === 'todo') return truthy(v) ? v : '<span class="todo">À compléter</span>';
    return v;
  });
  return tpl;
}

function parsePage(raw, file) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error(`Front-matter manquant : ${file}`);
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: m[2] };
}

// ---------- empreintes pour le cache navigateur ----------
const hash = (rel) => crypto.createHash('md5').update(fs.readFileSync(path.join(SRC, rel))).digest('hex').slice(0, 8);

// ---------- build ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(SRC, 'assets'), path.join(OUT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

const navKeys = ['accueil', 'entreprise', 'expertises', 'realisations', 'engagements', 'actualites', 'contact'];
const layout = read('partials/layout.html');
const pagesDir = path.join(SRC, 'pages');
const built = [];

for (const file of fs.readdirSync(pagesDir).filter((f) => f.endsWith('.html')).sort()) {
  const { meta, body } = parsePage(fs.readFileSync(path.join(pagesDir, file), 'utf8'), file);
  const outPath = meta.path; // ex. "entreprise/" ou "404.html" ou ""
  const isFile = outPath.endsWith('.html');
  const depth = isFile ? outPath.split('/').length - 1 : outPath.split('/').filter(Boolean).length;
  const root = meta.root !== undefined ? meta.root : depth === 0 ? './' : '../'.repeat(depth);
  const navcur = Object.fromEntries(navKeys.map((k) => [k, k === meta.nav ? ' aria-current="page"' : '']));
  const navon = Object.fromEntries(navKeys.map((k) => [k, k === meta.nav ? ' is-active' : '']));

  const ctx = {
    c: escDeep(cfg.contact),
    legal: escDeep(cfg.legal),
    mpr: escDeep(cfg.mpr),
    site: escDeep({ name: cfg.name, tagline: cfg.tagline, url: cfg.siteUrl }),
    root,
    navcur,
    navon,
    year: String(new Date().getFullYear()),
    v: { css: hash('assets/css/style.css'), js: hash('assets/js/main.js') },
    page: { ...meta },
  };

  const content = render(body, ctx);
  // Titre d'onglet : « Page — GT SAS », sauf accueil (titre complet) et page dont le titre est déjà le nom du site.
  const title = meta.home || meta.title === cfg.name ? meta.title : `${meta.title} — ${cfg.name}`;
  const canonical = isFile ? '' : cfg.siteUrl + outPath;
  const html = render(layout, {
    ...ctx,
    content: '@@CONTENT@@',
    fullTitle: esc(title),
    description: esc(meta.description || ''),
    robots: cfg.indexable && !meta.noindex ? 'index,follow' : 'noindex,nofollow',
    canonical,
    ogImage: cfg.siteUrl + 'assets/img/' + (meta.ogimage || 'og-default.png'),
    pageUrl: cfg.siteUrl + outPath,
  }).replace('@@CONTENT@@', () => content);

  const dest = isFile ? path.join(OUT, outPath) : path.join(OUT, outPath, 'index.html');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  built.push({ outPath, indexable: !meta.noindex });
}

// robots.txt + sitemap.xml
if (cfg.indexable) {
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${cfg.siteUrl}sitemap.xml\n`);
  const urls = built.filter((p) => p.indexable && !p.outPath.endsWith('.html')).map((p) => `  <url><loc>${cfg.siteUrl}${p.outPath}</loc></url>`);
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
} else {
  fs.writeFileSync(path.join(OUT, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
}

console.log(`✔ ${built.length} pages générées dans dist/ (indexation : ${cfg.indexable ? 'ouverte' : 'bloquée'})`);
