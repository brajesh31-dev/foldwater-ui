import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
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
  const tags=['foldwater-crease-release','foldwater-ripple-trim','foldwater-wick-gate','foldwater-deckle-width','foldwater-register-press','foldwater-size-bath','foldwater-ferrule-wind','foldwater-glaze-selector'];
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
    const deckle=page.locator('foldwater-deckle-width');
    const deckleRange=deckle.getByRole('slider',{name:'Paper deckle width'});
    await deckleRange.focus();await deckleRange.press('End');
    assert.equal(await deckleRange.getAttribute('aria-valuetext'),'90 millimeters');
    assert.equal(await deckle.evaluate(e=>e.value),90);
    const register=page.locator('foldwater-register-press');
    const x=register.getByRole('slider',{name:'Horizontal offset'});
    const y=register.getByRole('slider',{name:'Vertical offset'});
    await x.focus();await x.press('End');await y.focus();await y.press('Home');
    assert.deepEqual(await register.evaluate(e=>e.value),{x:12,y:-12});
    const align=register.getByRole('button',{name:'Align both plates'});
    await align.focus();await align.press('Enter');
    assert.equal(await register.locator('section').getAttribute('data-aligned'),'');
    if(setting.reducedMotion==='reduce'){
      assert.equal(await register.locator('section').getAttribute('data-phase'),'locked');
      assert.equal(await register.evaluate(e=>e.shadowRoot.querySelector('svg').getAnimations({subtree:true}).length),0);
    }else{
      assert.equal(await register.locator('section').getAttribute('data-phase'),'pressing');
      const profile=await register.evaluate(e=>{
        const svg=e.shadowRoot.querySelector('svg');
        const car=svg.querySelector('.carriage'),ram=svg.querySelector('.handle'),spark=svg.querySelector('.stroke');
        const effects=svg.getAnimations({subtree:true}).filter(a=>a.animationName);
        const sample=t=>{
          for(const fx of effects){fx.pause();fx.currentTime=t;}
          return [getComputedStyle(car).transform,getComputedStyle(ram).transform,Number(getComputedStyle(spark).opacity)];
        };
        return [sample(130),sample(450),sample(620),effects.map(a=>a.animationName)];
      });
      assert.notEqual(profile[0][1],profile[1][1]);
      assert.notEqual(profile[0][0],profile[1][0]);
      assert.notEqual(profile[1][0],profile[2][0]);
      assert(profile[1][2]>.8&&profile[0][2]===0);
      assert(profile[3].includes('cast'));
      await page.waitForFunction(()=>document.querySelector('foldwater-register-press').shadowRoot.querySelector('section').dataset.phase==='locked');
    }
    assert.equal(await register.locator('.status').textContent(),'Ink registered');
    assert.deepEqual(await register.evaluate(e=>e.value),{x:0,y:0});
    const size=page.locator('foldwater-size-bath');
    const concentration=size.getByRole('combobox',{name:'Sizing concentration'});
    await concentration.focus();await concentration.press('End');await concentration.press('Enter');
    assert.equal(await size.evaluate(e=>e.value),'rich');
    assert.equal(await size.locator('section').evaluate(e=>e.style.getPropertyValue('--ratio')),'1');
    const spindle=page.locator('foldwater-ferrule-wind');
    const unroll=spindle.getByRole('button',{name:'Unwind one turn'});
    const wind=spindle.getByRole('button',{name:'Wind one turn',exact:true});
    assert.equal(await unroll.getAttribute('aria-disabled'),'true');
    await wind.focus();await wind.press('Enter');await wind.press('Space');
    assert.equal(await spindle.locator('.wind[data-set]').count(),2);
    if(setting.reducedMotion==='reduce'){
      assert.equal(await spindle.locator('section').getAttribute('data-phase'),null);
      assert.equal(await spindle.evaluate(e=>e.shadowRoot.querySelector('svg').getAnimations({subtree:true}).length),0);
    }else{
      assert.equal(await spindle.locator('section').getAttribute('data-phase'),'engaging');
      const response=await spindle.evaluate(e=>{
        const svg=e.shadowRoot.querySelector('svg');
        const tooth=svg.querySelector('.ratchet'),thread=svg.querySelector('.wind[data-active]');
        const effects=svg.getAnimations({subtree:true}).filter(a=>a.animationName);
        const sample=t=>{
          for(const fx of effects){fx.pause();fx.currentTime=t;}
          return [getComputedStyle(tooth).transform,Number.parseFloat(getComputedStyle(thread).strokeDashoffset)];
        };
        return [sample(100),sample(375),sample(630),effects.map(a=>a.animationName)];
      });
      assert.notEqual(response[0][0],response[1][0]);
      assert.notEqual(response[1][0],response[2][0]);
      assert(response[0][1]>60&&response[2][1]<1);
      assert(response[3].includes('pawl')&&response[3].includes('wrap'));
    }
    await unroll.focus();await unroll.press('Enter');
    assert.equal(await spindle.locator('.wind[data-set]').count(),1);
    if(setting.reducedMotion!=='reduce'){
      assert.equal(await spindle.locator('section').getAttribute('data-direction'),'unwind');
      await page.waitForFunction(()=>!document.querySelector('foldwater-ferrule-wind').shadowRoot.querySelector('section').hasAttribute('data-phase'));
    }
    const glaze=page.locator('foldwater-glaze-selector');
    await glaze.getByRole('radio',{name:'jade'}).focus();await page.keyboard.press('ArrowRight');
    assert(await glaze.getByRole('radio',{name:'ink',exact:true}).isChecked());
    assert.equal(await glaze.evaluate(e=>e.value),'ink');
    const motionTargets=[[deckle,'.jaw'],[register,'.shift'],[size,'.film'],[spindle,'.guide'],[glaze,'.specular']];
    for(const [control,selector] of motionTargets){
      const transition=await control.locator(selector).evaluate(e=>getComputedStyle(e).transitionDuration);
      assert.equal(transition==='0s',setting.reducedMotion==='reduce');
    }
    const added=await page.evaluate(()=>window.__events);
    assert(added.some(([tag,d])=>tag==='foldwater-deckle-width'&&d.value===90));
    assert(added.some(([tag,d])=>tag==='foldwater-register-press'&&d.x===0&&d.y===0));
    assert(added.some(([tag,d])=>tag==='foldwater-size-bath'&&d.value==='rich'));
    assert(added.some(([tag,d])=>tag==='foldwater-ferrule-wind'&&d.value===2));
    assert(added.some(([tag,d])=>tag==='foldwater-glaze-selector'&&d.value==='ink'));
    for(const tag of tags){
      const prefix=tag.replace('foldwater-','');
      assert.equal((await page.goto(origin+'/'+prefix+'/')).status(),200);
      await page.locator(tag+' svg').waitFor();
      assert.deepEqual(await page.evaluate(names=>names.filter(n=>Boolean(customElements.get(n))),tags),[tag]);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    assert.equal((await page.goto(origin+'/examples/registration-tray/')).status(),200);
    assert.equal(await page.locator('#values').textContent(),'Press: -3, 4 mm; glaze: jade.');
    const trayPress=page.locator('foldwater-register-press');
    await trayPress.getByRole('slider',{name:'Horizontal offset'}).press('End');
    assert.equal(await page.locator('#values').textContent(),'Press: 12, 4 mm; glaze: jade.');
    assert.equal(await page.locator('#log').textContent(),'Native press setting changed.');
    const trayGlaze=page.locator('foldwater-glaze-selector');
    await trayGlaze.getByRole('radio',{name:'jade'}).focus();await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('#values').textContent(),'Press: 12, 4 mm; glaze: ink.');
    await page.getByRole('button',{name:'Restore workshop settings'}).click();
    assert.equal(await page.locator('#values').textContent(),'Press: -3, 4 mm; glaze: jade.');
    assert.equal(await page.locator('#log').textContent(),'Workshop settings restored.');
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(problems,[]);
    console.log('Browser gallery + eight isolated routes passed at '+setting.width+' px ('+setting.reducedMotion+'); keyboard, pointer, authored transforms and event parity checked');
    await page.close();
  }
}finally{await browser?.close(); server.close();}
