// Shared shell for SitesBuddy private tools (planners and trackers).
// Every tool = one self-contained HTML page for a Google Sites embed box.
// Owner content lives in the DATA block at the top of each page (edit with SitesBuddy AI).
// Visitor changes save in this browser only (localStorage), with Backup / Restore.
const CSS = `
:root{--ink:#1f2430;--muted:#6b7280;--line:#e5e7eb;--soft:#f5f6f8;--card:#fff;--brand:#4a62e0;--brand-soft:#eef1fd;--ok:#1a8f5a;--r:10px;--font:Inter,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
*{box-sizing:border-box}
html,body{margin:0;height:100%;background:var(--soft);color:var(--ink);font:14px/1.45 var(--font)}
body{display:flex;flex-direction:column;overflow:hidden}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer}
.tb{display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--card);border-bottom:1px solid var(--line);flex:0 0 auto;flex-wrap:wrap}
.tb h1{font-size:16px;margin:0;font-weight:700;flex:1 1 auto;min-width:120px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tb .sub{color:var(--muted);font-size:12px;font-weight:500;margin-left:6px}
.main{flex:1 1 auto;overflow:auto;padding:14px}
.btn{border:1px solid var(--line);background:var(--card);border-radius:8px;padding:5px 10px;font-size:13px;line-height:1.3}
.btn:hover{border-color:#c7ccd6}
.btn.pri{background:var(--brand);border-color:var(--brand);color:#fff}
.btn.icon{padding:5px 8px;min-width:30px}
.x{border:0;background:none;color:#9aa1ad;font-size:16px;line-height:1;padding:2px 4px;border-radius:6px}
.x:hover{color:#d14343;background:#fdecec}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--r)}
.bar{height:8px;background:#e8eaf0;border-radius:99px;overflow:hidden}
.bar>i{display:block;height:100%;background:var(--brand);border-radius:99px;transition:width .25s}
.chk{appearance:none;-webkit-appearance:none;width:18px;height:18px;border:1.5px solid #b8bfcc;border-radius:5px;margin:0;flex:0 0 auto;display:inline-grid;place-content:center;cursor:pointer;background:#fff}
.chk:checked{background:var(--brand);border-color:var(--brand)}
.chk:checked::after{content:"";width:9px;height:5px;border:2px solid #fff;border-top:0;border-right:0;transform:rotate(-45deg) translate(1px,-1px)}
.add{display:flex;gap:6px;margin-top:8px}
.add input{flex:1;min-width:0;border:1px solid var(--line);border-radius:8px;padding:5px 8px;background:#fff}
.muted{color:var(--muted)}
.note{font-size:12px;color:var(--muted);margin-top:12px}
.done{text-decoration:line-through;color:var(--muted)}
.sb-menu{position:relative}
.sb-pop{position:absolute;right:0;top:calc(100% + 6px);background:#fff;border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 24px rgba(20,25,40,.12);padding:6px;min-width:190px;z-index:20;display:none}
.sb-pop.open{display:block}
.sb-pop button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:7px;font-size:13px}
.sb-pop button:hover{background:var(--soft)}
.sb-modal{position:fixed;inset:0;background:rgba(20,25,40,.35);display:none;align-items:center;justify-content:center;padding:14px;z-index:30}
.sb-modal.open{display:flex}
.sb-box{background:#fff;border-radius:12px;padding:16px;width:min(520px,100%);max-height:100%;overflow:auto}
.sb-box h2{font-size:15px;margin:0 0 6px}
.sb-box textarea{width:100%;height:150px;border:1px solid var(--line);border-radius:8px;padding:8px;font:12px/1.4 ui-monospace,Menlo,monospace;resize:vertical}
.sb-row{display:flex;gap:8px;justify-content:flex-end;margin-top:10px;flex-wrap:wrap}
.sb-warn{background:#fff7e6;border:1px solid #f3d9a4;color:#7a5200;border-radius:8px;padding:8px 10px;font-size:12px;margin-bottom:10px;display:none}
`;
const JS = `
var SB={key:'sbtool:'+TOOL_ID,mem:null,ok:true};
try{localStorage.setItem('sbtool:test','1');localStorage.removeItem('sbtool:test')}catch(e){SB.ok=false}
SB.load=function(def){try{var s=SB.ok?localStorage.getItem(SB.key):SB.mem;if(s)return JSON.parse(s)}catch(e){}return JSON.parse(JSON.stringify(def))};
SB.save=function(st){var s=JSON.stringify(st);if(SB.ok){try{localStorage.setItem(SB.key,s)}catch(e){}}else SB.mem=s};
SB.esc=function(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
SB.id=function(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)};
SB.menu=function(opts){
  var tb=document.querySelector('.tb');var m=document.createElement('div');m.className='sb-menu';
  m.innerHTML='<button class="btn icon" aria-label="More" title="Backup and reset">&#8943;</button><div class="sb-pop"><button data-a="backup">Back up my data</button><button data-a="restore">Restore from backup</button>'+(opts&&opts.extra||'')+'<button data-a="reset">Start over</button></div>';
  tb.appendChild(m);var pop=m.querySelector('.sb-pop');
  m.firstChild.onclick=function(e){e.stopPropagation();pop.classList.toggle('open')};
  document.addEventListener('click',function(){pop.classList.remove('open')});
  var md=document.createElement('div');md.className='sb-modal';md.innerHTML='<div class="sb-box"><h2></h2><p class="muted" style="margin:0 0 8px;font-size:13px"></p><textarea spellcheck="false"></textarea><div class="sb-row"></div></div>';document.body.appendChild(md);
  md.onclick=function(e){if(e.target===md)md.classList.remove('open')};
  function show(t,p,val,btns){md.querySelector('h2').textContent=t;md.querySelector('p').textContent=p;var ta=md.querySelector('textarea');ta.value=val;var r=md.querySelector('.sb-row');r.innerHTML='';btns.forEach(function(b){var x=document.createElement('button');x.className='btn'+(b.pri?' pri':'');x.textContent=b.t;x.onclick=function(){b.f(ta,x)};r.appendChild(x)});md.classList.add('open');if(!val)ta.focus();else ta.select()}
  function close(){md.classList.remove('open')}
  pop.onclick=function(e){var a=e.target.getAttribute('data-a');if(!a)return;pop.classList.remove('open');
    if(a==='backup'){var txt=JSON.stringify({tool:TOOL_ID,saved:new Date().toISOString(),data:opts.get()});
      show('Back up my data','Your data is saved in this browser only. Copy this text and keep it somewhere safe (a note or a document). Paste it into Restore to get your data back on any device.',txt,[
        {t:'Download file',f:function(){try{var b=new Blob([txt],{type:'application/json'});var u=URL.createObjectURL(b);var l=document.createElement('a');l.href=u;l.download=TOOL_ID+'-backup.json';document.body.appendChild(l);l.click();l.remove()}catch(e){}}},
        {t:'Copy',pri:1,f:function(ta,x){ta.select();try{navigator.clipboard.writeText(txt)}catch(e){}try{document.execCommand('copy')}catch(e){}x.textContent='Copied'}},
        {t:'Close',f:close}])}
    if(a==='restore'){show('Restore from backup','Paste the backup text here. This replaces what is in this tool now.','',[
        {t:'Cancel',f:close},
        {t:'Restore',pri:1,f:function(ta){try{var o=JSON.parse(ta.value);if(o&&o.data){opts.set(o.data);close()}else throw 0}catch(e){ta.style.borderColor='#d14343'}}}])}
    if(a==='reset'){show('Start over?','This clears everything you added in this browser and brings back the starting content. Back up first if you want to keep it.','',[
        {t:'Cancel',f:close},{t:'Start over',pri:1,f:function(){opts.reset();close()}}]);md.querySelector('textarea').style.display='none'}
    else md.querySelector('textarea').style.display='';
    if(opts.onAction)opts.onAction(a,show,close);
  };
  if(!SB.ok){var w=document.createElement('div');w.className='sb-warn';w.style.display='block';w.textContent='This browser blocks saving here, so changes last until you close the page. Use Back up my data to keep them.';var mn=document.querySelector('.main');mn.insertBefore(w,mn.firstChild)}
};
SB.monday=function(d){d=new Date(d.getFullYear(),d.getMonth(),d.getDate());var k=(d.getDay()+6)%7;d.setDate(d.getDate()-k);return d};
SB.iso=function(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
SB.addDays=function(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x};
SB.DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
SB.fmt=function(d,o){return d.toLocaleDateString('en-US',o||{month:'short',day:'numeric'})};
`;
function page({id,title,data,css,body,js}){
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<!-- SitesBuddy private tool. Edit the DATA block below to change the starting content.
     Visitor changes are saved in their own browser only (nothing is sent anywhere). -->
<style>${CSS}${css||''}</style>
</head>
<body>
${body}
<script>
/* ===== DATA: starting content (edit this) ===== */
var TOOL_ID = ${JSON.stringify(id)};
var DATA = ${JSON.stringify(data,null,2)};
/* ===== end of DATA ===== */
${JS}
${js}
</script>
</body>
</html>
`;
}
module.exports={page};
