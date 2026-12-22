(()=>{'use strict';
const API='https://script.google.com/macros/s/AKfycbwHV7-92FPb5Q7uPTFh0BnbFu5p26zv6o-_71xGf1BSQ5cuuZgHGKycvz68GA97qqJa/exec';
const app=document.getElementById('app'),$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=new TextEncoder(),H=new URLSearchParams(location.hash.slice(1)),kod=H.get('k')||'';
let B,A={},P={},who='',cur='1',otkr=new Set(),api,LS,tim,idet=false,oshibka=false,gotovoLoad=false;
const has=v=>Array.isArray(v)?v.length>0:!!v;
const hex=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const stop=t=>{app.innerHTML=`<p class="zhdi" role="alert">${t}</p>`};

async function start(){
  if(!kod)return stop('Ссылка неполная. Откройте её целиком, как прислали, или попросите прислать ещё раз.');
  try{
    const kl=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',enc.encode('c:'+kod)),'AES-GCM',false,['decrypt']);
    const r=await fetch(''+(await hex('f:'+kod)).slice(0,12)+'.bin?v=02f09136');if(!r.ok)throw new Error('set');
    const b=new Uint8Array(await r.arrayBuffer());
    let raw;try{raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},kl,b.slice(12))}catch{return stop('Ссылка не подходит. Проверьте, что она скопирована целиком.')}
    B=JSON.parse(new TextDecoder().decode(raw));
  }catch{return stop('Анкета не загрузилась. Проверьте интернет и обновите страницу.')}
  api=await hex('a:'+kod);LS='brif.'+api.slice(0,10);
  try{const s=JSON.parse(localStorage.getItem(LS)||'{}');P=s.P||{};A=s.A||{};who=s.who||''}catch{}
  const s=H.get('s');if(B.sec.some(x=>x.id===s)||s==='itog')cur=s;
  document.title=B.title;karkas();nakat(P);ekran();$('main').inert=true;
  await zagr();
  setInterval(()=>{if(!document.hidden)zagr()},60000);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)slat();else zagr()});
  addEventListener('online',()=>slat());
  addEventListener('hashchange',()=>{const h=new URLSearchParams(location.hash.slice(1));if((h.get('k')||'')!==kod)return location.reload();const s=h.get('s')||'1';if(s!==cur&&(s==='itog'||B.sec.some(x=>x.id===s))){cur=s;ekran(true)}});
}
async function zapros(o){const c=new AbortController(),t=setTimeout(()=>c.abort(),40000),body=JSON.stringify({a:api,...o});try{const r=await fetch(API,{method:'POST',credentials:'omit',body,signal:c.signal,keepalive:enc.encode(body).length<60000});const j=await r.json();if(!j.ok)throw new Error(j.e||'net');return j}finally{clearTimeout(t)}}
const nakat=p=>{for(const k in p)A[k]={...A[k],...p[k]}};
const lokal=()=>{try{localStorage.setItem(LS,JSON.stringify({P,A,who}))}catch{}};
async function zagr(){
  const v0=ver;try{const j=await zapros({op:'load'});if(v0!==ver&&gotovoLoad)return;const bylo=A;A=j.d;nakat(P);oshibka=false;gotovoLoad=true;lokal();
    const izm=[...new Set([...Object.keys(A),...Object.keys(bylo)])].filter(k=>JSON.stringify(A[k])!==JSON.stringify(bylo[k]));if(izm.length)svezhee(izm)
  }catch{oshibka=true}
  $('main').inert=false;if(Object.keys(P).length)slat();status();
}
const pechat=()=>{const f=document.activeElement;return f&&/INPUT|TEXTAREA/.test(f.tagName)&&f.closest('main')?f:null};
let zhdut=new Set();
function svezhee(ks){const f=pechat();if(!f&&(cur==='itog'||ks.length>30||ks.some(k=>k.startsWith('st.'))))return ekran();
  for(const k of ks){const i=B.sec.flatMap(s=>s.it).find(x=>k===x.id||k.startsWith(x.id+'.'));if(!i)continue;const e=$(`[data-b="${CSS.escape(k)}"]`),c=e||$(`[data-b="${CSS.escape(i.id)}"]`);if(!c)continue;
    if(f&&c.contains(f)){zhdut.add(k);continue}zhdut.delete(k);const b=document.activeElement,d=b&&c.contains(b)?b.dataset:0,sel=!d?0:d.v?`[data-v="${CSS.escape(d.v)}"][data-j="${d.j}"]`:d.nz?`[data-nz="${CSS.escape(d.nz)}"]`:d.ot?`[data-ot="${CSS.escape(d.ot)}"]`:0;obn(e&&!(A[k]||{}).x?k:i.id,sel)}
  schet()}
