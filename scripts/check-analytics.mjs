import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const source = readFileSync('src/analytics.ts','utf8').replace('import.meta','({env:{}})');
const js = ts.transpile(source, {module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022});
const {monitorPage} = await import('data:text/javascript,'+encodeURIComponent(js));
globalThis.window = new EventTarget();
globalThis.location = {origin:'http://localhost'};
let consent = 'accepted';
Object.defineProperty(globalThis,'localStorage',{value:{getItem(key){
  assert.equal(key,'simplepdf_cookie_consent');
  return consent;
}}});
const scripts = [];
globalThis.document = {createElement:()=>({}),head:{appendChild:s=>scripts.push(s.src)}};
monitorPage('/');
location.origin = 'https://simplepdf.me';
consent = null;
let stop = monitorPage('/');
consent = 'essential';
const change = () => window.dispatchEvent(new Event('simplepdf:cookie-consent'));
change();
assert.equal(scripts.length,0);
assert.equal(window.dataLayer,undefined);
consent = 'accepted';
change();
change();
for (const path of ['/','/merge-pdf?q=test#file','/']) {
  stop();
  stop = monitorPage(path);
}
consent = 'essential';
window.dispatchEvent(new Event('storage'));
assert.equal(window['ga-disable-G-F9ESDBX6E9'],true);
stop();
stop = monitorPage('/split-pdf');
assert.equal(window.dataLayer.length,5);
consent = 'accepted';
change();
stop();
assert.deepEqual(scripts,['https://www.googletagmanager.com/gtag/js?id=G-F9ESDBX6E9']);
assert.equal(window.dataLayer[1][2].send_page_view,false);
assert.deepEqual(window.dataLayer.slice(2).map(e=>[e[1],e[2].page_location]),
  ['/','/merge-pdf','/','/split-pdf'].map(p=>['page_view',location.origin+p]));
console.log('Consent and SPA checks passed');
