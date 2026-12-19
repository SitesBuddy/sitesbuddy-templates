const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs=require('fs'),path=require('path');
const SZ={carousel:[800,420],countdown:[640,190],flipcard:[360,420],floatingbar:[800,70],formstyler:[520,420],googleformpopup:[420,120],htmlembedpopup:[420,120],spotifyplaylistpopup:[420,120],youtubevideopopup:[420,120],logocarousel:[800,120],pipvideo:[640,360],'responsivebutton-advanced':[420,120],responsivebutton:[420,120],rotatingtext:[300,300],searchbox:[640,110],sharebuttons:[560,90],soundcloud:[640,170],whatsappbutton:[420,120],youtubestyle:[640,360]};
const ph=(label,bg)=>`<html><body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:${bg};font:600 16px Arial;color:#fff"><div style="text-align:center"><div style="width:0;height:0;border-left:34px solid #fff;border-top:20px solid transparent;border-bottom:20px solid transparent;margin:0 auto 10px"></div>${label}</div></body></html>`;
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
 fs.mkdirSync('/home/user/protools/shots',{recursive:true});
 const files=fs.readdirSync('/home/user/protools/out').filter(f=>!process.argv[2]||f.startsWith(process.argv[2]));
 for(const f of files){
  const w=f.split('__')[0]; const [W,H]=SZ[w]||[600,300];
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:2});
  await ctx.route(/youtube\.com\/(embed|iframe_api)|youtube-nocookie|ytimg/,r=>r.fulfill({contentType:'text/html',body:ph('Your video','#111')}));
  await ctx.route(/w\.soundcloud\.com/,r=>r.fulfill({contentType:'text/html',body:ph('Your SoundCloud track','#ff5500')}));
  await ctx.route(/open\.spotify\.com/,r=>r.fulfill({contentType:'text/html',body:ph('Your Spotify playlist','#1db954')}));
  await ctx.route(/cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome\/[^/]+\/(.*)$/,r=>{const m=r.request().url().match(/font-awesome\/[^/]+\/(.*)$/);const fp='/home/user/fa/package/'+m[1].split('?')[0];if(fs.existsSync(fp))r.fulfill({path:fp});else r.abort()});
  await ctx.route(/docs\.google\.com|example\.com/,r=>r.abort());
  const p=await ctx.newPage();
  if(w==='flipcard') await p.addStyleTag({content:''}).catch(()=>{});
  let html=fs.readFileSync('/home/user/protools/out/'+f,'utf8');
  if(!/<html/i.test(html)) html='<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0">'+html+'</body></html>';
  await p.setContent(html,{waitUntil:'load',timeout:20000}).catch(()=>{});
  if(w==='flipcard') await p.addStyleTag({content:'html,body,.card-wrapper{height:100%}'});
  await p.waitForTimeout(w==='carousel'||w==='logocarousel'||w==='floatingbar'||w==='rotatingtext'?1500:900);
  await p.screenshot({path:'/home/user/protools/shots/'+f.replace('.html','.png')});
  await ctx.close();
 }
 await b.close();
})();
