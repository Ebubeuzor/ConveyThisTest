import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';

const distDir = path.resolve('dist');
const chromePath =
  process.env.CHROME_PATH ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.js': 'application/javascript',
  '.css': 'text/css',
};

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url || '/', 'http://127.0.0.1').pathname;
  const reqPath = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.join(distDir, reqPath);
  if (!filePath.startsWith(distDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const url = `http://127.0.0.1:${port}/?utm_source=google&utm_medium=cpc&utm_campaign=shopify`;

const cdpPort = 9231;
const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  `--remote-debugging-port=${cdpPort}`,
  '--user-data-dir=/tmp/chrome-versalo-verify',
  '--window-size=390,844',
  url,
]);

let wsUrl = '';
for (let i = 0; i < 40; i++) {
  try {
    const resp = await fetch(`http://127.0.0.1:${cdpPort}/json`);
    const targets = await resp.json();
    const page = targets.find((t) => t.type === 'page');
    if (page?.webSocketDebuggerUrl) {
      wsUrl = page.webSocketDebuggerUrl;
      break;
    }
  } catch {}
  await new Promise((r) => setTimeout(r, 150));
}

if (!wsUrl) {
  chrome.kill();
  server.close();
  throw new Error('Could not connect to headless Chrome CDP');
}

const ws = new WebSocket(wsUrl);
await new Promise((resolve) => ws.addEventListener('open', resolve));

let idCounter = 1;
const pending = new Map();
ws.addEventListener('message', (evt) => {
  const msg = JSON.parse(evt.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
});

function cdp(method, params = {}) {
  const id = idCounter++;
  return new Promise((resolve) => {
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function evalJs(expression) {
  const res = await cdp('Runtime.evaluate', { expression, returnByValue: true });
  return res.result?.result?.value;
}

try {
  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await new Promise((r) => setTimeout(r, 300));

  const page = await evalJs(`(() => ({
    h1: document.querySelector('h1')?.textContent?.trim(),
    title: document.title,
    desc: document.querySelector('meta[name="description"]')?.content,
    ogTitle: document.querySelector('meta[property="og:title"]')?.content,
    ogDesc: document.querySelector('meta[property="og:description"]')?.content,
    ogImage: document.querySelector('meta[property="og:image"]')?.content,
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    benefitCount: document.querySelectorAll('.benefit-card').length,
    pricingText: document.querySelector('.pricing-card')?.innerText,
    utmSource: document.getElementById('utm_source')?.value,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth
  }))()`);

  assert.equal(page.h1, 'Sell in 30 languages by Friday');
  assert.ok(page.title.length > 0);
  assert.ok(page.desc.length > 0);
  assert.ok(page.ogTitle.length > 0);
  assert.ok(page.ogDesc.length > 0);
  assert.ok(page.ogImage.endsWith('/og-image.png'));
  assert.ok(page.canonical.startsWith('http'));
  assert.equal(page.benefitCount, 3);
  assert.ok(page.pricingText.includes('Starter'));
  assert.ok(page.pricingText.includes('$19/month'));
  assert.equal(page.utmSource, 'google');
  assert.ok(page.scrollWidth <= page.innerWidth, `Horizontal overflow: ${page.scrollWidth} > ${page.innerWidth}`);
  assert.ok(fs.existsSync(path.join(distDir, 'es', 'index.html')), 'Missing /es/ localized build');

  // Header globe language switcher check
  const switcherOptions = await evalJs(`Array.from(document.querySelectorAll('#lang-switcher option')).map(o => o.textContent.trim())`);
  assert.deepEqual(switcherOptions, ['English', 'Español', 'Français', 'Deutsch', '日本語', 'Português']);

  // Interactive language switcher + expandable +24 more check
  const switchedDomain = await evalJs(`(() => {
    document.querySelector('[data-lang="JA"]').click();
    return document.getElementById('preview-domain').textContent;
  })()`);
  assert.equal(switchedDomain, 'yourstore.com/ja-jp');

  const moreLangsCheck = await evalJs(`(() => {
    var btn = document.getElementById('more-langs-btn');
    var panel = document.getElementById('more-langs-panel');
    var initiallyHidden = panel.hidden;
    btn.click();
    return {
      initiallyHidden,
      openAfterClick: !panel.hidden,
      extraCount: panel.querySelectorAll('.extra-lang').length,
      btnText: btn.textContent.trim(),
      overflowAfterOpen: document.documentElement.scrollWidth > window.innerWidth
    };
  })()`);
  assert.equal(moreLangsCheck.initiallyHidden, true);
  assert.equal(moreLangsCheck.openAfterClick, true);
  assert.equal(moreLangsCheck.extraCount, 24);
  assert.equal(moreLangsCheck.btnText, 'Show less');
  assert.equal(moreLangsCheck.overflowAfterOpen, false);

  // Empty submit validation
  const emptyRes = await evalJs(`(() => {
    window.__noReloadMarker = true;
    document.querySelector('#signup-form button[type="submit"]').click();
    return {
      nameErr: document.getElementById('name-error').textContent,
      emailErr: document.getElementById('email-error').textContent,
      successHidden: document.getElementById('signup-success').hidden
    };
  })()`);
  assert.ok(emptyRes.nameErr.length > 0);
  assert.ok(emptyRes.emailErr.length > 0);
  assert.equal(emptyRes.successHidden, true);

  // Invalid email validation
  const invalidEmailRes = await evalJs(`(() => {
    var n = document.getElementById('name');
    var e = document.getElementById('email');
    n.value = 'Jane Merchant';
    n.dispatchEvent(new Event('input'));
    e.value = 'bad-email';
    e.dispatchEvent(new Event('input'));
    document.querySelector('#signup-form button[type="submit"]').click();
    return {
      nameErr: document.getElementById('name-error').textContent,
      emailErr: document.getElementById('email-error').textContent,
      successHidden: document.getElementById('signup-success').hidden
    };
  })()`);
  assert.equal(invalidEmailRes.nameErr, '');
  assert.ok(invalidEmailRes.emailErr.length > 0);
  assert.equal(invalidEmailRes.successHidden, true);

  // Valid submit + exact dataLayer push without reload
  const validRes = await evalJs(`(() => {
    var e = document.getElementById('email');
    e.value = 'jane@myshopify.com';
    e.dispatchEvent(new Event('input'));
    document.querySelector('#signup-form button[type="submit"]').click();
    return {
      successHidden: document.getElementById('signup-success').hidden,
      noReload: window.__noReloadMarker === true,
      dataLayer: window.dataLayer
    };
  })()`);
  assert.equal(validRes.successHidden, false);
  assert.equal(validRes.noReload, true);
  assert.deepEqual(validRes.dataLayer, [{ event: 'generate_lead', plan: 'starter' }]);

  console.log('All verification checks passed!');
} finally {
  ws.close();
  chrome.kill();
  server.close();
}