function put(k,f,v){ver++;const m=META[k];const d={};if(m&&m.def)for(const x in m.def)if(!A[k]||A[k][x]===undefined)d[x]=m.def[x];d[f]=v;P[k]={...P[k],...d};nakat({[k]:d});lokal();status();schet();clearTimeout(tim);tim=setTimeout(slat,900)}
async function slat(){
  clearTimeout(tim);if(idet)return;const ks=Object.keys(P).slice(0,40);if(!ks.length)return status();
  idet=true;status();const snap=JSON.parse(JSON.stringify(P));
  try{await zapros({op:'save',who,items:ks.map(k=>{const m=META[k]||najti(k);return{k,s:m.s,n:m.n||'',q:m.q||(A[k].a||''),p:snap[k],f:A[k].x?[['x','']]:vidno(k,m.f)}})});
    ks.forEach(k=>{for(const f in snap[k])if(P[k]&&JSON.stringify(P[k][f])===JSON.stringify(snap[k][f]))delete P[k][f];if(P[k]&&!Object.keys(P[k]).length)delete P[k]});oshibka=false;ver++;posl=new Date()}
  catch{oshibka=true}
  idet=false;lokal();status();
  if(Object.keys(P).length){clearTimeout(tim);tim=setTimeout(slat,oshibka?15000:300)}
}
let posl=null,ver=0;
function status(){const e=$('.st');if(!e)return;const zh=Object.keys(P).length>0;let t,c='';
  if(oshibka){t=zh?'Нет связи. Ответы целы, отправлю позже':'Нет связи';c='bad'}else if(zh||idet){t='Сохраняю…';c='zh'}
  else if(!gotovoLoad){t='Загружаю ответы…';c='zh'}else t=posl?'Сохранено в '+posl.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'}):'Сохраняется само';
  if(e.textContent!==t)e.textContent=t;e.className='st '+c}
