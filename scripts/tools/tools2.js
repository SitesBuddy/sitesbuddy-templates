const T=[];
// 5. SIMPLE TABLE WITH TOTALS
T.push({id:'tool-simple-table',title:'Simple Table',
data:{title:'Monthly Budget',columns:[{name:'Item'},{name:'Category'},{name:'Planned',type:'money'},{name:'Spent',type:'money'}],rows:[['Rent','Home',1200,1200],['Groceries','Food',400,362.5],['Internet','Home',60,60],['Gym','Health',45,45],['Eating out','Food',150,188]]},
css:`.wrap{overflow:auto;padding:0}
table{border-collapse:collapse;width:100%;min-width:480px}
th,td{border-bottom:1px solid var(--line);padding:0;text-align:left}
th{font-size:12px;color:var(--muted);font-weight:600;padding:9px 10px;background:#fafbfc;position:sticky;top:0}
th.n,td.n{text-align:right}
td input{width:100%;border:0;background:transparent;padding:9px 10px;outline:none;min-width:70px}
td.n input{text-align:right}
td input:focus{background:var(--brand-soft)}
tfoot td{font-weight:700;padding:9px 10px;background:#fafbfc;border-bottom:0}
td.del{width:32px;text-align:center}
tr .x{visibility:hidden}tr:hover .x{visibility:visible}
.acts{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}`,
body:`<div class="tb"><h1 id="t"></h1></div><div class="main"><div class="card wrap"><table><thead id="th"></thead><tbody id="tb"></tbody><tfoot id="tf"></tfoot></table></div><div class="acts"><button class="btn pri" id="ar">+ Add row</button></div><div class="note">Saved in this browser only. Use the menu to copy it as CSV for Google Sheets.</div></div>`,
js:`var C=DATA.columns;function fresh(){return{rows:DATA.rows.map(function(r){return r.slice()})}}
var st=SB.load(fresh());function isN(c){return c.type==='number'||c.type==='money'}
function fm(v,c){if(v===''||v==null||isNaN(v))return'';return c.type==='money'?'$'+Number(v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):Number(v).toLocaleString('en-US')}
function totals(){var f='<tr>';C.forEach(function(c,i){if(i===0){f+='<td>Total</td>';return}if(!isN(c)){f+='<td></td>';return}var s=0;st.rows.forEach(function(r){var v=parseFloat(r[i]);if(!isNaN(v))s+=v});f+='<td class="n">'+fm(s,c)+'</td>'});document.getElementById('tf').innerHTML=f+'<td></td></tr>'}
function render(){document.getElementById('t').textContent=DATA.title;var h='<tr>';C.forEach(function(c){h+='<th class="'+(isN(c)?'n':'')+'">'+SB.esc(c.name)+'</th>'});document.getElementById('th').innerHTML=h+'<th></th></tr>';
var b='';st.rows.forEach(function(r,ri){b+='<tr>';C.forEach(function(c,ci){var v=r[ci]==null?'':r[ci];b+='<td class="'+(isN(c)?'n':'')+'"><input data-r="'+ri+'" data-c="'+ci+'" value="'+SB.esc(isN(c)?fm(v,c):v)+'" aria-label="'+SB.esc(c.name)+'"'+(isN(c)?' inputmode="decimal"':'')+'></td>'});b+='<td class="del"><button class="x" data-del="'+ri+'" aria-label="Delete row">&times;</button></td></tr>'});document.getElementById('tb').innerHTML=b;totals()}
var tb=document.getElementById('tb');
tb.addEventListener('focusin',function(e){var i=e.target;if(!i.dataset.c)return;var c=C[+i.dataset.c];if(isN(c)){var v=st.rows[+i.dataset.r][+i.dataset.c];i.value=v===''||v==null?'':v;i.select()}});
tb.addEventListener('input',function(e){var i=e.target;if(!i.dataset.c)return;var c=C[+i.dataset.c];var v=i.value;if(isN(c)){v=v.replace(/[^0-9.\\-]/g,'');v=v===''?'':parseFloat(v)}st.rows[+i.dataset.r][+i.dataset.c]=v;SB.save(st);totals()});
tb.addEventListener('focusout',function(e){var i=e.target;if(!i.dataset.c)return;var c=C[+i.dataset.c];if(isN(c))i.value=fm(st.rows[+i.dataset.r][+i.dataset.c],c)});
tb.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.dataset.r){e.preventDefault();var r=+e.target.dataset.r+1,c=e.target.dataset.c;var n=tb.querySelector('input[data-r="'+r+'"][data-c="'+c+'"]');if(n)n.focus();else{st.rows.push(C.map(function(){return''}));SB.save(st);render();tb.querySelector('input[data-r="'+r+'"][data-c="'+c+'"]').focus()}}});
tb.addEventListener('click',function(e){var d=e.target.closest('[data-del]');if(!d)return;st.rows.splice(+d.dataset.del,1);SB.save(st);render()});
document.getElementById('ar').onclick=function(){st.rows.push(C.map(function(){return''}));SB.save(st);render();tb.querySelector('input[data-r="'+(st.rows.length-1)+'"][data-c="0"]').focus()};
function csv(){function q(v){v=v==null?'':String(v);return/[",\\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}return[C.map(function(c){return q(c.name)}).join(',')].concat(st.rows.map(function(r){return C.map(function(c,i){return q(r[i])}).join(',')})).join('\\n')}
SB.menu({get:function(){return st},set:function(d){st=d;SB.save(st);render()},reset:function(){st=fresh();SB.save(st);render()},extra:'<button data-a="csv">Copy as CSV</button>',onAction:function(a,show,close){if(a!=='csv')return;show('Copy as CSV','Copy this and paste it into Google Sheets or Excel.',csv(),[{t:'Copy',pri:1,f:function(ta,x){ta.select();try{navigator.clipboard.writeText(ta.value)}catch(e){}try{document.execCommand('copy')}catch(e){}x.textContent='Copied'}},{t:'Close',f:close}])}});render();`});

