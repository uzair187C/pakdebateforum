/**
 * Builds ../public into ./dist, which is what Cloudflare serves.
 *
 *  - Joins each page's stylesheets into one small file, and the same for scripts
 *  - Puts a fingerprint in the name of every static file, so browsers can keep
 *    it for a year and still get a new one the moment it changes
 *  - Writes the header, footer and English text from i18n.js into each page,
 *    so the page shows its final words at once
 *
 * Edit the files in ../public, never the ones in ./dist.
 * `npm run dev` and `npm run deploy` run this by themselves.
 */
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { transformSync } from 'esbuild';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const src = join(root, '../public');
const out = join(root, 'dist');
const read = (path) => readFileSync(join(src, path), 'utf8');
const target = ['chrome100', 'safari15', 'firefox100'];

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'static'), { recursive: true });

/* ── Static files with a fingerprint in the name ─────────── */
const written = new Map();
function emit(name, ext, data) {
  const hash = createHash('sha256').update(data).digest('hex').slice(0, 10);
  const url = `/static/${name}.${hash}${ext}`;
  if (!written.has(url)) {
    writeFileSync(join(out, url), data);
    written.set(url, data.length);
  }
  return url;
}

/* Images and fonts. The originals are copied as well, for links from outside. */
const assets = new Map();
for (const entry of readdirSync(join(src, 'assets'), { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  const url = `/${relative(src, path).replaceAll('\\', '/')}`;
  const ext = extname(url);
  const name = url.slice('/assets/'.length, -ext.length).replaceAll('/', '-');
  assets.set(url, emit(name, ext, readFileSync(path)));
}
cpSync(join(src, 'assets'), join(out, 'assets'), { recursive: true });

/* Only paths on this site are swapped; full https:// links keep the plain name */
const useFingerprints = (text) =>
  text.replace(/(?<=["'(,\s`])\/assets\/[\w./-]+/g, (url) => {
    if (!assets.has(url)) throw new Error(`Missing file: public${url}`);
    return assets.get(url);
  });

/* ── Header and footer, drawn by nav.js itself ───────────── */
function chrome(pathname) {
  const elements = {};
  for (const id of ['app-nav', 'app-footer']) {
    elements[id] = { innerHTML: '', className: '', classList: { add() {} }, setAttribute() {} };
  }
  const window = {};
  const sandbox = vm.createContext({
    window,
    location: { pathname },
    localStorage: { getItem: () => null },
    document: {
      documentElement: { lang: 'en', getAttribute: () => 'dark' },
      getElementById: (id) => elements[id] || null,
      addEventListener() {},
    },
  });
  vm.runInContext(read('js/i18n.js'), sandbox);
  vm.runInContext(read('js/nav.js'), sandbox);
  window.renderNav();
  window.renderFooter();
  return { nav: elements['app-nav'].innerHTML, footer: elements['app-footer'].innerHTML };
}

/* ── English text from i18n.js, the same way translateDOM() fills it in ── */
const i18n = vm.createContext({});
vm.runInContext(`${read('js/i18n.js')}\n;globalThis.en = I18N.en;`, i18n);
const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const fillText = (html) => html
  .replace(/<(\w+)([^>]*\sdata-i18n="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/g, (all, tag, attrs, key, inner) => {
    if (!i18n.en[key]) return all;
    const marker = inner.match(/<span class="req">.*?<\/span>/)?.[0];
    return `<${tag}${attrs}>${escapeHtml(i18n.en[key])}${marker ? ` ${marker}` : ''}</${tag}>`;
  })
  .replace(/<[^>]*\sdata-i18n-placeholder="([^"]+)"[^>]*>/g, (tag, key) =>
    (i18n.en[key] ? tag.replace(/\splaceholder="[^"]*"/, () => ` placeholder="${escapeHtml(i18n.en[key])}"`) : tag));

/* ── Bundles ─────────────────────────────────────────────── */
function bundle(kind, files) {
  const loader = kind;
  const code = files.map((f) => read(f)).join(kind === 'js' ? '\n;\n' : '\n');
  const { code: small } = transformSync(useFingerprints(code), { loader, minify: true, target, legalComments: 'none' });
  return small;
}

const STYLES = /[ \t]*<link rel="stylesheet" href="(\/css\/[^"]+)"\s*\/?>\n?/g;
const SCRIPTS = /[ \t]*<script src="(\/js\/[^"]+)"( defer)?><\/script>\n?/g;

function page(file) {
  let html = read(file);
  const name = file.replace('.html', '');

  const styles = [...html.matchAll(STYLES)].map((m) => m[1]);
  const css = emit(name === 'admin' ? 'admin' : 'site', '.css', bundle('css', styles));
  let first = true;
  html = html.replace(STYLES, () => (first ? ((first = false), `<link rel="stylesheet" href="${css}" />\n`) : ''));

  /* The shared scripts make one file for all pages; a page's own script stays separate */
  const scripts = [...html.matchAll(SCRIPTS)];
  const shared = scripts.map((m) => m[1]).filter((s) => name === 'admin' || s !== '/js/search.js');
  const extra = scripts.map((m) => m[1]).filter((s) => !shared.includes(s));
  const defer = scripts[0]?.[2] || '';
  const tags = [emit(name === 'admin' ? 'admin' : 'site', '.js', bundle('js', shared)),
    ...extra.map((s) => emit(s.slice(4, -3), '.js', bundle('js', [s])))]
    .map((url) => `<script src="${url}"${defer}></script>\n`).join('');
  first = true;
  html = html.replace(SCRIPTS, () => (first ? ((first = false), tags) : ''));

  html = html.replace(/<script type="module">([\s\S]*?)<\/script>/g, (_, code) =>
    `<script type="module">${transformSync(code, { loader: 'js', minify: true, target, format: 'esm' }).code.trim()}</script>`);
  html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (_, data) =>
    `<script type="application/ld+json">${JSON.stringify(JSON.parse(data))}</script>`);

  const { nav, footer } = chrome(name === 'index' ? '/' : `/${name}`);
  html = html
    .replace(/(<header id="app-nav"[^>]*>)/, (m) => m + nav)
    .replace(/(<footer id="app-footer"[^>]*>)/, (m) => m + footer);

  html = useFingerprints(fillText(html))
    .replace(/<!--(?!\[if)[\s\S]*?-->/g, '')
    .split(/(<(?:pre|textarea)[\s\S]*?<\/(?:pre|textarea)>)/)
    .map((part, i) => (i % 2 ? part : part.replace(/\s*\n\s*/g, '\n')))
    .join('');
  writeFileSync(join(out, file), html);
}

for (const file of readdirSync(src)) {
  if (file.endsWith('.html')) page(file);
  else if (/\.(txt|xml|webmanifest)$/.test(file) || file === '_headers') cpSync(join(src, file), join(out, file));
}

const sizes = [...written].filter(([url]) => /\.(css|js)$/.test(url)).map(([url, size]) => `${url} ${(size / 1024).toFixed(1)} KB`);
console.log(`Built ${relative(process.cwd(), out) || out}\n  ${sizes.join('\n  ')}`);