addEventListener('beforeunload',e=>{if(Object.keys(P).length){slat();e.preventDefault()}});
const META={};
const podp=fs=>fs.map(f=>[f.k,/^Выберите/.test(f.l||'')?'':f.l||'']);
const najti=k=>{for(const s of B.sec)for(const i of s.it)if(k.startsWith(i.id+'.'))return META[k]={s:s.t,n:i.n,q:'',f:[[ 'a',i.name.l],...podp(i.f)]};return{s:'',q:k,f:[['c','']]}};
function opis(){
  for(const s of B.sec){META['st.'+s.id.replace('.','_')]={s:s.t,q:'Раздел заполнен',f:[['c','']]};
    for(const i of s.it){
      if(!i.kind){i.id=i.id||'q'+i.n;META[i.id]={s:s.t,n:i.n,q:i.q,f:[...podp(i.f),['z',''],['n','Кого спросить']]}}
      else if(i.kind==='rate')i.rows.forEach((r,j)=>META[i.id+'.'+j]={s:s.t,n:i.n,q:r[0],f:podp([i.col,i.extra].filter(Boolean))});
      else if(i.kind==='cards')i.rows.forEach((r,j)=>{const d=i.split?(r[1]?{a:r[1]}:0):i.id==='rest'?{a:r[0]}:0;META[i.id+'.'+j]={s:s.t,q:r[0],def:d,f:[...(i.split||i.id==='rest'?[['a',i.name.l]]:[]),...(i.off?[['z','']]:[]),...podp(i.f)]}});
    }}
  META['st.all']={s:'Итог',q:'Бриф заполнен',f:[['c','']]};
}
const vidno=(k,fs)=>{const a=A[k]||{};return has(a.z)?fs.filter(x=>x[0]==='z'||x[0]==='n'):fs.filter(x=>{if(x[0]==='n'&&!k.includes('.'))return false;const p=poleOp(k,x[0]);return!p||vid(p,a)})};
const est=k=>{const a=A[k];return!!a&&!a.x&&Object.keys(a).some(f=>has(a[f])&&!(META[k]&&META[k].def&&META[k].def[f]===a[f]))};
const dop=i=>Object.keys(A).filter(k=>k.startsWith(i.id+'.')&&/^x/.test(k.slice(i.id.length+1))&&!A[k].x).sort();
const gotI=i=>i.rows?i.rows.filter((r,j)=>est(i.id+'.'+j)).length:i.kind==='list'?(dop(i).length?1:0):est(i.id)?1:0;
const vsego=s=>s.it.reduce((a,i)=>a+(i.rows?i.rows.length:1),0);
const zakr=s=>has((A['st.'+s.id.replace('.','_')]||{}).c);
const skolko=s=>s.it.reduce((a,i)=>a+gotI(i),0);
const schT=s=>zakr(s)?'Готово':s.it[0].kind==='list'?(dop(s.it[0]).length?'Есть: '+dop(s.it[0]).length:'Пусто'):skolko(s)+' из '+vsego(s);
function schet(){B.sec.forEach(s=>{const e=$(`nav [data-go="${s.id}"] .sch`);if(e)e.textContent=schT(s)});const s=B.sec.find(x=>x.id===cur),m=$('.menu');if(m){m.children[0].textContent=s?s.m:'Проверить и закончить';m.children[1].textContent=s?schT(s):''}
  $$('.kar[data-k]').forEach(e=>{const sm=$('small',e);const t=svod(e.dataset.k);if(sm.textContent!==t)sm.textContent=t;e.classList.toggle('est',est(e.dataset.k))})}
