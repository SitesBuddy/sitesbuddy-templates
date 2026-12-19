const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs=require('fs');
const ws=(process.argv[2]||'floatingbar rotatingtext searchbox responsivebutton responsivebutton-advanced flipcard countdown carousel logocarousel pipvideo youtubestyle soundcloud sharebuttons whatsappbutton formstyler googleformpopup youtubevideopopup spotifyplaylistpopup htmlembedpopup').split(' ');
const btn={floatingbar:'#copyCodeBtn',rotatingtext:'#copyCodeBtn',searchbox:'#copyCodeBtn',responsivebutton:'#getCodeBtn','responsivebutton-advanced':'#getCodeBtn',countdown:'#copyCodeBtn',carousel:'#generateBtn',logocarousel:'#generateBtn',pipvideo:'#copyCodeBtn',youtubestyle:'#copyCodeBtn',soundcloud:'#copyCodeBtn',sharebuttons:'#generateButton',whatsappbutton:'#getCodeBtn',formstyler:'#copyButton',googleformpopup:'#getCodeBtn',youtubevideopopup:'#getCodeBtn',spotifyplaylistpopup:'#getCodeBtn',htmlembedpopup:'#getCodeBtn',flipcard:'#getCodeBtn'};
const stub=`(function(){const ST={isPro:true,licenseValid:true,subscriptionActive:true,subscriptionTier:'all',licenseKey:'TEST',tier:'all'};const area={get:(k,cb)=>{if(cb){cb(ST);return}return Promise.resolve(ST)},set:(o,cb)=>{if(cb){cb();return}return Promise.resolve()},remove:(k,cb)=>{if(cb){cb();return}return Promise.resolve()},clear:(cb)=>{if(cb){cb();return}return Promise.resolve()}};window.chrome={runtime:{id:'x',sendMessage:(m,cb)=>{const r={isPro:true,valid:true,status:'active',active:true};if(cb){cb(r);return}return Promise.resolve(r)},onMessage:{addListener(){}},getURL:p=>p,lastError:null},storage:{local:area,sync:area,onChanged:{addListener(){}}},tabs:{query:(q,cb)=>cb&&cb([])}};})();
window.__clip=[];try{Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>{window.__clip.push(t);return Promise.resolve()},write:async(items)=>{for(const it of items){for(const ty of it.types){if(ty==='text/plain'){const b=await it.getType(ty);window.__clip.push(await b.text())}}}},readText:()=>Promise.resolve('')}})}catch(e){}
const _ex=document.execCommand.bind(document);document.execCommand=function(c,...a){if(c==='copy'){const s=document.activeElement;const v=(s&&('value' in s)?s.value:'')||String(window.getSelection());window.__clip.push(v);return true}return _ex(c,...a)};`;
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
 const ctx=await b.newContext({viewport:{width:420,height:900}});
 await ctx.route(/cdnjs|img\.youtube|i\.ytimg|fonts\.g/,r=>r.abort());
 await ctx.addInitScript(stub);
 fs.mkdirSync('/home/user/protools/out',{recursive:true});
 for(const w of ws){
  let p=await ctx.newPage();
  await p.goto('http://localhost:8765/tabs/widgets/'+w+'.html',{waitUntil:'load'});await p.waitForTimeout(800);
  const presets=await p.evaluate(()=>[...new Set([...document.querySelectorAll('[data-preset],[data-style]')].map(e=>e.dataset.preset||e.dataset.style))].filter(x=>x&&x!=='nano'&&x!=='custom'));
  await p.close();
  const list=presets.length?presets:['default'];
  for(const pr of list){
   p=await ctx.newPage(); const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,90)));
   await p.goto('http://localhost:8765/tabs/widgets/'+w+'.html',{waitUntil:'load'});
   await p.evaluate((w)=>{localStorage.clear();if(w==='logocarousel'){const C=['#1f2937','#2563eb','#059669','#d97706','#7c3aed','#dc2626'];const S=['circle','rect','tri','circle','rect','tri'];const logos=C.map((c,i)=>{const sh=S[i]==='circle'?`<circle cx='30' cy='30' r='18' fill='${c}'/>`:S[i]==='rect'?`<rect x='12' y='12' width='36' height='36' rx='8' fill='${c}'/>`:`<path d='M30 10 L50 48 L10 48 Z' fill='${c}'/>`;const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='220' height='60'>${sh}<text x='62' y='40' font-family='Arial' font-weight='700' font-size='24' fill='${c}'>LOGO ${i+1}</text></svg>`;return {id:i+1,dataUrl:'data:image/svg+xml;base64,'+btoa(svg)}});localStorage.setItem('logocarousel-state',JSON.stringify({gap:60,speed:30,direction:'left',pauseOnHover:true,logos,nextId:7}))}},w); await p.reload({waitUntil:'load'}); await p.waitForTimeout(700);
   const r=await p.evaluate(async({pr,sel})=>{
     const fill={urlInput:'https://example.com',searchUrl:'https://sites.google.com/view/your-site',frontSubtitleText:'https://example.com',phoneNumber:'+15550100',formUrl:(location.pathname.includes('formstyler')?'https://docs.google.com/forms/d/e/1FAIpQLSf-EXAMPLE/viewform?usp=pp_url&entry.1000001=Your+name&entry.1000002=Email&entry.1000003=Message':'https://docs.google.com/forms/d/e/1FAIpQLSf-EXAMPLE/viewform'),videoUrl:(location.pathname.includes('pipvideo')?'https://example.com/your-video.mp4':'https://www.youtube.com/watch?v=aqz-KE-bpKQ'),spotifyUrl:'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M',scUrl:'https://soundcloud.com/forss/flickermood',embedCodeInput:'<iframe src="https://example.com" width="100%" height="400"></iframe>'};
     for(const [id,v] of Object.entries(fill)){if(id==='frontSubtitleText'&&location.pathname.includes('flipcard'))continue;const el=document.getElementById(id);if(el&&!el.value){el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));el.dispatchEvent(new Event('blur',{bubbles:true}))}}
     if(pr!=='default'){const el=document.querySelector(`[data-preset="${pr}"],[data-style="${pr}"]`);if(!el)return 'nopreset';el.click();}
     await new Promise(r=>setTimeout(r,400));
     const gb=document.getElementById('generateButton');if(location.pathname.includes('formstyler')&&gb){gb.click();await new Promise(r=>setTimeout(r,500));}
     const bt=document.querySelector(sel); if(!bt) return 'nobtn';
     bt.style.display='block'; bt.click();
     await new Promise(r=>setTimeout(r,1200));
     return window.__clip.length?window.__clip[window.__clip.length-1]:'noclip';
   },{pr,sel:btn[w]});
   if(r.length>300 && !/^Please/.test(r)){fs.writeFileSync(`/home/user/protools/out/${w}__${pr}.html`,r);console.log('OK',w,pr,r.length)}
   else console.log('FAIL',w,pr,r.slice(0,100),errs.slice(0,2).join('|'));
   await p.close();
  }
 }
 await b.close();
})();
