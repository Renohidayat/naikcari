import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.argv[2] ?? 'dist');
const bannedTypes = new Set(['FAQPage', 'LocalBusiness', 'Review', 'AggregateRating']);

const walkHtml = (dir) => {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
};

const unescapeHtml = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

const findBannedType = (node, found = []) => {
  if (!node || typeof node !== 'object') return found;
  if (Array.isArray(node)) {
    for (const item of node) findBannedType(item, found);
    return found;
  }
  const type = node['@type'];
  if (typeof type === 'string' && bannedTypes.has(type)) found.push(type);
  if (Array.isArray(type)) {
    for (const t of type) if (typeof t === 'string' && bannedTypes.has(t)) found.push(t);
  }
  for (const value of Object.values(node)) findBannedType(value, found);
  return found;
};

const routeExists = (pathname) => {
  if (pathname === '/') return fs.existsSync(path.join(distDir, 'index.html'));
  const clean = pathname.replace(/^\/+/, '');
  const asDir = path.join(distDir, clean, 'index.html');
  const asFile = path.join(distDir, clean);
  const asHtml = path.join(distDir, `${clean.replace(/\/$/, '')}.html`);
  return fs.existsSync(asDir) || fs.existsSync(asFile) || fs.existsSync(asHtml);
};

if (!fs.existsSync(distDir)) {
  console.error(`Directory not found: ${distDir}`);
  process.exit(1);
}

const files = walkHtml(distDir).sort();
const errors = [];
const titles = new Map();
const descriptions = new Map();

for (const file of files) {
  const rel = path.relative(distDir, file);
  const html = fs.readFileSync(file, 'utf8');
  const noindex = /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html);

  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? unescapeHtml(titleMatch[1].trim()) : '';
  if (!title) {
    errors.push(`${rel}: missing <title>`);
  } else if (!noindex) {
    if (titles.has(title)) errors.push(`${rel}: duplicate title with ${titles.get(title)} ("${title}")`);
    else titles.set(title, rel);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? unescapeHtml(descMatch[1].trim()) : '';
  if (!noindex) {
    if (!desc) {
      errors.push(`${rel}: missing meta description`);
    } else if (descriptions.has(desc)) {
      errors.push(`${rel}: duplicate meta description with ${descriptions.get(desc)}`);
    } else {
      descriptions.set(desc, rel);
    }
  }

  if (!/<link\s+rel="canonical"\s+href="https?:\/\/[^"]+"/i.test(html)) {
    errors.push(`${rel}: missing absolute canonical link`);
  }

  const h1Count = (html.match(/<h1(\s|>)/gi) ?? []).length;
  if (h1Count !== 1) {
    errors.push(`${rel}: expected 1 <h1>, found ${h1Count}`);
  }

  const jsonLdMatches = html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi);
  for (const m of jsonLdMatches) {
    try {
      const parsed = JSON.parse(m[1]);
      for (const bad of findBannedType(parsed)) {
        errors.push(`${rel}: banned JSON-LD @type "${bad}"`);
      }
    } catch (err) {
      errors.push(`${rel}: invalid JSON-LD (${err.message})`);
    }
  }

  const hrefMatches = html.matchAll(/\bhref="([^"]+)"/gi);
  for (const m of hrefMatches) {
    const raw = m[1];
    if (!raw.startsWith('/') || raw.startsWith('//')) continue;
    const pathname = raw.split('#')[0].split('?')[0];
    if (!pathname) continue;
    if (!routeExists(pathname)) {
      errors.push(`${rel}: broken internal link "${raw}"`);
    }
  }
}

if (errors.length > 0) {
  console.error(`SEO check failed (${errors.length} issue(s)) across ${files.length} HTML file(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`SEO check passed: ${files.length} HTML file(s) verified.`);