// 6. KPI DASHBOARD (owner-updated, read-only for visitors)
T.push({id:'tool-kpi-dashboard',title:'KPI Dashboard',
data:{title:'Monthly Results',updated:'Updated Dec 2026',kpis:[{name:'Revenue',unit:'$',values:[18200,19100,18800,20400,21900,23500]},{name:'New customers',unit:'',values:[42,48,45,51,58,63]},{name:'Website visits',unit:'',values:[5200,5600,5100,6100,6800,7400]},{name:'Refund rate',unit:'%',values:[3.1,2.9,3.4,2.6,2.4,2.2],lowerIsBetter:true}],months:['Jul','Aug','Sep','Oct','Nov','Dec'],chart:'Revenue'},
css:`.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;margin-bottom:12px}
.tile{padding:14px}.tl{font-size:12px;color:var(--muted);font-weight:600}
.tv{font-size:26px;font-weight:700;margin:4px 0 2px;letter-spacing:-.01em}
.td{font-size:12px;font-weight:600}.up{color:var(--ok)}.down{color:#c2410c}
.spark{display:block;width:100%;height:34px;margin-top:8px}
.chart{padding:14px;position:relative}
.chh{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap}
.chh b{font-size:14px}
.tip{position:absolute;pointer-events:none;background:#1f2430;color:#fff;font-size:12px;padding:5px 8px;border-radius:6px;white-space:nowrap;transform:translate(-50%,-110%);display:none}
svg text{font:11px var(--font);fill:var(--muted)}
.tbl{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px;display:none}.tbl.show{display:table}
.tbl th,.tbl td{border-bottom:1px solid var(--line);padding:6px 8px;text-align:right}.tbl th:first-child,.tbl td:first-child{text-align:left}`,
body:`<div class="tb"><h1 id="t"></h1><span class="muted" style="font-size:12px" id="up"></span></div><div class="main"><div class="tiles" id="tiles"></div><div class="card chart" id="ch"><div class="chh"><b id="cht"></b><button class="btn" id="tt">Show table</button></div><div id="plot"></div><div class="tip" id="tip"></div><table class="tbl" id="tbl"></table></div></div>`,
js:`function fv(v,u){var s=Math.abs(v)>=1000?Math.round(v).toLocaleString('en-US'):(Math.round(v*10)/10).toLocaleString('en-US');return u==='$'?'$'+s:u==='%'?s+'%':s}
document.getElementById('t').textContent=DATA.title;document.getElementById('up').textContent=DATA.updated||'';
var h='';DATA.kpis.forEach(function(k){var v=k.values,last=v[v.length-1],prev=v[v.length-2],ch=prev?(last-prev)/Math.abs(prev)*100:0,good=k.lowerIsBetter?ch<=0:ch>=0;
var mn=Math.min.apply(null,v),mx=Math.max.apply(null,v),pts=v.map(function(x,i){return(i/(v.length-1)*100).toFixed(1)+','+(30-(mx===mn?15:(x-mn)/(mx-mn)*26)-2).toFixed(1)}).join(' ');
h+='<div class="card tile"><div class="tl">'+SB.esc(k.name)+'</div><div class="tv">'+fv(last,k.unit)+'</div><div class="td '+(good?'up':'down')+'">'+(ch>=0?'&#9650; ':'&#9660; ')+Math.abs(ch).toFixed(1)+'% vs last month</div><svg class="spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+pts+'" fill="none" stroke="#4a62e0" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg></div>'});
document.getElementById('tiles').innerHTML=h;
var K=DATA.kpis.filter(function(k){return k.name===DATA.chart})[0]||DATA.kpis[0];document.getElementById('cht').textContent=K.name+' by month';
function draw(){var W=document.getElementById('plot').clientWidth||600,H=Math.max(160,Math.min(260,W*.4)),pl=50,pb=22,pt=8,v=K.values,raw=Math.max.apply(null,v)/3,p10=Math.pow(10,Math.floor(Math.log10(raw))),stp=[1,2,2.5,5,10].map(function(m){return m*p10}).filter(function(x){return x>=raw})[0],mx=stp*3,n=v.length,bw=(W-pl)/n,s='<svg width="'+W+'" height="'+H+'" role="img" aria-label="'+SB.esc(K.name)+' by month">';
for(var g=0;g<=3;g++){var y=pt+(H-pt-pb)*(1-g/3);s+='<line x1="'+pl+'" x2="'+W+'" y1="'+y+'" y2="'+y+'" stroke="#eceef2"/><text x="'+(pl-8)+'" y="'+(y+4)+'" text-anchor="end">'+fv(mx*g/3,K.unit)+'</text>'}
v.forEach(function(x,i){var bh=(H-pt-pb)*x/mx,bx=pl+i*bw+bw*.22,w=bw*.56,by=H-pb-bh,r=Math.min(4,w/2);s+='<path d="M'+bx+','+(H-pb)+'V'+(by+r)+'Q'+bx+','+by+' '+(bx+r)+','+by+'H'+(bx+w-r)+'Q'+(bx+w)+','+by+' '+(bx+w)+','+(by+r)+'V'+(H-pb)+'Z" fill="#4a62e0"/><rect x="'+(pl+i*bw)+'" y="'+pt+'" width="'+bw+'" height="'+(H-pt-pb)+'" fill="transparent" data-i="'+i+'"/><text x="'+(bx+w/2)+'" y="'+(H-6)+'" text-anchor="middle">'+SB.esc(DATA.months[i]||'')+'</text>'});
document.getElementById('plot').innerHTML=s+'</svg>'}
draw();window.addEventListener('resize',draw);
var tip=document.getElementById('tip'),ch=document.getElementById('ch');
ch.addEventListener('mousemove',function(e){var r=e.target.closest('rect[data-i]');if(!r){tip.style.display='none';return}var i=+r.dataset.i,b=ch.getBoundingClientRect(),rb=r.getBoundingClientRect();tip.innerHTML='<b>'+SB.esc(DATA.months[i]||'')+'</b> '+fv(K.values[i],K.unit);tip.style.left=(rb.left-b.left+rb.width/2)+'px';tip.style.top=(e.clientY-b.top)+'px';tip.style.display='block'});
ch.addEventListener('mouseleave',function(){tip.style.display='none'});
var t='<tr><th>Month</th>'+DATA.kpis.map(function(k){return'<th>'+SB.esc(k.name)+'</th>'}).join('')+'</tr>';DATA.months.forEach(function(m,i){t+='<tr><td>'+SB.esc(m)+'</td>'+DATA.kpis.map(function(k){return'<td>'+fv(k.values[i],k.unit)+'</td>'}).join('')+'</tr>'});document.getElementById('tbl').innerHTML=t;
document.getElementById('tt').onclick=function(){var x=document.getElementById('tbl');x.classList.toggle('show');this.textContent=x.classList.contains('show')?'Hide table':'Show table'};`});