function svod(k){const a=A[k]||{},m=META[k]||najti(k);if(has(a.z))return a.z;const r=vidno(k,m.f).filter(x=>x[0]!=='z'&&!(x[0]==='a'&&!m.def&&!m.q)).map(x=>a[x[0]]===undefined&&m.def?m.def[x[0]]:a[x[0]]).filter(has).map(v=>Array.isArray(v)?v.join(', '):v).filter(v=>v!==m.q);return r.length?r.join(' · ').slice(0,140):'Не заполнено'}
function karkas(){opis();app.innerHTML=`<header class="shap"><div><b>${E(B.title)}</b><span class="st" role="status"></span></div></header><div class="setka"><button class="menu" aria-expanded="false" aria-controls="razd"><span></span><span></span></button><nav id="razd" aria-label="Разделы анкеты">${B.sec.map(s=>`<button data-go="${s.id}"><span>${E(s.m)}</span><span class="sch"></span></button>`).join('')}<button data-go="itog"><span>Проверить и закончить</span></button></nav><main tabindex="-1"></main></div>`;status()}
const vid=(f,a)=>!f.if||[].concat(a[f.if[0]]||[]).includes(f.if[1]);
function pole(k,f,def){const a=A[k]||{},v=a[f.k]??def?.[f.k]??'',id=k+'-'+f.k;if(!vid(f,a))return'';
  if(f.t==='one'||f.t==='many'){const on=[].concat(v||[]);return`<div class="gr" role="group" aria-label="${E(f.l||'Варианты ответа')}">${f.l?`<span class="lb">${E(f.l)}</span>`:''}<div class="kn ${f.t==='many'?'mn':''}">${f.o.map((o,j)=>`<button type="button" data-v="${E(id)}" data-j="${j}" aria-pressed="${on.includes(o)}">${E(o)}</button>`).join('')}</div><p class="osh" hidden role="alert"></p></div>`}
  const l=f.l?`<span class="lb">${E(f.l)}</span>`:'',at=`data-t="${E(id)}" ${f.l?'':'aria-label="Ответ"'} autocomplete="off"`;
  return`<label class="pole">${l}${f.t==='long'?`<textarea rows="${f.l?1:3}" maxlength="4000" ${at}>${E(v)}</textarea>`:`<input type="${f.t==='date'?'date':f.t==='link'?'url':'text'}" ${f.t==='link'?'inputmode="url" placeholder="https://"':''} maxlength="2000" value="${E(v)}" ${at}>`}${f.t==='link'?`<span class="osh" hidden>Похоже, это не ссылка. Она начинается с https://</span>`:''}</label>`}
function polya(k,fs,def){let h='',par=[];const sbr=()=>{if(par.length)h+=par.length>1?`<div class="para">${par.join('')}</div>`:par[0];par=[]};fs.forEach(f=>{const p=pole(k,f,def);if(!p)return;if(f.t==='text'||f.t==='date')par.push(p);else{sbr();h+=p}});sbr();return h}
function blok(i){
  const zg=`<h2 class="zg">${i.n?`<span class="nm">${i.n}</span>`:''}<span>${E(i.q)}</span></h2>${i.h?`<p class="pods">${E(i.h)}</p>`:''}`;
  if(!i.kind){const a=A[i.id]||{},z=has(a.z);return`<section class="v" data-b="${i.id}">${zg}${i.f.map(f=>pole(i.id,f)).join('')}<div class="nz"><button type="button" data-nz="${i.id}" aria-pressed="${z}">Не знаю</button>${z?pole(i.id,{k:'n',l:'Кого спросить',t:'text'}):''}</div></section>`}
  if(i.kind==='rate')return`<section class="v">${zg}<div class="stroki">${i.rows.map((r,j)=>stroka(i,r,j)).join('')}</div></section>`;
  if(i.kind==='list'){const est1=dop(i).map(k=>A[k].a);return`<section class="v" data-b="${i.id}">${zg}<div class="kn pre">${i.pre.filter(p=>!est1.includes(p)).map(p=>`<button type="button" data-pre="${E(p)}">+ ${E(p)}</button>`).join('')}</div><button type="button" class="dob" data-add="${i.id}">${E(i.add)}</button>${dop(i).map(k=>karta(i,k)).join('')}</section>`}
  return`<section class="v" data-b="${i.id}">${zg}${i.rows.map((r,j)=>karta(i,i.id+'.'+j,r)).join('')}${dop(i).map(k=>karta(i,k)).join('')}${i.add?`<button type="button" class="dob" data-add="${i.id}">${E(i.add)}</button>`:''}${i.note?`<p class="pods">${E(i.note)}</p>`:''}</section>`}
function stroka(i,r,j){const k=i.id+'.'+j,a=A[k]||{};return`<div class="str" data-b="${k}"><div class="im"><b>${E(r[0])}</b>${r[2]?`<span class="poz">${E(r[2])}</span>`:''}${r[1]?`<small>${E(r[1])}</small>`:''}</div><div class="kn" role="group" aria-label="${E(r[0])}">${i.col.o.map((o,n)=>`<button type="button" data-v="${k}-c" data-j="${n}" aria-pressed="${a.c===o}">${E(o)}</button>`).join('')}</div>${i.extra?pole(k,i.extra):''}</div>`}
function karta(i,k,r){const a=A[k]||{},m=META[k]||najti(k),o=otkr.has(k),sv=!r,im=r?(i.id==='rest'?(a.a||r[0]):r[0]):(a.a||'Новая запись'),z=i.off&&has(a.z);
  const fs=[...(sv||i.split||i.id==='rest'?[i.name]:[]),...(z?[]:i.f)];
  return`<div class="kar ${est(k)?'est':''}" data-b="${k}" data-k="${k}"><button type="button" data-ot="${k}" aria-expanded="${o}"><span class="im"><b>${E(im)}</b><small>${E(svod(k))}</small></span></button>${o?`<div class="telo">${r&&r[2]?`<p class="pods">${E(r[2])}</p>`:''}${i.off&&!sv?`<div class="kn mn"><button type="button" data-nz="${k}" data-tx="${E(i.off[1])}" aria-pressed="${z}">${E(i.off[1])}</button></div>`:''}${z?'':polya(k,fs,m.def)}${sv?`<button type="button" class="ssyl ubr" data-del="${k}">Удалить</button>`:''}</div>`:''}</div>`}
function ekran(verh){const M=$('main'),s=B.sec.find(x=>x.id===cur);
  $$('nav button').forEach(b=>b.dataset.go===cur?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));$('nav').classList.remove('on');$('.menu').setAttribute('aria-expanded','false');
  if(!s)M.innerHTML=itog();else{const n=B.sec.indexOf(s),z=zakr(s);
  M.innerHTML=`<h1>${E(s.t)}</h1><p class="kto">Заполняет: <b>${E(s.who)}</b></p><div class="deyst"><button type="button" class="ssyl" data-kop>Скопировать ссылку на этот раздел</button></div>${n===0?`<div class="kak"><h2>Как заполнять</h2><p>${E(B.lead)}</p><ul>${B.how.map(x=>`<li>${E(x)}</li>`).join('')}</ul>${imya()}</div>`:!who?`<div class="kak">${imya()}</div>`:''}${s.intro?`<p class="vved">${E(s.intro)}</p>`:''}${s.it.map(blok).join('')}<div class="niz"><button type="button" class="gl" data-zak="${s.id}">${z?'Дальше':'Раздел заполнен, дальше'}</button>${z?`<button type="button" class="gl vt" data-otkr="${s.id}">Снять отметку «Готово»</button>`:`<button type="button" class="gl vt" data-go="${n+1<B.sec.length?B.sec[n+1].id:'itog'}">Пропустить пока</button>`}</div>`}
  schet();$$('textarea',M).forEach(rost);if(verh){scrollTo(0,0);M.focus({preventScroll:true})}}
