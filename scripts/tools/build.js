// node scripts/tools/build.js  (from repo root) -> widgets/tool-*/base.html
const fs=require('fs'),path=require('path');const {page}=require('./base.js');
const T=[...require('./tools1.js'),...require('./tools2.js')];
for(const t of T){const d=path.join('widgets',t.id);fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,'base.html'),page(t));console.log(t.id,fs.statSync(path.join(d,'base.html')).size)}
