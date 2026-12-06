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
  const navigate=async(path)=>{
    await call('Page.navigate',{url:'http://127.0.0.1:4321'+path});
    for(let i=0;i<80;i++){if(await evaluate("document.readyState!=='loading' && !!document.querySelector('main')"))break;await pause(100);}
    await pause(450);
  };
  const screenshot=async(name)=>{const {data}=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await writeFile(`${folder}/${name}.png`,Buffer.from(data,'base64'));};
  const installClipboard=()=>evaluate("window.copiedText=undefined;window.copyCalls=0;Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.copiedText=text;window.copyCalls++}}})");
  const scrollToBlock=()=>evaluate("const r=document.querySelector('.code-block-wrapper').getBoundingClientRect();window.scrollTo({top:scrollY+r.top-150,behavior:'instant'})");
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1050,deviceScaleFactor:1,mobile:false});
  await navigate('/method/notebooklm-ip-study-hack/');
  await evaluate("localStorage.theme='light';document.documentElement.classList.remove('dark')");
  await check('one button for each article code block', "document.querySelectorAll('.post-body pre code').length>0 && document.querySelectorAll('.post-body pre code').length===document.querySelectorAll('.post-body .copy-code-btn').length");
  await check('copy button always visible', "(()=>{const s=getComputedStyle(document.querySelector('.copy-code-btn'));return s.opacity==='1'&&s.visibility==='visible'&&s.display!=='none'})()");
  await installClipboard();
  await evaluate("document.querySelector('.copy-code-btn').focus();document.querySelector('.copy-code-btn').click()");
  await pause(100);
  await check('copy preserves code text and line breaks', "window.copiedText===document.querySelector('.code-block-wrapper pre code').textContent && window.copiedText.includes(String.fromCharCode(10))");
  await check('copy success feedback', "document.querySelector('.copy-code-btn').textContent==='コピーしました' && document.querySelector('.code-block-toolbar [role=status]').textContent.includes('コピーしました')");
  await check('focus retained after copy', "document.activeElement===document.querySelector('.copy-code-btn')");
  await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:String.fromCharCode(13)});
  await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
  await pause(100);
  await check('keyboard Enter copies', 'window.copyCalls===2');
  await pause(2600);
  await check('copy label resets', "document.querySelector('.copy-code-btn').textContent==='コピー'");
  await scrollToBlock();await pause(100);await screenshot('code-block-desktop');
  await evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new Error('blocked')}}});document.execCommand=()=>{window.fallbackText=document.activeElement.value;return true};document.querySelector('.copy-code-btn').click()");
  await pause(100);
  await check('selection fallback copies exact source', "window.fallbackText===document.querySelector('.code-block-wrapper pre code').textContent && document.querySelector('.copy-code-btn').textContent==='コピーしました'");
  await check('temporary textarea removed', "!document.querySelector('textarea[readonly]')");
  await evaluate("document.execCommand=()=>false;document.querySelector('.copy-code-btn').click()");await pause(100);
  await check('copy failure offers retry and instruction', "document.querySelector('.copy-code-btn').textContent==='再試行' && document.querySelector('.code-block-toolbar [role=status]').textContent.includes('コードを選択')");
  await check('quote uses paper background and green rule', "(()=>{const q=document.querySelector('.post-body blockquote'),s=getComputedStyle(q);return s.backgroundColor==='rgb(245, 242, 233)' && s.borderLeftWidth==='3px' && s.fontStyle==='normal'})()");
  await check('quote has no automatic quotation marks', "getComputedStyle(document.querySelector('.post-body blockquote p'),'::before').content==='none'");
  await evaluate("const r=document.querySelector('.post-body blockquote').getBoundingClientRect();window.scrollTo({top:scrollY+r.top-150,behavior:'instant'})");await screenshot('quote-block-desktop');
  for(const width of [390,320]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:true});
    await scrollToBlock();await pause(100);
    await check(`code block fits ${width}px`, 'document.documentElement.scrollWidth<=innerWidth');
    await check(`copy visible without hover at ${width}px`, "getComputedStyle(document.querySelector('.copy-code-btn')).opacity==='1' && document.querySelector('.copy-code-btn').getBoundingClientRect().width>=76");
    if(width===390)await screenshot('code-block-mobile');
  }
  await evaluate("document.documentElement.classList.add('dark')");
  await check('dark code surface and readable button', "getComputedStyle(document.querySelector('.code-block-wrapper pre')).backgroundColor==='rgb(31, 48, 61)' && getComputedStyle(document.querySelector('.copy-code-btn')).color==='rgb(255, 255, 255)'");
  await screenshot('code-block-dark-mobile');
  await check('dark quote uses matching paper', "getComputedStyle(document.querySelector('.post-body blockquote')).backgroundColor==='rgb(33, 48, 54)'");
  await evaluate("const f=document.querySelector('header form');f.querySelector('input').value='NotebookLM';f.requestSubmit()");
  await pause(1600);
  await evaluate("Array.from(document.querySelectorAll('.search-results a')).find(a=>a.pathname==='/method/notebooklm-ip-study-hack/').click()");
  await pause(1000);
  await check('copy toolbar initializes after Astro navigation', "document.querySelectorAll('.copy-code-btn').length>0 && document.querySelectorAll('.code-block-wrapper .code-block-wrapper').length===0");
  await installClipboard();await evaluate("document.querySelector('.copy-code-btn').click()");await pause(100);
  await check('copy works after Astro navigation', "window.copiedText===document.querySelector('.code-block-wrapper pre code').textContent");
  await evaluate("document.dispatchEvent(new Event('astro:page-load'));document.dispatchEvent(new Event('astro:page-load'))");
  await check('reinitialization never duplicates buttons', "document.querySelectorAll('.copy-code-btn').length===document.querySelectorAll('.post-body pre code').length && !document.querySelector('.code-block-wrapper .code-block-wrapper')");
  await navigate('/course/ip/');
  const chapters=await evaluate("Array.from(document.querySelectorAll('main a')).map(a=>a.pathname).filter((p,i,a)=>p.startsWith('/course/ip/') && p!=='/course/ip/' && a.indexOf(p)===i)");
  let coursePath;
  for(const path of chapters.slice(0,6)) {await navigate(path);if(await evaluate("!!document.querySelector('.prose pre code')")){coursePath=path;break;}}
  if(!coursePath)throw new Error('No course code example found');
  await check('course code has copy buttons', "document.querySelectorAll('.prose pre code').length===document.querySelectorAll('.copy-code-btn').length && document.querySelectorAll('.copy-code-btn').length>0");
  await installClipboard();await evaluate("document.querySelector('.copy-code-btn').click()");await pause(100);
  await check('course copies exact text', "window.copiedText===document.querySelector('.code-block-wrapper pre code').textContent");
  await check('course code no horizontal page overflow', 'document.documentElement.scrollWidth<=innerWidth');
  await scrollToBlock();await screenshot('code-block-course-mobile');
  await navigate('/method/nw-mermaid-hack/');
  await check('hidden Mermaid sources get no toolbar', "!document.querySelector('figure.mermaid-diagram .copy-code-btn') && !document.querySelector('.code-block-wrapper pre.mermaid-src')");
  console.log(JSON.stringify(results,null,2));
} finally {
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/browser-code-block-checks.json`, JSON.stringify(results, null, 2) + '\n');
  if (socket?.readyState === WebSocket.OPEN) socket.close();
  browser.kill();
}