// 7. CLASS SCHEDULE AND HOMEWORK BOARD
T.push({id:'tool-class-schedule',title:'Class Schedule and Homework',
data:{title:'Class 6B',days:['Mon','Tue','Wed','Thu','Fri'],periods:['8:00','9:00','10:15','11:15','12:30'],subjects:{Math:'#4a62e0',English:'#c2410c',Science:'#1a8f5a',History:'#8b5cf6',Art:'#db2777',PE:'#0891b2',Music:'#ca8a04'},schedule:[['Math','English','Science','History','Math'],['English','Math','Art','Math','Science'],['Science','PE','Math','English','Music'],['History','Science','English','PE','English'],['Art','Music','History','Science','PE']],homework:[{subject:'Math',task:'Workbook page 42, problems 1-10',due:'Mon'},{subject:'English',task:'Read chapter 3 and write a short summary',due:'Wed'},{subject:'Science',task:'Bring a leaf for the plant project',due:'Thu'},{subject:'History',task:'Timeline poster, draft version',due:'Fri'}]},
css:`.lay{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(220px,1fr);gap:12px;align-items:start}
.sch{overflow:auto;padding:10px}
.grid{display:grid;gap:4px;min-width:430px}
.gh{font-size:12px;font-weight:700;color:var(--muted);text-align:center;padding:4px;border-radius:6px}
.gh.today{background:var(--brand-soft);color:var(--brand)}
.tm{font-size:12px;color:var(--muted);padding:8px 4px;text-align:right}
.cl{border-radius:7px;padding:8px 6px;font-size:12px;font-weight:600;text-align:center;border-left:3px solid;background:#f7f8fa}
.hw{padding:12px}.hw h2{font-size:14px;margin:0 0 8px}
.hi{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--line)}
.hi:first-of-type{border-top:0}
.hs{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.03em}
.hd{font-size:12px;color:var(--muted)}
.hi label{flex:1;cursor:pointer}
@media (max-width:700px){.lay{grid-template-columns:1fr}}`,
body:`<div class="tb"><h1 id="t"></h1><span class="muted" style="font-size:12px" id="hl"></span></div><div class="main"><div class="lay"><div class="card sch"><div class="grid" id="g"></div></div><div class="card hw"><h2>Homework</h2><div id="hw"></div><div class="note" style="margin-top:8px">Ticks are saved in this browser only.</div></div></div></div>`,
js:`var st=SB.load({done:{}});var D=DATA.days,ti=(new Date().getDay()+6)%7,today=SB.DAYS[ti];
document.getElementById('t').textContent=DATA.title;
var g=document.getElementById('g');g.style.gridTemplateColumns='52px repeat('+D.length+',minmax(70px,1fr))';var h='<div></div>';D.forEach(function(d){h+='<div class="gh'+(d===today?' today':'')+'">'+SB.esc(d)+'</div>'});
DATA.periods.forEach(function(p,pi){h+='<div class="tm">'+SB.esc(p)+'</div>';D.forEach(function(d,di){var s=(DATA.schedule[pi]||[])[di]||'',c=DATA.subjects[s]||'#9aa1ad';h+=s?'<div class="cl" style="border-color:'+c+';color:'+c+'">'+SB.esc(s)+'</div>':'<div></div>'})});g.innerHTML=h;
function hwKey(x){return x.subject+'|'+x.task}
function renderHw(){var o='',left=0;DATA.homework.forEach(function(x,i){var k=hwKey(x),dn=!!st.done[k],c=DATA.subjects[x.subject]||'#6b7280';if(!dn)left++;o+='<div class="hi"><input type="checkbox" class="chk" id="h'+i+'" data-k="'+SB.esc(k)+'"'+(dn?' checked':'')+'><label for="h'+i+'"><div class="hs" style="color:'+c+'">'+SB.esc(x.subject)+'</div><div class="'+(dn?'done':'')+'">'+SB.esc(x.task)+'</div><div class="hd">Due '+SB.esc(x.due)+'</div></label></div>'});document.getElementById('hw').innerHTML=o;document.getElementById('hl').textContent=left?left+' homework left':'All homework done'}
document.getElementById('hw').addEventListener('change',function(e){var k=e.target.dataset.k;if(!k)return;if(e.target.checked)st.done[k]=1;else delete st.done[k];SB.save(st);renderHw()});
SB.menu({get:function(){return st},set:function(d){st=d;SB.save(st);renderHw()},reset:function(){st={done:{}};SB.save(st);renderHw()}});renderHw();`});

