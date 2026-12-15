import { cp, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const [site, out] = process.argv.slice(2);
const {harness, setupPage} = await import(pathToFileURL(path.resolve(site, 'core/shell/test/browser-utils.mjs')));
const scans = [], errors = [];
await mkdir(out, {recursive:true});
await harness(async ({root, browser, base}) => {
  for (const [unit,slug] of Object.entries({e3:'thyroid-parathyroid',e4:'adrenal',e5:'pancreatic-islets'})) {
    await cp(path.join(site,slug),path.join(root,slug),{recursive:true});
    for (const height of [640,844]) for (const scale of [1,1.3]) {
      const {page, context, errors:pageErrors} = await setupPage(browser, {scale,reduced:true});
      await page.setViewportSize({width:390,height});
      await page.goto(base+'/'+slug+'/index.html');
      await page.locator('#btn-start').click();
      for (let level=1;level<6;level++) {
        const n=await page.evaluate(i=>{ App.startLevel(i);return App.data.levels[i].states.length; },level);
        for(let index=0;index<n;index++) {
          const tag={unit,height,scale,level:level+1,index:index+1};
          await page.clock.runFor(100);
          const gate=await page.evaluate(()=>{
            document.querySelector('#btn-start-quiz').click();
            const target=document.querySelector('[data-state-idx].gate-target-ring');
            if (!target) return {ok:false};
            const rect=target.getBoundingClientRect();
            const upper=document.querySelector('.node-figure').getBoundingClientRect().bottom;
            const lower=document.querySelector('#btn-start-quiz').parentElement.getBoundingClientRect().top;
            const x=rect.x+rect.width/2, y=rect.y+rect.height/2;
            return {idx:+target.dataset.stateIdx, top:rect.top-upper,bottom:lower-rect.bottom,
              ok:rect.top>=upper && rect.bottom<=lower && target.contains(document.elementFromPoint(x,y)),x,y};
          });
          if(gate.ok) await page.mouse.click(gate.x,gate.y);
          else await page.locator('[data-state-idx="'+index+'"]').evaluate(el=>el.click());
          await page.clock.runFor(100);
          await page.locator('#diagram-vp img').evaluate(el=>el.decode());
          const row=await page.evaluate(async()=>{
            const q=s=>document.querySelector(s), rect=e=>e.getBoundingClientRect();
            const s=App.state, state=App.data.levels[s.levelIdx].states[s.stateIdx];
            const fig=q('.node-figure'), vp=q('#diagram-vp'), kp=q('.key-point-box');
            const bar=q('#btn-start-quiz').parentElement;
            const high=[...document.querySelectorAll('.legend-row.highlight')];
            const gap=rect(kp).top-rect(q('#app-header')).bottom;
            const tail=rect(bar).top-rect(high.at(-1)||fig).bottom;
            const clear=gap>=0 && tail>=0 && high.every(e=>rect(e).top>=rect(fig).bottom);
            const nums=state.highlightNums.map(String).sort().join(',');
            const read=root=>{
              const svg=root.querySelector('svg.figure-inline-svg,svg.figure-overlay-svg');
              const labels=[...svg.querySelectorAll('text')];
              const font=Math.min(...labels.map(t=>{const m=t.getScreenCTM();return Math.hypot(m.a,m.b)*parseFloat(getComputedStyle(t).fontSize)}));
              const all=[...svg.querySelectorAll('[data-number-id]')];
              const active=all.length?all.filter(g=>+getComputedStyle(g).opacity===1).map(g=>g.textContent):
                [...svg.querySelectorAll('[data-box].is-hl')].map(b=>b.dataset.box);
              const pins=all.every(g=>Math.abs(+getComputedStyle(g).opacity-(state.highlightNums.includes(g.textContent)?1:.32))<.01);
              const img=root.querySelector('img');
              const align=!all.length||['x','y','width','height'].every(k=>Math.abs(rect(img)[k]-rect(svg)[k])<1);
              // A single concept can have several boxes. Check every occurrence as well as the ID set.
              const boxes=[...svg.querySelectorAll('[data-box]')].every(el=>
                el.classList.contains('is-hl')===state.highlightNums.includes(el.dataset.box));
              return {font,width:rect(svg).width,active:[...new Set(active)].sort().join(','),pins,align,boxes};
            };
            const inline=read(vp);
            const dim=[...document.querySelectorAll('.legend-row:not(.highlight)')].every(e=>+getComputedStyle(e).opacity<=.7);
            vp.click();
            const dlg=q('.assessment-zoom[open]'), wrap=dlg.querySelector('.assessment-zoom-diagram');
            if(wrap.querySelector('img')) await wrap.querySelector('img').decode();
            const zoom=read(wrap);
            const art=wrap.firstElementChild;
            const start=rect(art).left>=rect(wrap).left-1 && rect(art).top>=rect(wrap).top-1;
            wrap.scrollTo(wrap.scrollWidth,wrap.scrollHeight);
            const end=rect(art).right<=rect(wrap).right+1 && rect(art).bottom<=rect(wrap).bottom+1;
            const close=rect(dlg.querySelector('button')).bottom<=innerHeight && dlg.scrollWidth<=dlg.clientWidth+1;
            dlg.querySelector('button').click();
            return {selected:s.stateIdx,nums,clear,gap,tail,dim,inline,zoom,start,end,close,mechanism:!state.legends.length};
          });
          const ok=gate.ok && gate.idx===index && row.selected===index && row.clear && row.dim && row.start && row.end && row.close &&
            row.zoom.width>row.inline.width && row.zoom.font>row.inline.font && row.inline.font>=14 &&
            [row.zoom,row.inline].every(x=>x.align&&x.pins&&x.boxes&&x.active===row.nums);
          scans.push({...tag,gate,...row,ok});
          if(!process.env.NO_CAPTURE && height===844 && level==={e3:1,e4:3,e5:4}[unit] && index==={e3:4,e4:0,e5:2}[unit])
            await page.screenshot({path:path.join(out,unit+'-'+scale+'.png')});
          await page.clock.runFor(7000);
        }
      }
      errors.push(...pageErrors);
      await context.close();
    }
  }
});
const failures=scans.filter(x=>!x.ok);
await writeFile(path.join(out,'mobile.json'),JSON.stringify({scans,errors},null,2));
console.log(JSON.stringify({scans:scans.length,failures:failures.length,errors:errors.length,first:failures[0]}));
assert.equal(scans.length,232);
assert.equal(failures.length+errors.length,0);