const imya=()=>`<label class="pole"><span class="lb">Кто заполняет: имя и роль</span><input type="text" maxlength="80" data-who value="${E(who)}" autocomplete="off"></label>`;
function itog(){const g=B.sec.filter(zakr).length,v=has((A['st.all']||{}).c);return`<h1>Проверить и закончить</h1><p class="kto">Отмечено готовыми: <b>${g} из ${B.sec.length}</b> разделов. К незаполненным можно вернуться в любой день.</p><ul class="itog">${B.sec.map(s=>`<li class="${zakr(s)?'ok':''}"><button type="button" data-go="${s.id}"><span>${E(s.t)}</span><span>${schT(s)}</span></button></li>`).join('')}</ul>${v?`<p class="vved ok" role="status">Бриф отмечен как заполненный. Напишите тому, кто прислал ссылку, что можно смотреть.</p><div class="niz"><button type="button" class="gl vt" data-vse="">Снять отметку</button></div>`:`<div class="niz"><button type="button" class="gl" data-vse="Заполнен">Бриф заполнен</button></div>`}<div class="kak dal"><h2>Что будет дальше</h2><ul>${B.dalshe.map(x=>`<li>${E(x)}</li>`).join('')}</ul></div>`}
const rost=t=>{t.style.height='auto';t.style.height=t.scrollHeight+3+'px'};
const razb=x=>{const p=x.lastIndexOf('-');return[x.slice(0,p),x.slice(p+1)]};
const poleOp=(k,f)=>{for(const s of B.sec)for(const i of s.it)if(k===i.id||k.startsWith(i.id+'.'))return f==='n'?{t:'text'}:[...(i.f||[]),i.col,i.extra,i.name].find(x=>x&&x.k===f)};
function obn(k,sel){for(const s of B.sec)for(const i of s.it){let h;if(k===i.id)h=blok(i);else if(k.startsWith(i.id+'.')){const j=+k.slice(i.id.length+1);h=i.kind==='rate'?stroka(i,i.rows[j],j):karta(i,k,Number.isNaN(j)?undefined:i.rows[j])}else continue;
  const e=$(`[data-b="${CSS.escape(k)}"]`);if(!e)return;e.outerHTML=h;const n=$(`[data-b="${CSS.escape(k)}"]`);$$('textarea',n).forEach(rost);if(sel){const b=$(sel,n);if(b)b.focus({preventScroll:true})}return}}