// 8. MEAL PLANNER WITH SHOPPING LIST
T.push({id:'tool-meal-planner',title:'Meal Planner',
data:{title:'Meal Planner',meals:['Breakfast','Lunch','Dinner'],starter:{Mon:['Oatmeal with berries','Chicken salad','Pasta primavera'],Tue:['Yogurt and granola','Leftover pasta','Tacos'],Wed:['Eggs on toast','Lentil soup','Salmon and rice']},shopping:['Berries','Chicken breast','Tortillas','Salmon','Lentils','Greek yogurt']},
css:`.lay{display:grid;grid-template-columns:minmax(0,2fr) minmax(210px,1fr);gap:12px;align-items:start}
.mp{overflow:auto;padding:10px}
table{border-collapse:separate;border-spacing:4px;width:100%;min-width:420px}
th{font-size:12px;color:var(--muted);font-weight:600;text-align:left;padding:2px 4px}
td.d{font-size:12px;font-weight:700;width:44px;color:var(--muted)}
td.d.today{color:var(--brand)}
td input{width:100%;border:1px solid transparent;background:#f7f8fa;border-radius:7px;padding:6px 8px;min-width:90px}
td input:focus{outline:none;border-color:var(--brand);background:#fff}
.sl{padding:12px}.sl h2{font-size:14px;margin:0 0 6px;display:flex;justify-content:space-between;align-items:center}
.si{display:flex;gap:8px;align-items:center;padding:5px 0}
.si label{flex:1;cursor:pointer;word-break:break-word}
.si .x{visibility:hidden}.si:hover .x{visibility:visible}
@media (max-width:700px){.lay{grid-template-columns:1fr}}`,
body:`<div class="tb"><h1 id="t"></h1><button class="btn icon" id="prev" aria-label="Previous week">&#8249;</button><button class="btn" id="now">This week</button><button class="btn icon" id="next" aria-label="Next week">&#8250;</button></div>
<div class="main"><div class="lay"><div class="card mp"><table><thead id="mh"></thead><tbody id="mb"></tbody></table></div><div class="card sl"><h2>Shopping list <button class="btn" id="clr" style="font-size:12px;padding:3px 8px">Clear checked</button></h2><div id="sl"></div><form class="add" id="sa"><input placeholder="Add item" aria-label="Add shopping item"><button class="btn icon" aria-label="Add">+</button></form></div></div><div class="note">Saved in this browser only.</div></div>`,
js:`function fresh(){return{weeks:{},shop:DATA.shopping.map(function(s){return{id:SB.id(),t:s,d:false}})}}
var st=SB.load(fresh()),off=0;function wk(){var k=SB.iso(SB.addDays(SB.monday(new Date()),off*7));if(!st.weeks[k]){var w={};SB.DAYS.forEach(function(d){w[d]=off===0&&!st.started?(DATA.starter[d]||[]).slice():[]});if(off===0)st.started=true;st.weeks[k]=w;SB.save(st)}return st.weeks[k]}
function render(){var m=SB.addDays(SB.monday(new Date()),off*7),ti=SB.iso(new Date());document.getElementById('t').innerHTML=SB.esc(DATA.title)+'<span class="sub">'+SB.fmt(m)+' - '+SB.fmt(SB.addDays(m,6))+'</span>';
document.getElementById('mh').innerHTML='<tr><th></th>'+DATA.meals.map(function(x){return'<th>'+SB.esc(x)+'</th>'}).join('')+'</tr>';var w=wk(),b='';
SB.DAYS.forEach(function(d,i){b+='<tr><td class="d'+(SB.iso(SB.addDays(m,i))===ti?' today':'')+'">'+d+'</td>';DATA.meals.forEach(function(x,j){b+='<td><input data-d="'+d+'" data-j="'+j+'" value="'+SB.esc((w[d]||[])[j]||'')+'" placeholder="-" aria-label="'+d+' '+SB.esc(x)+'"></td>'});b+='</tr>'});document.getElementById('mb').innerHTML=b;renderShop()}
function renderShop(){var o='';st.shop.forEach(function(s){o+='<div class="si"><input type="checkbox" class="chk" id="s'+s.id+'" data-id="'+s.id+'"'+(s.d?' checked':'')+'><label for="s'+s.id+'" class="'+(s.d?'done':'')+'">'+SB.esc(s.t)+'</label><button class="x" data-del="'+s.id+'" aria-label="Delete">&times;</button></div>'});document.getElementById('sl').innerHTML=o||'<div class="muted" style="font-size:13px">Nothing to buy.</div>'}
document.getElementById('mb').addEventListener('input',function(e){var i=e.target;if(!i.dataset.d)return;var w=wk();w[i.dataset.d]=w[i.dataset.d]||[];w[i.dataset.d][+i.dataset.j]=i.value;SB.save(st)});
document.getElementById('sl').addEventListener('change',function(e){var id=e.target.dataset.id;st.shop.forEach(function(s){if(s.id===id)s.d=e.target.checked});SB.save(st);renderShop()});
document.getElementById('sl').addEventListener('click',function(e){var x=e.target.closest('[data-del]');if(!x)return;st.shop=st.shop.filter(function(s){return s.id!==x.dataset.del});SB.save(st);renderShop()});
document.getElementById('sa').onsubmit=function(e){e.preventDefault();var i=this.querySelector('input'),v=i.value.trim();if(!v)return;st.shop.push({id:SB.id(),t:v,d:false});i.value='';SB.save(st);renderShop()};
document.getElementById('clr').onclick=function(){st.shop=st.shop.filter(function(s){return!s.d});SB.save(st);renderShop()};
document.getElementById('prev').onclick=function(){off--;render()};document.getElementById('next').onclick=function(){off++;render()};document.getElementById('now').onclick=function(){off=0;render()};
SB.menu({get:function(){return st},set:function(d){st=d;SB.save(st);render()},reset:function(){st=fresh();SB.save(st);off=0;render()}});render();`});
module.exports=T;
