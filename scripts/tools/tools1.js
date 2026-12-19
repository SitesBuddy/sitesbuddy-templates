const T=[];
// 1. WEEKLY PLANNER
T.push({id:'tool-weekly-planner',title:'Weekly Planner',
data:{title:'Weekly Planner',starter:{Mon:['Plan the week','Reply to emails'],Tue:['Team call at 10:00'],Wed:['Gym'],Thu:['Grocery shopping'],Fri:['Review goals'],Sat:['Family time'],Sun:['Rest and reset']}},
css:`.wk{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.day{padding:10px;display:flex;flex-direction:column;min-height:170px}
.day.today{border-color:var(--brand);box-shadow:0 0 0 1px var(--brand)}
.dh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px}
.dh b{font-size:13px}.dh span{font-size:12px;color:var(--muted)}
.it{display:flex;gap:7px;align-items:flex-start;padding:4px 0}
.it label{flex:1;min-width:0;word-break:break-word;cursor:pointer}
.it .x{visibility:hidden}.it:hover .x{visibility:visible}
.prog{display:flex;align-items:center;gap:10px;margin-bottom:12px}.prog .bar{flex:1}
@media (max-width:480px){.wk{grid-template-columns:1fr}.day{min-height:0}}`,
body:`<div class="tb"><h1 id="t"></h1><button class="btn icon" id="prev" aria-label="Previous week">&#8249;</button><button class="btn" id="now">This week</button><button class="btn icon" id="next" aria-label="Next week">&#8250;</button></div>
<div class="main"><div class="prog"><span class="muted" id="pl"></span><div class="bar"><i id="pb"></i></div></div><div class="wk" id="wk"></div><div class="note">Saved in this browser only.</div></div>`,
js:`var st=SB.load({weeks:{}}),off=0;
function wkKey(){return SB.iso(SB.addDays(SB.monday(new Date()),off*7))}
function week(){var k=wkKey();if(!st.weeks[k]){var w={};SB.DAYS.forEach(function(d){w[d]=off===0&&!st.started?(DATA.starter[d]||[]).map(function(t){return{id:SB.id(),t:t,d:false}}):[]});if(off===0)st.started=true;st.weeks[k]=w;SB.save(st)}return st.weeks[k]}
function render(){document.getElementById('t').innerHTML=SB.esc(DATA.title)+'<span class="sub">'+SB.fmt(SB.addDays(SB.monday(new Date()),off*7))+' - '+SB.fmt(SB.addDays(SB.monday(new Date()),off*7+6))+'</span>';
var w=week(),m=SB.addDays(SB.monday(new Date()),off*7),tot=0,dn=0,h='';
SB.DAYS.forEach(function(d,i){var dt=SB.addDays(m,i),today=SB.iso(dt)===SB.iso(new Date());h+='<div class="card day'+(today?' today':'')+'"><div class="dh"><b>'+d+'</b><span>'+SB.fmt(dt)+'</span></div>';
w[d].forEach(function(it){tot++;if(it.d)dn++;h+='<div class="it"><input type="checkbox" class="chk" id="c'+it.id+'" data-d="'+d+'" data-i="'+it.id+'"'+(it.d?' checked':'')+'><label for="c'+it.id+'" class="'+(it.d?'done':'')+'">'+SB.esc(it.t)+'</label><button class="x" data-del="'+it.id+'" data-d="'+d+'" aria-label="Delete">&times;</button></div>'});
h+='<form class="add" data-d="'+d+'"><input placeholder="Add task" aria-label="Add task for '+d+'"><button class="btn icon" aria-label="Add">+</button></form></div>'});
document.getElementById('wk').innerHTML=h;document.getElementById('pl').textContent=dn+' of '+tot+' done';document.getElementById('pb').style.width=(tot?dn/tot*100:0)+'%'}
document.getElementById('wk').addEventListener('change',function(e){var c=e.target;if(!c.dataset.i)return;week()[c.dataset.d].forEach(function(it){if(it.id===c.dataset.i)it.d=c.checked});SB.save(st);render()});
document.getElementById('wk').addEventListener('click',function(e){var b=e.target.closest('[data-del]');if(!b)return;var w=week();w[b.dataset.d]=w[b.dataset.d].filter(function(it){return it.id!==b.dataset.del});SB.save(st);render()});
document.getElementById('wk').addEventListener('submit',function(e){e.preventDefault();var f=e.target,v=f.querySelector('input').value.trim();if(!v)return;week()[f.dataset.d].push({id:SB.id(),t:v,d:false});SB.save(st);render();var n=document.querySelector('form[data-d="'+f.dataset.d+'"] input');n&&n.focus()});
document.getElementById('prev').onclick=function(){off--;render()};document.getElementById('next').onclick=function(){off++;render()};document.getElementById('now').onclick=function(){off=0;render()};
SB.menu({get:function(){return st},set:function(d){st=d;SB.save(st);render()},reset:function(){st={weeks:{}};SB.save(st);off=0;render()}});render();`});