function perehod(id){cur=id;history.pushState(null,'',`#k=${kod}&s=${id}`);ekran(true)}
app.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.v){const[k,f]=razb(d.v),op=poleOp(k,f),v=op.o[+d.j];let a=(A[k]||{})[f];
    const byl=b.getAttribute('aria-pressed')==='true',net=B.iskl;if(op.t==='one')a=byl?'':v;else{a=[].concat(a||[]).filter(x=>x!==v);if(byl);else if(net.includes(v))a=[v];else if(a=a.filter(x=>!net.includes(x)),op.max&&a.length>=op.max){const o=b.closest('.gr').querySelector('.osh');o.textContent=`Уже выбрано ${op.max}. Чтобы выбрать это, снимите одно из отмеченных.`;o.hidden=false;return}else a=op.o.filter(x=>x===v||a.includes(x))}
    put(k,f,a);obn(k,`[data-v="${CSS.escape(d.v)}"][data-j="${d.j}"]`)}
  else if(d.nz){const z=has((A[d.nz]||{}).z);put(d.nz,'z',z?'':d.tx||'Не знаю');obn(d.nz,'[data-nz]');if(!z&&!d.tx)$(`[data-t="${CSS.escape(d.nz+'-n')}"]`)?.focus()}
  else if(d.ot){otkr.has(d.ot)?otkr.delete(d.ot):otkr.add(d.ot);obn(d.ot,'[data-ot]')}
  else if(d.pre!==undefined||d.add){const i=B.sec.flatMap(s=>s.it).find(x=>x.id===(d.add||'ruch')),k=i.id+'.x'+Date.now().toString(36);otkr.add(k);put(k,'a',d.pre||'');obn(i.id);const n=$(`[data-b="${CSS.escape(k)}"]`);n.scrollIntoView({block:'nearest'});$(d.pre?`[data-t="${CSS.escape(k+'-w')}"]`:'input',n)?.focus({preventScroll:true})}
  else if(d.del){if(!confirm('Удалить эту запись?'))return;put(d.del,'x','Удалено');obn(B.sec.flatMap(s=>s.it).find(i=>d.del.startsWith(i.id+'.')).id)}
  else if(d.go)perehod(d.go);
  else if(d.zak){const s=B.sec.find(x=>x.id===d.zak),n=B.sec.indexOf(s);if(!zakr(s))put('st.'+s.id.replace('.','_'),'c','Готово');slat();perehod(n+1<B.sec.length?B.sec[n+1].id:'itog')}
  else if(d.otkr){put('st.'+d.otkr.replace('.','_'),'c','');ekran()}
  else if(d.vse!==undefined){put('st.all','c',d.vse);slat();ekran()}
  else if('kop'in d){const u=`${location.origin}${location.pathname}#k=${kod}&s=${cur}`;try{await navigator.clipboard.writeText(u);b.textContent='Ссылка скопирована';setTimeout(()=>{b.textContent='Скопировать ссылку на этот раздел'},2500)}catch{prompt('Скопируйте ссылку на раздел:',u)}}
  else if(b.classList.contains('menu')){const o=$('nav').classList.toggle('on');b.setAttribute('aria-expanded',o)}
});
app.addEventListener('input',e=>{const t=e.target;if(t.dataset.who!==undefined){who=t.value;lokal();return}if(!t.dataset.t)return;const[k,f]=razb(t.dataset.t);put(k,f,t.value);if(t.tagName==='TEXTAREA')rost(t);
  if(f==='a'){const i=t.closest('.kar');if(i&&!i.dataset.k.startsWith('prog.')||i&&/\.x/.test(i.dataset.k))$('.im b',i).textContent=t.value||'Новая запись'}
  if(t.type==='url'){t.classList.remove('net');t.nextElementSibling.hidden=true}});
app.addEventListener('focusout',e=>{const t=e.target;if(zhdut.size)setTimeout(()=>{const z=[...zhdut];zhdut.clear();svezhee(z)},400);if(t.type==='url'){const p=t.value&&!/^https?:\/\/\S+\.\S+/i.test(t.value.trim());t.classList.toggle('net',!!p);t.nextElementSibling.hidden=!p}});
start();
})();
