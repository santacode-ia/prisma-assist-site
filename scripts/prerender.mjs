// Roda depois do `vite build`: gera HTML estático para o blog e os segmentos,
// metadados próprios para cada página institucional, sitemap.xml e robots.txt.
import {mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const {render, staticHeads, contentPaths, postDates, SITE_URL, SITE_NAME, DEFAULT_IMAGE} = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);

const template = await readFile(join(dist, 'index.html'), 'utf8');
const escape = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const urlFor = (path) => `${SITE_URL}${path === '/' ? '/' : path}`;

function headTags(head) {
  const url = urlFor(head.path);
  const image = `${SITE_URL}${DEFAULT_IMAGE}`;
  const tags = [
    `<link rel="canonical" href="${escape(url)}"/>`,
    `<meta property="og:site_name" content="${escape(SITE_NAME)}"/>`,
    `<meta property="og:locale" content="pt_BR"/>`,
    `<meta property="og:type" content="${head.type ?? 'website'}"/>`,
    `<meta property="og:title" content="${escape(head.title)}"/>`,
    `<meta property="og:description" content="${escape(head.description)}"/>`,
    `<meta property="og:url" content="${escape(url)}"/>`,
    `<meta property="og:image" content="${escape(image)}"/>`,
    `<meta name="twitter:card" content="summary"/>`,
  ];
  if (head.published) tags.push(`<meta property="article:published_time" content="${escape(head.published)}"/>`);
  if (head.modified) tags.push(`<meta property="article:modified_time" content="${escape(head.modified)}"/>`);
  for (const data of head.jsonLd ?? []) tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);
  return tags.join('');
}

function page(head, body = '') {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(head.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escape(head.description)}"/>`)
    .replace('</head>', `${headTags(head)}</head>`);
  if (!html.includes('<div id="root"></div>')) throw new Error('index.html sem <div id="root"></div>.');
  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

// /blog -> dist/blog.html; o nginx procura "$uri.html" (ver nginx.conf).
async function write(path, html) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, `${path}.html`);
  await mkdir(dirname(file), {recursive: true});
  await writeFile(file, html);
}

const paths = [];
for (const [path, head] of Object.entries(staticHeads)) {
  await write(path, page(head));
  paths.push(path);
}
for (const path of contentPaths()) {
  const {html, head} = render(path);
  await write(path, page(head, html));
  paths.push(path);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.filter((path) => path !== '/testar').map((path) => `  <url><loc>${escape(urlFor(path))}</loc>${postDates[path] ? `<lastmod>${postDates[path]}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
await writeFile(join(dist, 'sitemap.xml'), sitemap);
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
await rm(ssrDir, {recursive: true, force: true});
console.log(`prerender: ${paths.length} páginas, sitemap.xml e robots.txt gerados.`);