// 2. HABIT TRACKER
T.push({id:'tool-habit-tracker',title:'Habit Tracker',
data:{title:'Habit Tracker',habits:['Drink 8 glasses of water','Read 20 minutes','Walk 30 minutes','Sleep by 11 PM']},
css:`table{border-collapse:separate;border-spacing:0;width:100%;min-width:520px}
th,td{padding:8px 6px;text-align:center;border-bottom:1px solid var(--line)}
th{font-size:12px;color:var(--muted);font-weight:600}
th.today{color:var(--brand)}
td.h{text-align:left;font-weight:500;min-width:150px}
.dot{width:26px;height:26px;border-radius:8px;border:1.5px solid #cfd4dd;background:#fff;display:inline-grid;place-content:center;padding:0}
.dot.on{background:var(--brand);border-color:var(--brand)}
.dot.on::after{content:"";width:10px;height:6px;border:2px solid #fff;border-top:0;border-right:0;transform:rotate(-45deg) translate(1px,-1px)}
.streak{font-size:12px;color:var(--muted);white-space:nowrap}
.wrap{padding:6px 12px 12px;overflow:auto}
.sum{display:flex;align-items:center;gap:10px;margin-bottom:12px}.sum .bar{flex:1}
td .x{visibility:hidden}tr:hover td .x{visibility:visible}`,
body:`<div class="tb"><h1 id="t"></h1><button class="btn icon" id="prev" aria-label="Previous week">&#8249;</button><button class="btn" id="now">This week</button><button class="btn icon" id="next" aria-label="Next week">&#8250;</button></div>
<div class="main"><div class="sum"><span class="muted" id="sl"></span><div class="bar"><i id="sb"></i></div></div><div class="card wrap"><table><thead id="th"></thead><tbody id="tb"></tbody></table><form class="add" id="add"><input placeholder="Add a habit" aria-label="Add a habit"><button class="btn">Add</button></form></div><div class="note">Saved in this browser only.</div></div>`,
js:`var st=SB.load({habits:DATA.habits.map(function(h){return{id:SB.id(),n:h}}),done:{}}),off=0;
function streak(h){var n=0,d=new Date();if(!st.done[h.id+'|'+SB.iso(d)])d=SB.addDays(d,-1);while(st.done[h.id+'|'+SB.iso(d)]){n++;d=SB.addDays(d,-1)}return n}
function render(){var m=SB.addDays(SB.monday(new Date()),off*7),ti=SB.iso(new Date());
document.getElementById('t').innerHTML=SB.esc(DATA.title)+'<span class="sub">'+SB.fmt(m)+' - '+SB.fmt(SB.addDays(m,6))+'</span>';
var h='<tr><th></th>';SB.DAYS.forEach(function(d,i){var dt=SB.addDays(m,i);h+='<th class="'+(SB.iso(dt)===ti?'today':'')+'">'+d+'<br>'+dt.getDate()+'</th>'});document.getElementById('th').innerHTML=h+'<th>Streak</th><th></th></tr>';
var b='',tot=0,dn=0;st.habits.forEach(function(x){b+='<tr><td class="h">'+SB.esc(x.n)+'</td>';SB.DAYS.forEach(function(d,i){var k=x.id+'|'+SB.iso(SB.addDays(m,i)),on=!!st.done[k];tot++;if(on)dn++;b+='<td><button class="dot'+(on?' on':'')+'" data-k="'+k+'" aria-label="'+SB.esc(x.n)+' '+d+'" aria-pressed="'+on+'"></button></td>'});var s=streak(x);b+='<td class="streak">'+(s?s+' day'+(s>1?'s':''):'-')+'</td><td><button class="x" data-del="'+x.id+'" aria-label="Delete habit">&times;</button></td></tr>'});
document.getElementById('tb').innerHTML=b;document.getElementById('sl').textContent=dn+' of '+tot+' check-ins this week';document.getElementById('sb').style.width=(tot?dn/tot*100:0)+'%'}
document.getElementById('tb').onclick=function(e){var d=e.target.closest('[data-k]');if(d){var k=d.dataset.k;if(st.done[k])delete st.done[k];else st.done[k]=1;SB.save(st);render();return}var x=e.target.closest('[data-del]');if(x){st.habits=st.habits.filter(function(h){return h.id!==x.dataset.del});SB.save(st);render()}};
document.getElementById('add').onsubmit=function(e){e.preventDefault();var i=this.querySelector('input'),v=i.value.trim();if(!v)return;st.habits.push({id:SB.id(),n:v});i.value='';SB.save(st);render()};
document.getElementById('prev').onclick=function(){off--;render()};document.getElementById('next').onclick=function(){off++;render()};document.getElementById('now').onclick=function(){off=0;render()};
SB.menu({get:function(){return st},set:function(d){st=d;SB.save(st);render()},reset:function(){st={habits:DATA.habits.map(function(h){return{id:SB.id(),n:h}}),done:{}};SB.save(st);render()}});render();`});

