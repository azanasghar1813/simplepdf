import { readFileSync } from 'node:fs';

const base = 'https://simplepdf.me';
const live = process.argv.includes('--live');
async function read(path) {
  if (!live) return readFileSync('dist' + path, 'utf8');
  const response = await fetch(base + path, {redirect:'manual', signal:AbortSignal.timeout(15000)});
  if (response.status !== 200) throw Error(path + ' HTTP ' + response.status);
  return response.text();
}
const xml = await read('/sitemap.xml');
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const pages = new Set(urls);
const errors = new Map();
function fail(issue, page) {
  if (!errors.has(issue)) errors.set(issue, []);
  errors.get(issue).push(page);
}
if (!pages.size || pages.size !== urls.length) fail('Empty or duplicate sitemap', '/');
const robots = await read('/robots.txt');
if (!robots.includes(base + '/sitemap.xml') || /^Disallow:\s*\/\s*$/im.test(robots)) fail('robots.txt','/');
const seen = new Map(), graph = new Map();
for (const url of pages) {
  const path = new URL(url).pathname;
  if (base + path !== url || (path !== '/' && path.endsWith('/'))) {
    fail('Invalid sitemap URL',url);
    continue;
  }
  try {
    const html = await read(live ? path : (path === '/' ? '' : path) + '/index.html');
    for (const [key,re] of Object.entries({
      title:/<title>(.*?)<\/title>/g,
      description:/<meta name="description" content="([^"]*)"/g,
      canonical:/<link rel="canonical" href="([^"]*)"/g,
      social:/<meta property="og:url" content="([^"]*)"/g,
      heading:/<h1\b[^>]*>([\s\S]*?)<\/h1>/g
    })) {
      const matches = [...html.matchAll(re)];
      const value = matches[0]?.[1].trim();
      if (!value || matches.length !== 1) fail(key,path);
      else if (['canonical','social'].includes(key) && value !== url) fail(key+' mismatch',path);
      else if (['title','description'].includes(key)) {
        if (seen.has(key+value)) fail('Duplicate '+key,path+'='+seen.get(key+value));
        seen.set(key+value,path);
      }
    }
    if (!/<meta name="robots" content="index, follow/.test(html) || /<meta name="(?:robots|googlebot)"[^>]*noindex/i.test(html)) fail('Indexing',path);
    for (const [,json] of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>(.*?)<\/script>/gs)) JSON.parse(json);
    const links = new Set();
    for (const [,tag,href] of html.matchAll(/<(a|link)\b[^>]*?href="([^"]+)"/g)) {
      const target = new URL(href,url);
      if (target.origin !== base || (tag === 'link' && !href.startsWith(base))) continue;
      const dest = base + target.pathname;
      if (!pages.has(dest)) fail('Missing '+dest,path);
      if (tag === 'a') links.add(dest);
    }
    graph.set(url,links);
  } catch(e) { fail(e.message,path); }
}
const reachable = new Set([base+'/']);
for (const url of reachable) for (const link of graph.get(url) ?? []) reachable.add(link);
for (const url of pages) if (!reachable.has(url)) fail('Unreachable',url);
console.log(graph.size+'/'+pages.size+' pages checked, '+errors.size+' issue groups');
for (const [issue,paths] of errors) console.error(issue,paths.length,paths.slice(0,5).join(' '));
if (errors.size) process.exitCode = 1;
