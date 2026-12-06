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
    if (!value) { console.log(await evaluate("JSON.stringify({url:location.href,name:document.querySelector('[data-slide]:not([hidden])')?.dataset.name,events:window.swipeEvents})")); throw new Error(`Failed: ${name}`); }
  };
  await call('Page.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 1100, deviceScaleFactor: 1, mobile: true });
  await call('Emulation.setTouchEmulationEnabled', { enabled: true });
  await call('Page.navigate', { url: 'http://127.0.0.1:4321/' });
  for (let attempt = 0; attempt < 40; attempt++) {
    if (await evaluate("document.readyState === 'complete' && !!customElements.get('qualification-dictionary')")) break;
    await pause(250);
  }
  await evaluate("window.swipeEvents=[]; ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture','click'].forEach(type=>document.querySelector('.dictionary-stage').addEventListener(type,e=>window.swipeEvents.push({type,x:e.clientX,y:e.clientY,target:e.target.tagName,primary:e.isPrimary,button:e.button}),true))");
  const visibleName = () => evaluate("document.querySelector('[data-slide]:not([hidden])').dataset.name");
  const swipe = async (selector, direction, vertical = false) => {
    const point = await evaluate(`(()=>{const r=document.querySelector('[data-slide]:not([hidden]) ${selector}').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
    await call('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: point.x, y: point.y }] });
    for (const distance of [15, 35, 65]) {
      await call('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: point.x + (vertical ? 0 : distance * direction), y: point.y + (vertical ? -distance : 0) }] });
      await pause(30);
    }
    await call('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await pause(700);
  };
  await check('initial IT passport', "document.querySelector('[data-slide]:not([hidden])').dataset.name === 'ITパスポート'");
  await swipe('.dictionary-page nav a', -1);
  await check('right-page link swipe right-to-left advances', "location.pathname==='/' && document.querySelector('[data-slide]:not([hidden])').dataset.name.includes('SG')");
  await swipe('.dictionary-page nav a', 1);
  await check('right-page link swipe left-to-right returns', "location.pathname==='/' && document.querySelector('[data-slide]:not([hidden])').dataset.name==='ITパスポート'");
  await swipe('.dictionary-cover', -1);
  await check('cover right-to-left advances', "document.querySelector('[data-slide]:not([hidden])').dataset.name.includes('SG')");
  await swipe('.dictionary-cover', 1);
  await check('cover left-to-right returns', "document.querySelector('[data-slide]:not([hidden])').dataset.name==='ITパスポート'");
  await swipe('.dictionary-cta', -1);
  await check('CTA swipe advances without opening link', "location.pathname==='/' && document.querySelector('[data-slide]:not([hidden])').dataset.name.includes('SG')");
  await swipe('.dictionary-cta', 1);
  await check('CTA swipe returns without opening link', "location.pathname==='/' && document.querySelector('[data-slide]:not([hidden])').dataset.name==='ITパスポート'");
  for (const direction of [-1, 1]) {
    const point = await evaluate("(()=>{const r=document.querySelector('[data-slide]:not([hidden]) .dictionary-page nav a').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()");
    await call('Input.dispatchMouseEvent', { type: 'mousePressed', x: point.x, y: point.y, button: 'left', clickCount: 1 });
    for (const distance of [20, 45, 65]) await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: point.x + distance * direction, y: point.y, button: 'left', buttons: 1 });
    await call('Input.dispatchMouseEvent', { type: 'mouseReleased', x: point.x + 65 * direction, y: point.y, button: 'left', clickCount: 1 });
    await pause(700);
    await check(`mouse drag on link direction ${direction}`, direction < 0 ? "location.pathname==='/' && document.querySelector('[data-slide]:not([hidden])').dataset.name.includes('SG')" : "location.pathname==='/' && document.querySelector('[data-slide]:not([hidden])').dataset.name==='ITパスポート'");
  }
  await swipe('.dictionary-cover', -1, true);
  await check('vertical gesture does not turn a page', "document.querySelector('[data-slide]:not([hidden])').dataset.name==='ITパスポート'");
  await evaluate('window.scrollTo(0,0)');
  await pause(250);
  const point = await evaluate("(()=>{const r=document.querySelector('[data-slide]:not([hidden]) .dictionary-cta').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()");
  await call('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  await call('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await pause(1200);
  await check('ordinary CTA tap still opens guide', "location.pathname==='/method/itp-hub/'");
  console.log(JSON.stringify(results, null, 2));
} finally {
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/browser-swipe-checks.json`, JSON.stringify(results, null, 2) + '\n');
  if (socket?.readyState === WebSocket.OPEN) socket.close();
  browser.kill();
}
