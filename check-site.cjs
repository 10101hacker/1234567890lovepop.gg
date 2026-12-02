// Dependency-free checks for the static browser edition. Run: node check-site.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8'));
assert.ok(html.includes('data-runtime="browser"'), 'Pages must use browser runtime');
assert.ok(html.includes('href="./manifest.webmanifest"'));
assert.ok(html.includes("serviceWorker.register('./sw.js'"));
assert.equal(manifest.scope, './');
assert.equal(manifest.start_url, './?browser=1');
for (const icon of manifest.icons) {
  assert.ok(icon.src.startsWith('./') && !icon.src.includes('..'));
  assert.ok(fs.existsSync(icon.src), 'Missing manifest icon');
}
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
assert.ok(scripts.length >= 3, 'Expected bundled browser scripts');
for (const [i, script] of scripts.entries()) {
  assert.ok(!/\bsrc\s*=/.test(script[1]), 'Unexpected external script');
  new vm.Script(script[2], {filename:'inline-' + i + '.js'});
}
new vm.Script(fs.readFileSync('sw.js','utf8'), {filename:'sw.js'});
assert.ok(fs.existsSync('.nojekyll'));
console.log('Static site configuration and ' + scripts.length + ' inline script syntax checks passed.');