// 3. PROJECT BOARD
T.push({id:'tool-project-board',title:'Project Board',
data:{title:'Project Board',columns:['To do','Doing','Done'],cards:[['Write the brief','Collect photos','Book the venue'],['Design the homepage'],['Set up Google Site']]},
css:`.board{display:grid;grid-template-columns:repeat(3,minmax(200px,1fr));gap:12px;align-items:start;min-width:min-content}
.col{padding:10px;background:#eef0f4;border:0;min-height:200px}
.col.over{outline:2px dashed var(--brand);outline-offset:-2px}
.ch{display:flex;justify-content:space-between;font-weight:700;font-size:13px;margin:2px 2px 8px}
.ch span{background:#fff;border-radius:99px;padding:0 8px;font-weight:600;color:var(--muted);font-size:12px}
.kc{background:#fff;border:1px solid var(--line);border-radius:9px;padding:8px 8px 6px;margin-bottom:8px;cursor:grab;box-shadow:0 1px 2px rgba(20,25,40,.04)}
.kc.drag{opacity:.4}
.kt{outline:none;word-break:break-word;min-height:1.4em}
.kt:focus{background:var(--brand-soft);border-radius:4px}
.ka{display:flex;gap:2px;justify-content:flex-end;margin-top:4px}
.ka button{border:0;background:none;color:#9aa1ad;padding:1px 5px;border-radius:5px;font-size:13px}
.ka button:hover{background:var(--soft);color:var(--ink)}
.col:last-child .kt{color:var(--muted)}
@media (max-width:640px){.board{grid-template-columns:1fr}}`,
body:`<div class="tb"><h1 id="t"></h1></div><div class="main"><div class="board" id="bd"></div><div class="note">Drag cards between columns or use the arrows. Click a card's text to edit it. Saved in this browser only.</div></div>`,
js:`function fresh(){return{cols:DATA.columns.map(function(c,i){return{n:c,cards:(DATA.cards[i]||[]).map(function(t){return{id:SB.id(),t:t}})}})}}
var st=SB.load(fresh()),dragId=null;
function find(id){for(var c=0;c<st.cols.length;c++)for(var i=0;i<st.cols[c].cards.length;i++)if(st.cols[c].cards[i].id===id)return[c,i];return null}
function move(id,to,idx){var p=find(id);if(!p)return;var cd=st.cols[p[0]].cards.splice(p[1],1)[0];var a=st.cols[to].cards;a.splice(idx==null?a.length:idx,0,cd);SB.save(st);render()}
function render(){document.getElementById('t').textContent=DATA.title;var h='';st.cols.forEach(function(c,ci){h+='<div class="card col" data-c="'+ci+'"><div class="ch">'+SB.esc(c.n)+' <span>'+c.cards.length+'</span></div>';
c.cards.forEach(function(k){h+='<div class="kc" draggable="true" data-id="'+k.id+'"><div class="kt" contenteditable="true" spellcheck="false">'+SB.esc(k.t)+'</div><div class="ka">'+(ci>0?'<button data-mv="-1" aria-label="Move left">&#8592;</button>':'')+(ci<st.cols.length-1?'<button data-mv="1" aria-label="Move right">&#8594;</button>':'')+'<button data-del aria-label="Delete">&times;</button></div></div>'});
h+='<form class="add" data-c="'+ci+'"><input placeholder="Add a card" aria-label="Add a card to '+SB.esc(c.n)+'"><button class="btn icon" aria-label="Add">+</button></form></div>'});document.getElementById('bd').innerHTML=h}
var bd=document.getElementById('bd');
bd.addEventListener('click',function(e){var kc=e.target.closest('.kc');if(!kc)return;var mv=e.target.closest('[data-mv]');var p=find(kc.dataset.id);if(mv){move(kc.dataset.id,p[0]+(+mv.dataset.mv));return}if(e.target.closest('[data-del]')){st.cols[p[0]].cards.splice(p[1],1);SB.save(st);render()}});
bd.addEventListener('focusout',function(e){if(!e.target.classList.contains('kt'))return;var p=find(e.target.closest('.kc').dataset.id);var v=e.target.textContent.trim();if(!v){st.cols[p[0]].cards.splice(p[1],1);SB.save(st);render();return}st.cols[p[0]].cards[p[1]].t=v;SB.save(st)});
bd.addEventListener('keydown',function(e){if(e.target.classList.contains('kt')&&e.key==='Enter'){e.preventDefault();e.target.blur()}});
bd.addEventListener('submit',function(e){e.preventDefault();var f=e.target,v=f.querySelector('input').value.trim();if(!v)return;st.cols[+f.dataset.c].cards.push({id:SB.id(),t:v});SB.save(st);render();bd.querySelector('form[data-c="'+f.dataset.c+'"] input').focus()});
bd.addEventListener('dragstart',function(e){var kc=e.target.closest&&e.target.closest('.kc');if(!kc)return;dragId=kc.dataset.id;kc.classList.add('drag');try{e.dataTransfer.setData('text/plain',dragId)}catch(x){}});
bd.addEventListener('dragend',function(){dragId=null;render()});
bd.addEventListener('dragover',function(e){var c=e.target.closest('.col');if(!c||!dragId)return;e.preventDefault();bd.querySelectorAll('.col').forEach(function(x){x.classList.toggle('over',x===c)})});
bd.addEventListener('drop',function(e){var c=e.target.closest('.col');if(!c||!dragId)return;e.preventDefault();var idx=null,cards=[].slice.call(c.querySelectorAll('.kc'));for(var i=0;i<cards.length;i++){var r=cards[i].getBoundingClientRect();if(e.clientY<r.top+r.height/2){idx=i;break}}var id=dragId;dragId=null;var p=find(id);if(p&&p[0]===+c.dataset.c&&idx!=null&&idx>p[1])idx--;move(id,+c.dataset.c,idx)});
SB.menu({get:function(){return st},set:function(d){st=d;SB.save(st);render()},reset:function(){st=fresh();SB.save(st);render()}});render();`});

