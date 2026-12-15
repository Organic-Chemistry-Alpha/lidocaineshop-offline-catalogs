(function(){
'use strict';
const el=id=>document.getElementById(id);
const base=new URL('./',location.href).href, snapshot=base+'stored-data.json';
const storage='oca-public-reader-data:'+base;
const domain='lidocaineshop.com';
let rows=[], shown=[], limit=0, active=null, turn=0.25, tilt=-0.16, pointer=null;
function plain(input){
  if(typeof input!=='string')return '';
  const t=document.createElement('template');t.innerHTML=input;
  t.content.querySelectorAll('script,style,iframe,canvas,svg,template,object,noscript,form').forEach(n=>n.remove());
  t.content.querySelectorAll('p,br,li,h1,h2,h3,h4,div').forEach(n=>n.appendChild(document.createTextNode('\n')));
  return t.content.textContent.replace(/[ \t]+/g,' ').replace(/\n\s*\n\s*\n/g,'\n\n').trim().slice(0,200000);
}
async function request(path){
  const u=new URL(path,location.origin);
  if(u.origin!==location.origin)throw Error('Nieprawidłowa domena źródła');
  const response=await fetch(u.href,{credentials:'omit',cache:'no-store',redirect:'error'});
  if(!response.ok)throw Error('HTTP '+response.status+' · '+u.pathname);
  return response;
}
async function pages(path){
  const found=[];let total=1;
  for(let page=1;page<=total;page++){
    const u=new URL(path,location.origin);u.searchParams.set('per_page','100');u.searchParams.set('page',String(page));
    const r=await request(u.href);
    const entries=await r.json();if(!Array.isArray(entries))throw Error('Brak listy rekordów');
    if(page===1){
      const count=r.headers.get('X-WP-TotalPages');
      if(!count || !/^\d+$/.test(count))throw Error('Brak potwierdzenia liczby stron');
      total=Number(count);
    }
    found.push.apply(found,entries);
    el('status').textContent='Pobieranie treści · '+found.length+' rekordów z '+u.pathname.split('/').pop();
  }
  return found;
}
function jsonScript(text,id){
  const tag=new RegExp('<script\\b[^>]*\\bid=["\']'+id+'["\'][^>]*>([\\s\\S]*?)<\\/script>','i').exec(text);
  if(!tag)throw Error('Nie znaleziono danych atlasu');
  return JSON.parse(tag[1]);
}
function modelData(r){
  if(!Array.isArray(r.a)||!Array.isArray(r.b)||!r.a.length||r.a.length>400)return null;
  const atoms=r.a.map(a=>[String(a[0]).slice(0,3),Number(a[1]),Number(a[2]),Number(a[3])]);
  if(!atoms.every(a=>a.slice(1).every(v=>Number.isFinite(v)&&Math.abs(v)<10000)))return null;
  const bonds=r.b.filter(x=>Array.isArray(x)&&x.length>=2&&x.slice(0,2).every(n=>Number.isInteger(n)&&n>=0&&n<atoms.length)).map(x=>x.slice(0,2));
  return [atoms,bonds];
}
async function collect(){
  // The official reader refreshes from its own public WordPress endpoints.
  // An independent HTTPS host ships the dated public edition with these assets.
  if(location.hostname !== domain){
    el('status').textContent='Pobieranie wydania katalogu…';
    const edition=await request(base+'edition.json');
    const bytes=await edition.arrayBuffer();
    const digest=await crypto.subtle.digest('SHA-256',bytes);
    const hex=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
    if(hex!=='8bb0f9341be6f21e72217b3c0d4aa5772eca79ed8cfd4e1d725bee139fd118f6')throw Error('Niezgodna suma pliku wydania');
    const version=JSON.parse(new TextDecoder().decode(bytes));
    if(version.version!==1 || !Array.isArray(version.rows) || !version.rows.length)
      throw Error('Nieprawidłowy katalog');
    return version;
  }
  const output=[];
  for(const type of ['posts','pages']){
    const entries=await pages('/wp-json/wp/v2/'+type+'?_fields=id,title,content,status');
    entries.forEach(e=>{if(e.status==='publish' && e.content && !e.content.protected)output.push([plain(e.title.rendered),type==='posts'?'Artykuły':'Strony',plain(e.content.rendered),'',null]);});
  }
  if(domain==='lidocaineshop.com'){
    const list=await (await request('/wp-content/plugins/lido-live-catalog-search/data/catalogue.json')).json();
    if(!Array.isArray(list)||!list.length)throw Error('Brak produktów');
    list.forEach(e=>{
      const names=Object.values(e.names||{}),cas=(e.cas||[]).join(', '),aliases=(e.aliases||[]).join(' · ');
      output.push([String((e.names||{}).PL||names[0]||e.key),'Produkty',[names.join('\n'),cas,aliases,(e.categories||[]).join(' · ')].filter(Boolean).join('\n\n'),cas+' '+aliases,null]);
    });
  }else{
    const list=await pages('/wp-json/wc/store/v1/products');
    list.forEach(e=>output.push([plain(e.name),'Produkty',plain((e.short_description||'')+'\n'+(e.description||'')),String(e.sku||''),null]));
  }
  el('status').textContent='Pobieranie publicznych danych atlasu…';
  const page=await (await request('/sekcja-naukowa/')).text();
  const records=jsonScript(page,'records'),texts=jsonScript(page,'lido-text').records||{};
  if(!Array.isArray(records)||!records.length)throw Error('Pusty atlas');
  records.forEach(r=>{
    const loc=texts[r.key]||{}, cas=String((r.registry||{}).text||''), aliases=(r.aliases||[]).join(' · '), formula=String(r.formula||'');
    output.push([plain(loc.name||r.name),'Atlas',[formula,cas&&'CAS '+cas,loc.note,loc.remark,aliases].filter(Boolean).map(plain).join('\n\n'),cas+' '+formula+' '+aliases,modelData(r)]);
  });
  return {version:1,date:new Date().toISOString(),rows:output};
}
function add(){
  const end=Math.min(limit+35,shown.length),fragment=document.createDocumentFragment();
  for(;limit<end;limit++){
    const i=shown[limit],li=document.createElement('li'),b=document.createElement('button'),kind=document.createElement('small');
    b.type='button';b.textContent=rows[i][0];kind.textContent=rows[i][1];b.appendChild(kind);
    b.onclick=()=>open(i);li.appendChild(b);fragment.appendChild(li);
  }
  el('results').appendChild(fragment);el('more').hidden=limit>=shown.length;
}
function search(){
  const term=el('q').value.trim().toLowerCase();shown=[];
  rows.forEach((v,i)=>{if(!term || (v[0]+' '+v[3]).toLowerCase().includes(term)||(v[1]==='Produkty'&&v[2].toLowerCase().includes(term)))shown.push(i);});
  limit=0;el('results').textContent='';el('count').textContent='Wyniki: '+shown.length;add();
}
function draw(){
  if(!active)return;
  const canvas=el('model'),ctx=canvas.getContext('2d');if(!ctx)return;
  const atoms=active[0], bonds=active[1],cx=Math.cos(turn),sx=Math.sin(turn),cy=Math.cos(tilt),sy=Math.sin(tilt);
  const pts=atoms.map(a=>{let x=a[1]*cx+a[3]*sx, z=-a[1]*sx+a[3]*cx;return [a[0],x,a[2]*cy-z*sy,a[2]*sy+z*cy];});
  const ranges=[1,2].map(j=>[Math.min.apply(null,pts.map(p=>p[j])),Math.max.apply(null,pts.map(p=>p[j]))]);
  const scale=Math.min(440/Math.max(1,ranges[0][1]-ranges[0][0]),235/Math.max(1,ranges[1][1]-ranges[1][0]),48);
  pts.forEach(p=>{p[1]=260+(p[1]-(ranges[0][0]+ranges[0][1])/2)*scale;p[2]=150-(p[2]-(ranges[1][0]+ranges[1][1])/2)*scale;});
  ctx.clearRect(0,0,520,300);ctx.lineWidth=3;ctx.strokeStyle='#767675';
  bonds.forEach(v=>{const a=pts[v[0]],b=pts[v[1]];ctx.beginPath();ctx.moveTo(a[1],a[2]);ctx.lineTo(b[1],b[2]);ctx.stroke();});
  const colors={C:'#454746',N:'#3562a6',O:'#cd413e',H:'#f8f6ee',F:'#73ae71',Cl:'#56934c',Br:'#994e34',I:'#785399',S:'#d6af36'};
  pts.sort((a,b)=>a[3]-b[3]).forEach(p=>{ctx.beginPath();ctx.arc(p[1],p[2],p[0]==='H'?4:7,0,2*Math.PI);ctx.fillStyle=colors[p[0]]||'#856e9b';ctx.fill();ctx.lineWidth=1;ctx.strokeStyle='#555';ctx.stroke();});
}
function open(i){
  const r=rows[i];el('title').textContent=r[0];el('kind').textContent=r[1];el('body').textContent=r[2];
  active=r[4];el('model').hidden=!active;el('hint').hidden=!active;el('catalog').hidden=true;el('detail').hidden=false;draw();scrollTo(0,0);
}
function display(data){
  if(!data||data.version!==1||!Array.isArray(data.rows)||!data.rows.length)throw Error('Nieprawidłowe wydanie');
  rows=data.rows;el('setup').open=false;el('status').textContent='Gotowe offline · '+rows.length+' pozycji · '+new Date(data.date).toLocaleDateString('pl-PL');
  el('catalog').hidden=false;el('detail').hidden=true;el('sync').textContent='Pobierz ponownie';search();
}
el('more').onclick=add;el('q').oninput=search;el('back').onclick=()=>{el('detail').hidden=true;el('catalog').hidden=false;active=null;};
const canvas=el('model');
canvas.onpointerdown=e=>{pointer=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);};
canvas.onpointermove=e=>{if(!pointer)return;turn+=(e.clientX-pointer[0])*.012;tilt+=(e.clientY-pointer[1])*.012;pointer=[e.clientX,e.clientY];draw();};
canvas.onpointerup=canvas.onpointercancel=()=>{pointer=null;};
el('sync').onclick=async()=>{
  el('sync').disabled=true;
  try{
    if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
    const data=await collect(),c=await caches.open(storage);
    await c.put(snapshot,new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json'}}));
    const checked=await c.match(snapshot);if(!checked)throw Error('Nie udało się potwierdzić zapisu');
    display(await checked.json());
  }catch(e){el('status').textContent='Nie zapisano nowego wydania. '+e.message+'. Sprawdź połączenie oraz miejsce i spróbuj ponownie.';}
  el('sync').disabled=false;
};
(async()=>{
  if(!navigator.serviceWorker||!self.caches)throw Error('Potrzebna jest przeglądarka z obsługą pamięci offline i HTTPS.');
  await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready;
  const saved=await (await caches.open(storage)).match(snapshot);
  if(saved)display(await saved.json());else el('status').textContent='Gotowy do pobrania publicznego wydania. Po zapisaniu katalog działa bez połączenia.';
  el('sync').disabled=false;
})().catch(e=>{el('status').textContent=e.message;});
}());
