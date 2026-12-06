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
  const navigate = async (path) => {
    await call('Page.navigate', { url: 'http://127.0.0.1:4321' + path });
    for (let i=0;i<80;i++) {
      if (await evaluate("document.readyState==='complete'")) break;
      await pause(100);
    }
    await pause(350);
  };
  const searchReady = async () => {
    for(let i=0;i<100;i++) {
      if (await evaluate("!!document.querySelector('.search-status') && !document.querySelector('.search-status').textContent.includes('検索しています')")) break;
      await pause(100);
    }
  };
  const screenshot = async (name) => {
    const { data } = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await writeFile(`${folder}/${name}.png`, Buffer.from(data,'base64'));
  };
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await navigate('/');
  await evaluate("localStorage.theme='light';document.documentElement.classList.remove('dark')");
  await check('TOP search before category menu', "document.querySelector('.home-search').getBoundingClientRect().right <= document.querySelector('.home-nav').getBoundingClientRect().left");
  await screenshot('search-home-desktop');
  await evaluate("const f=document.querySelector('header form');f.querySelector('input').value='ITパスポート';f.requestSubmit()");
  await pause(1800); await searchReady();
  await check('menu GET search opens results', "location.pathname==='/search/' && new URL(location.href).searchParams.get('q')==='ITパスポート' && document.querySelectorAll('.search-results li').length>0");
  await check('query is restored from URL', "document.querySelector('#article-query').value==='ITパスポート'");
  await check('search page noindex', "document.querySelector('meta[name=robots]').content.includes('noindex')");
  await check('search results are real article links', "Array.from(document.querySelectorAll('.search-results a')).every(a=>a.pathname.startsWith('/') && !a.pathname.includes('undefined'))");
  await screenshot('search-results-desktop');
  await evaluate("const f=document.querySelector('article-search form');f.querySelector('input').value='ＩＴパスポート';f.requestSubmit()");
  await searchReady();
  await check('fullwidth text normalization', "document.querySelectorAll('.search-results li').length>0");
  await evaluate("const f=document.querySelector('article-search form');f.querySelector('input').value='ITパスポート シラバス';f.requestSubmit()");
  await searchReady();
  await check('multiple search words', "document.querySelectorAll('.search-results li').length>0");
  await evaluate("const f=document.querySelector('article-search form');f.querySelector('input').value='zzzz不存在xyz';f.requestSubmit()");
  await searchReady();
  await check('no results message', "document.querySelector('.search-status').textContent.includes('見つかりません') && document.querySelectorAll('.search-results li').length===0");
  const corpus = await evaluate("fetch('/search-index.json').then(r=>r.json())");
  results.push({ name: 'index has article bodies', pass: corpus.every(e=>e.text.length>0), count:corpus.length });
  await check('hidden editorial comments excluded', "fetch('/search-index.json').then(r=>r.text()).then(t=>!t.includes('LEARNER_NOTE') && !t.includes('[!forAI]'))");
  let bodyMatch;
  for(const entry of corpus) {
    const meta=[entry.title,entry.excerpt,entry.category,...entry.tags].join(' ');
    const phrases=entry.text.match(/[一-龠ぁ-んァ-ヶ]{6,9}/g)||[];
    const term=phrases.find(t=>!meta.includes(t) && corpus.filter(e=>e.text.includes(t)).length<=5);
    if(term){bodyMatch={term,url:entry.url};break;}
  }
  if(!bodyMatch) throw new Error('No body-only test phrase');
  await evaluate(`const f=document.querySelector('article-search form');f.querySelector('input').value=${JSON.stringify(bodyMatch.term)};f.requestSubmit()`);
  await searchReady();
  await check('body-only word finds article', `Array.from(document.querySelectorAll('.search-results a')).some(a=>a.getAttribute('href')===${JSON.stringify(bodyMatch.url)})`);
  await evaluate("const f=document.querySelector('article-search form');f.querySelector('input').value='<img src=x onerror=alert(1)>';f.requestSubmit()");
  await searchReady();
  await check('search input rendered safely as text', "!document.querySelector('article-search img') && document.querySelector('.search-status').textContent.includes('<img')");
  await evaluate("const f=document.querySelector('article-search form');f.querySelector('input').value='ITパスポート';f.requestSubmit()");
  await searchReady();
  await evaluate("document.querySelector('.search-results a').click()");
  await pause(1200);
  await check('result opens article and shared header search exists', "location.pathname!=='/search/' && !!document.querySelector('header form[role=search]')");
  await check('article search left of categories', "document.querySelector('.header-article-search').getBoundingClientRect().right <= document.querySelector('header nav > ul').getBoundingClientRect().left");
  await screenshot('search-article-desktop');
  for(const width of [320,390,720,768,1024]) {
    await call('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<768});
    await navigate('/');
    await check(`home search fits ${width}px`, 'document.documentElement.scrollWidth <= innerWidth');
    if(width===390)await screenshot('search-home-mobile-390');
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:1000,deviceScaleFactor:1,mobile:true});
  await navigate('/search/?q=DS%E6%A4%9C%E5%AE%9A'); await searchReady();
  await check('direct search URL and mobile layout', "document.querySelector('#article-query').value==='DS検定' && document.querySelectorAll('.search-results li').length>0 && document.documentElement.scrollWidth<=innerWidth");
  await screenshot('search-results-mobile-390');
  await evaluate("document.querySelector('[data-aw-toggle-menu]').click()");
  await check('article menu exposes search on mobile', "document.querySelector('.header-article-search input').getBoundingClientRect().width>0");
  await screenshot('search-menu-mobile-390');
  await evaluate("document.querySelector('[data-aw-toggle-menu]').click();document.documentElement.classList.add('dark')");
  await screenshot('search-results-mobile-dark');
  await call('Network.enable');
  await call('Network.setBlockedURLs',{urls:['*search-index.json*']});
  await navigate('/search/?q=G%E6%A4%9C%E5%AE%9A'); await searchReady();
  await check('failed load has retry', "!document.querySelector('.search-retry').hidden");
  await call('Network.setBlockedURLs',{urls:[]});
  await evaluate("document.querySelector('.search-retry').click()"); await searchReady();
  await check('retry restores results', "document.querySelectorAll('.search-results li').length>0 && document.querySelector('.search-retry').hidden");
  console.log(JSON.stringify(results,null,2));
} finally {
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/browser-search-checks.json`, JSON.stringify(results, null, 2) + '\n');
  if (socket?.readyState === WebSocket.OPEN) socket.close();
  browser.kill();
}
