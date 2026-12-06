import { spawn } from 'node:child_process';
import { writeFile, mkdir, mkdtemp } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
const profile = await mkdtemp(join(tmpdir(), 'syllabus-browser-'));

const folder = resolve('.workspace/design/top-dictionary-2026-11-14/production');
await mkdir(folder,{recursive:true});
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
  const origin='https://syllabushack.com';
  const navigate=async(path)=>{
    await call('Page.navigate',{url:origin+path});
    for(let i=0;i<100;i++){if(await evaluate("document.readyState!=='loading' && !!document.querySelector('main')"))break;await pause(100);}
    await pause(700);
  };
  const waitFor=async(selector)=>{for(let i=0;i<100;i++){if(await evaluate(`!!document.querySelector(${JSON.stringify(selector)})`))return;await pause(100);}throw new Error('Missing '+selector);};
  const screenshot=async(name)=>{const {data}=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await writeFile(`${folder}/${name}.png`,Buffer.from(data,'base64'));};
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1050,deviceScaleFactor:1,mobile:false});
  await navigate('/');await waitFor('qualification-dictionary');
  await evaluate("localStorage.theme='light';document.documentElement.classList.remove('dark')");
  await check('production homepage replaced', "location.hostname==='syllabushack.com' && document.querySelector('#home-title').textContent.includes('次の学びを')");
  await check('five qualification categories', "document.querySelectorAll('[data-group-select]').length===5");
  await check('header article search live', "!!document.querySelector('header form[role=search] input[name=q]')");
  await check('new styles and scripts served', "Promise.all(Array.from(document.querySelectorAll('script[src],link[rel=stylesheet]')).map(e=>e.src||e.href).filter(u=>u.startsWith(location.origin)&&u.includes('/_astro/')).map(u=>fetch(u,{cache:'no-store'}).then(r=>r.ok))).then(a=>a.length>0&&a.every(Boolean))");
  await screenshot('homepage-desktop');
  await evaluate("document.querySelector('[data-group-select=\"ai-data\"]').click()");await pause(700);
  await check('category selection live', "document.querySelector('[data-slide]:not([hidden])').dataset.name==='G検定'");
  await evaluate("document.querySelector('.turn-arrow[data-direction=\"1\"]').click()");await pause(700);
  await check('qualification carousel advances', "document.querySelector('[data-slide]:not([hidden])').dataset.name==='生成AIパスポート'");
  await check('footer qualification previews limited to five', "Array.from(document.querySelectorAll('footer ul')).filter(ul=>Array.from(ul.querySelectorAll('a')).some(a=>a.textContent.trim()==='他のも見る')).length===5 && Array.from(document.querySelectorAll('footer ul')).filter(ul=>Array.from(ul.querySelectorAll('a')).some(a=>a.textContent.trim()==='他のも見る')).every(ul=>ul.querySelectorAll('a').length<=6)");
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:1000,deviceScaleFactor:1,mobile:true});
  await call('Emulation.setTouchEmulationEnabled',{enabled:true});
  await evaluate("document.querySelector('[data-group-select=ipa]').click();window.scrollTo(0,0)");await pause(700);
  const swipe=async(direction)=>{
    const p=await evaluate("(()=>{const r=document.querySelector('[data-slide]:not([hidden]) .dictionary-page nav a').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}})()");
    await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[p]});
    for(const d of [15,35,65]){await call('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:p.x+d*direction,y:p.y}]});await pause(30);}
    await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await pause(700);
  };
  await swipe(-1);
  await check('production right-to-left touch swipe', "document.querySelector('[data-slide]:not([hidden])').dataset.name.includes('SG')");
  await swipe(1);
  await check('production left-to-right touch swipe', "document.querySelector('[data-slide]:not([hidden])').dataset.name==='ITパスポート'");
  await check('production homepage mobile fits', 'document.documentElement.scrollWidth<=innerWidth');
  await screenshot('homepage-mobile');
  await evaluate("const f=document.querySelector('header form');f.querySelector('input').value='ITパスポート';f.requestSubmit()");await pause(1800);await waitFor('.search-results a');
  await check('production article search works', "location.pathname==='/search/' && document.querySelector('.search-status').textContent.includes('検索結果')");
  await check('production search noindex', "document.querySelector('meta[name=robots]').content.includes('noindex')");
  await check('published search index has text and no hidden notes', "fetch('/search-index.json',{cache:'no-store'}).then(r=>r.json()).then(a=>a.length>=200&&a.every(e=>e.text.length>0&&!e.text.includes('LEARNER_NOTE')&&!e.text.includes('[!forAI]')))");
  await screenshot('search-mobile');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1050,deviceScaleFactor:1,mobile:false});
  await navigate('/about/');
  await check('production About redesign', "!!document.querySelector('.about-book') && document.querySelector('.about-lead').textContent.includes('試験合格のその先へ')");
  await check('production common paper theme', "getComputedStyle(document.body).backgroundColor==='rgb(252, 251, 247)'");
  await screenshot('about-desktop');
  await navigate('/method/notebooklm-ip-study-hack/');await waitFor('.copy-code-btn');
  await check('production reading design and breadcrumbs', "!!document.querySelector('.post-breadcrumb')&&getComputedStyle(document.querySelector('.post-title')).fontFamily.includes('Yu Mincho')");
  await check('production code copy always visible', "getComputedStyle(document.querySelector('.copy-code-btn')).opacity==='1'");
  await evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.copiedText=text}}});document.querySelector('.copy-code-btn').click()");await pause(100);
  await check('production copy passes exact code text', "window.copiedText===document.querySelector('.code-block-wrapper pre code').textContent && document.querySelector('.copy-code-btn').textContent==='コピーしました'");
  await check('production quote design', "getComputedStyle(document.querySelector('.post-body blockquote')).borderLeftWidth==='3px'");
  await evaluate("const r=document.querySelector('.code-block-wrapper').getBoundingClientRect();window.scrollTo({top:scrollY+r.top-150,behavior:'instant'})");
  await screenshot('article-code-desktop');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:1000,deviceScaleFactor:1,mobile:true});
  await evaluate("document.querySelector('[data-aw-toggle-menu]').click();document.querySelector('.header-article-search input').click()");
  await check('production mobile menu search stays open', "!document.querySelector('#header nav').classList.contains('hidden')");
  await evaluate("const f=document.querySelector('header form');f.querySelector('input').value='NotebookLM';f.requestSubmit()");await pause(1800);await waitFor('.search-results a');
  await evaluate("Array.from(document.querySelectorAll('.search-results a')).find(a=>a.pathname==='/method/notebooklm-ip-study-hack/').click()");await pause(1200);await waitFor('.copy-code-btn');
  await check('production copy survives Astro page navigation', "document.querySelectorAll('.copy-code-btn').length===document.querySelectorAll('.post-body pre code').length && !document.querySelector('.code-block-wrapper .code-block-wrapper')");
  await evaluate("document.documentElement.classList.add('dark')");
  await check('production dark theme', "getComputedStyle(document.body).backgroundColor==='rgb(24, 35, 42)'");
  await navigate('/certifications/#ipa');
  await check('production qualification category destination', "!!document.getElementById('ipa')&&document.querySelectorAll('#ipa .qualification-link').length===15");
  await navigate('/course/ip/01-business-basics/');await waitFor('.copy-code-btn');
  await check('production course copy buttons', "document.querySelectorAll('.copy-code-btn').length>0 && document.querySelectorAll('.copy-code-btn').length===document.querySelectorAll('.prose pre code').length");
  console.log(JSON.stringify({passed:results.every(r=>r.pass),checks:results.length,results},null,2));
} finally {
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/production-checks.json`, JSON.stringify(results, null, 2) + '\n');
  if (socket?.readyState === WebSocket.OPEN) socket.close();
  browser.kill();
}