// 4. GOAL TRACKER
T.push({id:'tool-goal-tracker',title:'Goal Tracker',
data:{title:'Goal Tracker',goals:[{name:'Save for a trip',current:850,target:2000,unit:'$',step:50},{name:'Books read this year',current:7,target:24,unit:'books',step:1},{name:'Online course lessons',current:12,target:30,unit:'lessons',step:1},{name:'Run distance this month',current:32,target:80,unit:'miles',step:2}]},
css:`.goals{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}
.g{padding:14px}.gh{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}
.gn{font-weight:700;word-break:break-word}.gp{font-size:24px;font-weight:700;margin:8px 0 2px}
.gp small{font-size:13px;color:var(--muted);font-weight:500}
.g .bar{height:10px;margin:8px 0 10px}
.g.won .bar>i{background:var(--ok)}
.gc{display:flex;gap:6px;align-items:center}
.gc input{width:90px;border:1px solid var(--line);border-radius:8px;padding:4px 8px}
.newg{padding:14px;display:grid;gap:6px}
.newg input{border:1px solid var(--line);border-radius:8px;padding:5px 8px;min-width:0}
.newg .r{display:flex;gap:6px}.newg .r input{flex:1}
.badge{font-size:12px;color:var(--ok);font-weight:600}`,
body:`<div class="tb"><h1 id="t"></h1></div><div class="main"><div class="goals" id="gs"></div><div class="note">Saved in this browser only.</div></div>`,
js:`function fresh(){return{goals:DATA.goals.map(function(g){var x=JSON.parse(JSON.stringify(g));x.id=SB.id();return x})}}
var st=SB.load(fresh());
function num(n,u){var s=(Math.round(n*100)/100).toLocaleString('en-US');return u==='$'?'$'+s:s}
function render(){document.getElementById('t').textContent=DATA.title;var h='';st.goals.forEach(function(g){var p=g.target?Math.min(100,g.current/g.target*100):0,won=g.current>=g.target;
h+='<div class="card g'+(won?' won':'')+'" data-id="'+g.id+'"><div class="gh"><div class="gn">'+SB.esc(g.name)+'</div><button class="x" data-del aria-label="Delete goal">&times;</button></div><div class="gp">'+num(g.current,g.unit)+' <small>of '+num(g.target,g.unit)+(g.unit&&g.unit!=='$'?' '+SB.esc(g.unit):'')+'</small></div><div class="bar"><i style="width:'+p+'%"></i></div><div class="gc"><button class="btn icon" data-s="-1" aria-label="Decrease">&minus;</button><button class="btn icon" data-s="1" aria-label="Increase">+</button><input type="number" step="any" value="'+g.current+'" aria-label="Current amount"><span class="'+(won?'badge':'muted')+'" style="margin-left:auto;font-size:12px">'+(won?'Reached!':Math.round(p)+'%')+'</span></div></div>'});
h+='<form class="card newg" id="ng"><b>New goal</b><input name="n" placeholder="Goal name" required><div class="r"><input name="t" type="number" step="any" placeholder="Target" required><input name="u" placeholder="Unit ($, books...)"></div><button class="btn pri">Add goal</button></form>';
document.getElementById('gs').innerHTML=h}
var gs=document.getElementById('gs');function G(el){var id=el.closest('[data-id]').dataset.id;return st.goals.filter(function(g){return g.id===id})[0]}
gs.addEventListener('click',function(e){var s=e.target.closest('[data-s]');if(s){var g=G(s);g.current=Math.max(0,Math.round((g.current+(+s.dataset.s)*(g.step||1))*100)/100);SB.save(st);render();return}if(e.target.closest('[data-del]')){var d=G(e.target);st.goals=st.goals.filter(function(x){return x!==d});SB.save(st);render()}});
gs.addEventListener('change',function(e){if(e.target.type==='number'&&e.target.closest('[data-id]')){var g=G(e.target);var v=parseFloat(e.target.value);if(!isNaN(v)){g.current=Math.max(0,v);SB.save(st);render()}}});
gs.addEventListener('submit',function(e){e.preventDefault();var f=e.target;var t=parseFloat(f.t.value);if(!f.n.value.trim()||!(t>0))return;st.goals.push({id:SB.id(),name:f.n.value.trim(),current:0,target:t,unit:f.u.value.trim(),step:t>=200?Math.round(t/40):1});SB.save(st);render()});
SB.menu({get:function(){return st},set:function(d){st=d;SB.save(st);render()},reset:function(){st=fresh();SB.save(st);render()}});render();`});
module.exports=T;
