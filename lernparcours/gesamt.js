// Zählt die verschiedenen Aufgaben aller Themen (für info.js). Aufruf: node gesamt.js 20000 (Versuche je Schritt, dauert zwei Minuten)
global.window=global;const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('index.html','utf8'),L=[...src.matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
global.document={addEventListener(){},querySelector(){return null},createElement(){return{style:{},setAttribute(){},appendChild(){}}},head:{insertAdjacentHTML(){},appendChild(){}},documentElement:{classList:{add(){},toggle(){}}},body:{}};global.location={hostname:'x',search:'',pathname:''};global.addEventListener=()=>{};global.matchMedia=()=>({matches:false,addEventListener(){}});
for(const f of L){if(!/themen|kern|verben|figuren|lesen|verstehen|formate|konstr|online|verben|gse|vokab/.test(f))continue;try{vm.runInThisContext(fs.readFileSync(f,'utf8'),f)}catch(e){console.log('!',f,e.message.slice(0,80))}}
const N=+process.argv[2]||3000;let G=0,S=0;const F={},kl=[];
for(const id in BT_THEMEN){const B=BT_THEMEN[id];if(!B.SCHRITTE)continue;const f=B.FACH||'mathe';for(const s of B.SCHRITTE){const M=new Set();for(let i=0;i<N;i++){let a;try{a=B.aufgabe(s.k,null,true)}catch(e){break}
const l=a.wahl?(a.wahl[a.l]||{}).n||JSON.stringify(a.l):a.wort||JSON.stringify(a.l??a.e??'');M.add(JSON.stringify([a.lese||a.hoer||a.wahl&&!a.text?a.auf:'',a.t,a.text,a.hoer,a.weg,a.zeilen,a.ord&&[...a.ord].sort(),a.g,a.uhr,a.satz&&a.wahl.map(x=>x.n),l]))}
if(!M.size){console.log('leer',s.k);continue}G+=M.size;S++;F[f]=(F[f]||0)+M.size;kl.push([M.size,s.k])}}
console.log('Themen',Object.keys(BT_THEMEN).length,'Schritte',S,'Aufgaben',G,F,'gesättigt (>90% neu):',kl.filter(x=>x[0]>.9*N).length);
