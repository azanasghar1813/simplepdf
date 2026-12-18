import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getRoutesFromSitemap() {
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  const matches = [...xml.matchAll(/<loc>https:\/\/simplepdf\.me([^<]*)<\/loc>/g)];
  const routes = matches.map((m) => m[1] || '/');
  return [...new Set(routes)];
}

function injectRouteMeta(template, seo, appHtml) {
  let out = template;

  // Update <html lang="..." dir="...">
  out = out.replace(
    /<html\s+lang="[^"]*"(\s+dir="[^"]*")?\s*>/i,
    `<html lang="${escapeHtml(seo.lang)}" dir="${escapeHtml(seo.dir)}">`
  );

  // Replace <title>...</title>
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);

  // Replace description, keywords, robots, canonical, OG & Twitter tags
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="keywords"[\s\S]*?\/>/i,
    `<meta name="keywords" content="${escapeHtml(seo.keywords.join(', '))}" />`
  );
  out = out.replace(
    /<meta\s+name="robots"[\s\S]*?\/>/i,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    seo.isNotFound ? '' : `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:locale"[\s\S]*?\/>/i,
    `<meta property="og:locale" content="${escapeHtml(seo.locale)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`
  );

  // Inject hreflang links + JSON-LD right before </head>
  const hreflangTags = seo.hreflangs
    .map(
      ({ lang, href }) =>
        `<link rel="alternate" hreflang="${escapeHtml(lang)}" href="${escapeHtml(href)}" />`
    )
    .join('\n    ');

  const jsonLdTag = `<script id="simplepdf-jsonld" type="application/ld+json">${JSON.stringify(
    seo.schemas
  )}</script>`;

  const homeFaqTag = seo.homeFaqSchema
    ? `\n    <script id="simplepdf-home-faq-jsonld" type="application/ld+json">${JSON.stringify(
        seo.homeFaqSchema
      )}</script>`
    : '';

  out = out.replace('</head>', `    ${hreflangTags}\n    ${jsonLdTag}${homeFaqTag}\n  </head>`);

  // Inject pre-rendered HTML into <div id="root"></div>
  out = out.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  return out;
}

async function run() {
  let template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

  // Inline the single Tailwind CSS bundle (~5.3 KiB gzipped) to eliminate render-blocking CSS with zero FOUC
  const cssLinkMatch = template.match(
    /<link\s+rel="stylesheet"[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>/i
  );
  if (cssLinkMatch) {
    const cssFile = path.join(distDir, cssLinkMatch[1].replace(/^\//, ''));
    if (fs.existsSync(cssFile)) {
      const cssContent = fs.readFileSync(cssFile, 'utf-8');
      template = template.replace(cssLinkMatch[0], `<style>${cssContent}</style>`);
    }
  }

  const entryPath = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render } = await import(entryPath);

  const routes = getRoutesFromSitemap();
  console.log(`Pre-rendering ${routes.length} sitemap routes + 404.html...`);

  for (const route of routes) {
    const { html, seo } = render(route);
    const fullHtml = injectRouteMeta(template, seo, html);

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, fullHtml, 'utf-8');
  }

  // Generate true 404.html for Vercel
  const notFound = render('/404');
  const notFoundHtml = injectRouteMeta(template, notFound.seo, notFound.html);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  // Clean up SSR temp directory
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Pre-rendered ${routes.length} routes + 404.html successfully.`);
}

run().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
