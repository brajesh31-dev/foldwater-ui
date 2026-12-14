import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain','.json':'application/json'};
const dist=resolve('dist');
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.endsWith('/') ? url.pathname+'index.html':url.pathname;
    const file=join(dist,name);
    if(!file.startsWith(dist+'/'))throw new Error('Invalid path');
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':type[extname(file)]??'text/plain'});
    res.end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
  const binary=process.env.CHROME_PATH??['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
  browser=await chromium.launch({headless:true,...(binary?{executablePath:binary}:{}),args:['--no-sandbox']});
  const origin='http://127.0.0.1:'+server.address().port;
  const tags=['foldwater-crease-release','foldwater-ripple-trim','foldwater-wick-gate'];
  for(const setting of [{width:1000,height:850,reducedMotion:'no-preference'},{width:390,height:840,reducedMotion:'reduce',hasTouch:true}]){
    const page=await browser.newPage({viewport:{width:setting.width,height:setting.height},reducedMotion:setting.reducedMotion,hasTouch:Boolean(setting.hasTouch)});
    const problems=[]; page.on('pageerror',e=>problems.push(String(e))); page.on('response',r=>{if(r.status()>=400)problems.push(r.status()+' '+r.url());});
    assert.equal((await page.goto(origin+'/')).status(),200);
    for(const tag of tags){
      await page.locator(tag+' svg').waitFor();
      assert.equal(await page.locator(tag).count(),1);
    }
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.evaluate(()=>{
      window.__events=[];
      for(const type of ['foldwater-input','foldwater-change'])document.addEventListener(type,e=>__events.push([e.target.localName,e.detail]));
    });
    const crease=page.locator('foldwater-crease-release');
    const range=crease.getByRole('slider',{name:'Release crease tension'});
    const left=crease.locator('.left');
    const before=await left.evaluate(el=>getComputedStyle(el).transform);
    await range.focus(); await range.press('End');
    assert.equal(await range.getAttribute('aria-valuetext'),'100 percent released');
    if(setting.reducedMotion!=='reduce')await page.waitForTimeout(380);
    assert.notEqual(await left.evaluate(el=>getComputedStyle(el).transform),before);
    const tail=crease.locator('.wake ellipse').last();
    assert.equal(await tail.evaluate(e=>getComputedStyle(e).transitionDuration),setting.reducedMotion==='reduce'?'0s':'0.41s, 0.45s');
    const box=await range.boundingBox();
    const hit=[box.x+box.width*.28,box.y+box.height*.5];
    if(setting.hasTouch)await page.touchscreen.tap(...hit);else await page.mouse.click(...hit);
    assert((await crease.evaluate(e=>e.value))<60);
    const ripple=page.locator('foldwater-ripple-trim');
    await ripple.getByRole('radio',{name:'Still'}).focus();await page.keyboard.press('ArrowRight');
    assert(await ripple.getByRole('radio',{name:'Right bank'}).isChecked());
    assert.equal(await ripple.evaluate(e=>e.value),1);
    const gate=page.locator('foldwater-wick-gate');
    const button=gate.getByRole('button',{name:'Wick gate'});
    await button.focus(); await button.press('Space');
    assert.equal(await button.getAttribute('aria-pressed'),'true');
    assert.equal(await gate.locator('.impregnation').evaluate(e=>getComputedStyle(e).transitionDuration),setting.reducedMotion==='reduce'?'0s':'0.92s, 0.35s');
    const events=await page.evaluate(()=>window.__events);
    assert.deepEqual(events[0],['foldwater-crease-release',{value:100}]);
    assert.deepEqual(events.slice(-2),[['foldwater-ripple-trim',{value:1}],['foldwater-wick-gate',{open:true}]]);
    for(const tag of tags){
      const prefix=tag.replace('foldwater-','');
      assert.equal((await page.goto(origin+'/'+prefix+'/')).status(),200);
      await page.locator(tag+' svg').waitFor();
      assert.deepEqual(await page.evaluate(names=>names.filter(n=>Boolean(customElements.get(n))),tags),[tag]);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    assert.deepEqual(problems,[]);
    console.log('Browser gallery + three isolated routes passed at '+setting.width+' px ('+setting.reducedMotion+'); keyboard, pointer, authored transforms and event parity checked');
    await page.close();
  }
}finally{await browser?.close(); server.close();}
