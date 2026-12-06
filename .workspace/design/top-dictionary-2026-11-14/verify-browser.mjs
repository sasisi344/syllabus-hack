import { spawn } from 'node:child_process';
import { writeFile, mkdir, mkdtemp } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
const profile = await mkdtemp(join(tmpdir(), 'syllabus-browser-'));

const folder = resolve('.workspace/design/top-dictionary-2026-11-14');
const browser = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank',
], { windowsHide: true });
let socket;
const results = [];
try {
  const endpoint = await new Promise((resolveEndpoint, reject) => {
    let output = '';
    const timer = setTimeout(() => reject(new Error('Chrome startup timeout')), 20000);
    browser.on('error', reject);
    browser.stderr.on('data', (chunk) => {
      output += chunk;
      const match = output.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) { clearTimeout(timer); resolveEndpoint(match[1]); }
    });
    browser.on('exit', (code) => reject(new Error(`Chrome exited: ${code}`)));
  });
  socket = new WebSocket(endpoint);
  await new Promise((done, reject) => { socket.onopen = done; socket.onerror = reject; });
  let serial = 0;
  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (waiting.has(message.id)) {
      const { done, reject } = waiting.get(message.id);
      waiting.delete(message.id);
      if (message.error) reject(new Error(message.error.message)); else done(message.result);
    }
  };
  const send = (method, params = {}, sessionId) => new Promise((done, reject) => {
    const id = ++serial; waiting.set(id, { done, reject });
    socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
  });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const call = (method, params) => send(method, params, sessionId);
  const evaluate = async (expression) => {
    const response = await call('Runtime.evaluate', { expression: `(() => { return eval(${JSON.stringify(expression)}); })()`, returnByValue: true, awaitPromise: true });
    if (response.exceptionDetails) throw new Error(JSON.stringify(response.exceptionDetails));
    return response.result.value;
  };
  const pause = (ms) => new Promise((done) => setTimeout(done, ms));
  const check = async (name, expression) => {
    const value = await evaluate(expression);
    results.push({ name, pass: Boolean(value), value });
    if (!value) throw new Error(`Failed: ${name}`);
  };
  await call('Page.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1100, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url: 'http://127.0.0.1:4321/' });
  for (let attempt = 0; attempt < 40; attempt++) {
    if (await evaluate("document.readyState === 'complete' && !!customElements.get('qualification-dictionary')")) break;
    await pause(250);
  }
  await evaluate("localStorage.theme = 'light'; document.documentElement.classList.remove('dark')");
  await check('initial IT passport', "document.querySelector('[data-slide]:not([hidden])')?.dataset.name === 'ITパスポート'");
  await check('no automatic page scroll', 'scrollY === 0');
  await check('five broad categories', "document.querySelectorAll('[data-group-select]').length === 5");
  await check('IPA individual exams available', "document.querySelectorAll('[data-slide][data-group=ipa]').length === 15");
  await check('desktop no overflow', 'document.documentElement.scrollWidth <= innerWidth');
  const screenshot = async (name) => {
    await evaluate('document.activeElement?.blur()');
    const { data } = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await writeFile(`${folder}/${name}.png`, Buffer.from(data, 'base64'));
  };
  await screenshot('refined-desktop-1440');
  await evaluate("document.querySelector('.turn-arrow[data-direction=\"1\"]').click()");
  await check('next stays in IPA and selects SG', "document.querySelector('[data-slide]:not([hidden])').dataset.name.includes('SG')");
  await check('page flip starts', "document.querySelector('.flip-layer').classList.contains('is-turning')");
  await pause(700);
  await check('page flip finishes', "!document.querySelector('.flip-layer').classList.contains('is-turning')");
  await evaluate("document.querySelector('[data-group-select=\"ai-data\"]').click()");
  await check('AI starts at G検定', "document.querySelector('[data-slide]:not([hidden])').dataset.name === 'G検定'");
  await check('only AI dots visible', "Array.from(document.querySelectorAll('.dictionary-dots button:not([hidden])')).every(b=>b.dataset.group==='ai-data') && document.querySelectorAll('.dictionary-dots button:not([hidden])').length===3");
  await check('only AI options enabled', "Array.from(document.querySelector('qualification-dictionary select').options).filter(o=>!o.disabled).length===3");
  await check('AI category more destination', "document.querySelector('[data-group-more]').getAttribute('href').endsWith('/certifications/#ai-data')");
  await evaluate("document.querySelector('qualification-dictionary').focus()");
  await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 });
  await call('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 });
  await check('keyboard selects next AI qualification', "document.querySelector('[data-slide]:not([hidden])').dataset.name === '生成AIパスポート'");
  await evaluate("document.querySelector('[data-group-select=business]').click(); const s=document.querySelector('qualification-dictionary select'); s.value=String(Array.from(document.querySelectorAll('[data-slide]')).findIndex(x=>x.dataset.name==='MOS')); s.dispatchEvent(new Event('change'))");
  await check('specific qualification selection updates CTA', "document.querySelector('[data-slide]:not([hidden]) .dictionary-cta').getAttribute('href') === '/method/mos-hub/'");
  await evaluate("document.querySelector('[data-group-select=ipa]').click(); const s=document.querySelector('qualification-dictionary select'); s.value=String(Array.from(document.querySelectorAll('[data-slide]')).findIndex(x=>x.dataset.name.includes('（NW）'))); s.dispatchEvent(new Event('change'))");
  await check('IPA specific section href intact', "document.querySelector('[data-slide]:not([hidden]) .dictionary-cta').getAttribute('href') === '/method/advanced-ipa-hub/#ネットワークスペシャリスト試験'");
  await evaluate("document.querySelector('[data-group-select=\"ai-data\"]').click(); const s=document.querySelector('qualification-dictionary select'); s.value=String(Array.from(document.querySelectorAll('[data-slide]')).findIndex(x=>x.dataset.name==='DS検定')); s.dispatchEvent(new Event('change')); document.querySelector('.turn-arrow[data-direction=\"1\"]').click()");
  await check('last AI wraps within AI', "document.querySelector('[data-slide]:not([hidden])').dataset.name === 'G検定'");
  await check('footer five qualification groups limited to five plus more', "Array.from(document.querySelectorAll('footer ul')).filter(ul=>Array.from(ul.querySelectorAll('a')).some(a=>a.textContent.trim()==='他のも見る')).length===5 && Array.from(document.querySelectorAll('footer ul')).filter(ul=>Array.from(ul.querySelectorAll('a')).some(a=>a.textContent.trim()==='他のも見る')).every(ul=>ul.querySelectorAll('a').length<=6)");
  await check('homepage index limited to five plus more', "Array.from(document.querySelectorAll('.home-index-group ul')).every(ul=>ul.querySelectorAll('a').length<=6 && ul.lastElementChild.textContent.includes('他のも見る'))");
  await evaluate("document.querySelector('[data-group-more]').click()");
  await pause(1500);
  await check('more opens category anchor', "location.pathname==='/certifications/' && location.hash==='#ai-data' && !!document.getElementById('ai-data')");
  await evaluate("document.querySelector('header a').click()");
  await pause(1500);
  await check('Astro return restores carousel', "!!document.querySelector('qualification-dictionary')");
  await evaluate("document.querySelector('[data-group-select=\"ai-data\"]').click()");
  await check('carousel works after Astro navigation', "document.querySelector('[data-slide]:not([hidden])').dataset.name==='G検定'");
  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await evaluate("document.querySelector('[data-group-select=ipa]').click()");
  await check('reduced motion avoids flip', "!document.querySelector('.flip-layer').classList.contains('is-turning')");
  await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 1100, deviceScaleFactor: 1, mobile: true });
  await call('Emulation.setTouchEmulationEnabled', { enabled: true });
  await evaluate('window.scrollTo(0,0)');
  await pause(300);
  await check('mobile no overflow', 'document.documentElement.scrollWidth <= innerWidth');
  await screenshot('refined-mobile-390');
  const point = await evaluate("(()=>{const r=document.querySelector('[data-slide]:not([hidden]) .dictionary-cover').getBoundingClientRect();return {x:r.right-15,y:r.top+r.height/2}})()");
  await call('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: point.x, y: point.y }] });
  await call('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: point.x - 35, y: point.y }] });
  await call('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: point.x - 80, y: point.y }] });
  await call('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await pause(150);
  await check('touch swipe stays inside IPA', "document.querySelector('[data-slide]:not([hidden])').dataset.name.includes('SG')");
  await call('Emulation.setDeviceMetricsOverride', { width: 320, height: 1100, deviceScaleFactor: 1, mobile: true });
  await evaluate("const s=document.querySelector('qualification-dictionary select');s.value=String(Array.from(document.querySelectorAll('[data-slide]')).findIndex(x=>x.dataset.name.includes('プロフェッショナル')));s.dispatchEvent(new Event('change'));window.scrollTo(0,0)");
  await check('long IPA name fits narrow viewport', 'document.documentElement.scrollWidth <= innerWidth');
  await screenshot('refined-mobile-320-long-name');
  await evaluate("document.documentElement.classList.add('dark')");
  await screenshot('refined-mobile-dark-320');
  console.log(JSON.stringify(results, null, 2));
} finally {
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/browser-refinement-checks.json`, JSON.stringify(results, null, 2) + '\n');
  if (socket?.readyState === WebSocket.OPEN) socket.close();
  browser.kill();
}
