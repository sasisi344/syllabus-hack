import { spawn } from 'node:child_process';
import { writeFile, mkdir, mkdtemp, readFile } from 'node:fs/promises';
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
  if(process.argv.includes('--anchors')) {
    await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1050,deviceScaleFactor:1,mobile:false});
    await call('Page.navigate',{url:'http://127.0.0.1:4321/method/notebooklm-ip-study-hack/'});
    for(let i=0;i<80;i++){if(await evaluate("!!document.querySelector('.article-toc a')"))break;await pause(100);}
    await evaluate("localStorage.theme='light';document.documentElement.classList.remove('dark');document.querySelector('.article-toc a').click()");
    await pause(1200);
    const expression = "(()=>{const href=document.querySelector('.article-toc a').getAttribute('href');const target=document.getElementById(decodeURIComponent(href.slice(1)));return target.getBoundingClientRect().top>=document.querySelector('#header').getBoundingClientRect().bottom})()";
    await check('desktop TOC target below sticky header',expression);
    const shot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    await writeFile(`${folder}/unified-article-body-desktop.png`,Buffer.from(shot.data,'base64'));
    await call('Emulation.setDeviceMetricsOverride',{width:390,height:1000,deviceScaleFactor:1,mobile:true});
    await evaluate("window.scrollTo(0,0);document.querySelector('.article-toc a').click()");
    await pause(1200);
    await check('mobile TOC target below sticky header',expression);
    console.log(JSON.stringify(results,null,2));
  } else {

  const navigate = async (path) => {
    await call('Page.navigate', { url: 'http://127.0.0.1:4321' + path });
    for(let i=0;i<80;i++) { if(await evaluate("document.readyState!=='loading' && !!document.querySelector('main')"))break; await pause(100); }
    await pause(550);
  };
  const screenshot = async (name) => {
    const { data } = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await writeFile(`${folder}/${name}.png`,Buffer.from(data,'base64'));
  };
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1050,deviceScaleFactor:1,mobile:false});
  await navigate('/about/');
  await evaluate("localStorage.theme='light';document.documentElement.classList.remove('dark')");
  await check('shared paper background', "getComputedStyle(document.body).backgroundColor==='rgb(252, 251, 247)'");
  await check('shared Japanese wordmark', "document.querySelector('.site-wordmark').textContent.includes('シラバスハック')");
  await check('About editorial heading', "getComputedStyle(document.querySelector('h1')).fontFamily.includes('Yu Mincho')");
  await check('About contains actual profile and status', "document.body.textContent.includes('40代後半') && document.body.textContent.includes('未受験') && !!document.querySelector('img[alt=sasisi344]')");
  await check('About no travel stock photo', "!Array.from(document.images).some(i=>i.src.includes('unsplash'))");
  await screenshot('unified-about-desktop');
  await navigate('/method/notebooklm-ip-study-hack/');
  await check('article editorial title and reading body', "!!document.querySelector('.post-title') && getComputedStyle(document.querySelector('.post-title')).fontFamily.includes('Yu Mincho') && parseFloat(getComputedStyle(document.querySelector('.post-body')).lineHeight)>=30");
  await check('article breadcrumbs and TOC preserved', "!!document.querySelector('.post-breadcrumb') && !!document.querySelector('nav[aria-label=目次] a')");
  await check('article has no dictionary carousel', "!document.querySelector('qualification-dictionary')");
  await check('BlogPosting SEO data retained', "Array.from(document.querySelectorAll('script[type=\"application/ld+json\"]')).some(s=>s.textContent.includes('BlogPosting'))");
  const previousArticleHtml = await readFile(`${folder}/article-before-unified.html`,'utf8');
  const bodyComparison = await evaluate(`(()=>{const old=new DOMParser().parseFromString(${JSON.stringify(previousArticleHtml)},'text/html').querySelector('article .prose');const current=document.querySelector('.post-body').cloneNode(true);current.querySelectorAll('.copy-code-btn').forEach(b=>b.remove());const clean=(e)=>e.textContent.split('').filter(c=>c.trim()).join('');const x=clean(old),y=clean(current);let i=0;while(i<x.length&&x[i]===y[i])i++;return {equal:x===y,before:x.slice(i,i+160),after:y.slice(i,i+160),oldLength:x.length,newLength:y.length}})()`);
  results.push({name:'article body text unchanged from previous build',pass:bodyComparison.equal});
  if(!bodyComparison.equal)throw new Error(JSON.stringify(bodyComparison));
  await screenshot('unified-article-desktop');
  await evaluate("document.querySelector('.post-body h2')?.scrollIntoView({block:'start'})");
  await pause(1000);
  await screenshot('unified-article-body-desktop');
  const pages=[['/about/','about'],['/method/advanced-ipa-hub/','article-table'],['/blog/','blog'],['/certifications/','certifications'],['/contact/','contact'],['/terms/','terms'],['/privacy/','privacy'],['/search/?q=ITパスポート','search'],['/course/','courses'],['/course/ip/','course-ip'],['/app/it-passport-quiz/','quiz']];
  for(const [path,name] of pages) {
    await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1050,deviceScaleFactor:1,mobile:false});
    await navigate(path);
    await check(`${name} desktop no horizontal overflow`, 'document.documentElement.scrollWidth <= innerWidth');
    await check(`${name} shared header`, "!!document.querySelector('.site-wordmark') && !!document.querySelector('header form[role=search]')");
    if(['blog','certifications','contact'].includes(name))await screenshot(`unified-${name}-desktop`);
    await call('Emulation.setDeviceMetricsOverride',{width:390,height:1000,deviceScaleFactor:1,mobile:true});
    await evaluate('window.scrollTo(0,0)'); await pause(120);
    await check(`${name} mobile no horizontal overflow`, 'document.documentElement.scrollWidth <= innerWidth');
    if(['about','article-table','certifications','terms','quiz'].includes(name))await screenshot(`unified-${name}-mobile`);
  }
  await navigate('/about/');
  await evaluate("document.querySelector('[data-aw-toggle-menu]').click()");
  await evaluate("document.querySelector('.header-article-search input').click()");
  await check('mobile menu stays open when search field clicked', "!document.querySelector('#header nav').classList.contains('hidden') && document.querySelector('.header-article-search input').getBoundingClientRect().width>0");
  await evaluate("const f=document.querySelector('header form');f.querySelector('input').value='G検定';f.requestSubmit()");
  await pause(1800);
  await check('mobile header search still works', "location.pathname==='/search/' && new URL(location.href).searchParams.get('q')==='G検定' && document.querySelectorAll('.search-results li').length>0");
  await navigate('/method/notebooklm-ip-study-hack/');
  await evaluate("localStorage.theme='dark';document.documentElement.classList.add('dark')");
  await check('dark paper background', "getComputedStyle(document.body).backgroundColor==='rgb(24, 35, 42)'");
  await check('dark article title contrast', "getComputedStyle(document.querySelector('.post-title')).color==='rgb(241, 238, 230)'");
  await screenshot('unified-article-dark-mobile');
  await navigate('/about/'); await screenshot('unified-about-dark-mobile');
  await call('Emulation.setDeviceMetricsOverride',{width:320,height:1000,deviceScaleFactor:1,mobile:true});
  await check('About fits 320px', 'document.documentElement.scrollWidth <= innerWidth');
  await navigate('/method/advanced-ipa-hub/');
  await check('article with tables fits 320px', 'document.documentElement.scrollWidth <= innerWidth');
  await navigate('/');
  await check('homepage dictionary retained', "!!document.querySelector('qualification-dictionary') && document.querySelector('#home-title').textContent.includes('次の学びを')");
  console.log(JSON.stringify(results,null,2));
  }
} finally {
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/${process.argv.includes('--anchors') ? 'browser-anchor-checks.json' : 'browser-unified-design-checks.json'}`, JSON.stringify(results, null, 2) + '\n');
  if (socket?.readyState === WebSocket.OPEN) socket.close();
  browser.kill();
}
