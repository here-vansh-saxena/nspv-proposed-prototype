/* NYSP shell: theme, collapsible rail, command palette, year ring interaction */
(function(){
const NY=window.NY;
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

/* theme (the first paint is handled by a tiny inline script in index.html) */
NY.theme=()=>document.documentElement.dataset.theme==='dark'?'dark':'light';
NY.setTheme=t=>{document.documentElement.dataset.theme=t;ls.set('nysp_theme',t);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#0D121B':'#F6F7F9';document.querySelectorAll('[data-act=theme]').forEach(b=>b.innerHTML=NY.i(t==='dark'?'sun':'moon'))};
NY.act('theme',()=>NY.setTheme(NY.theme()==='dark'?'light':'dark'));

/* sidebar rail */
NY.railOn=()=>ls.get('nysp_rail')==='1';
NY.act('rail',()=>{const on=!NY.railOn();ls.set('nysp_rail',on?'1':'0');const a=document.getElementById('appshell');a&&a.classList.toggle('rail',on)});

/* year ring on the landing page */
NY.act('yrm',a=>{const m=+a.dataset.m,d=NY.MONTHS[m],c=document.getElementById('yrcore');if(!c)return;c.innerHTML=`<div><small>Month ${m+1} of 12 &middot; ${d[2]}</small><b>${d[0]}</b><span>${d[1]}</span></div>`;document.querySelectorAll('.yr .seg').forEach(g=>g.style.opacity=g===a?1:.4)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('seg')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});

/* command palette */
function items(){
  const S=NY.store.get(),role=S.role,out=[];
  const pub=[['/','Home'],['/pathways','Two pathways'],['/sustainability','Sustainability'],['/survey','Public opinion baseline'],['/transparency','Transparency'],['/impact','Public impact'],['/faq','FAQs and myths'],['/login','Choose a demo role'],['/demo','Guided demo tour'],['/safety','Safety and grievances']];
  if(role&&NY.nav[role])NY.nav[role].forEach(n=>out.push({g:'In your portal ('+NY.ROLES[role].short+')',t:n.l,i:n.i,hint:n.g||'',run:()=>NY.go('/app/'+n.k)}));
  pub.forEach(p=>out.push({g:'Public site',t:p[1],i:'home',hint:'',run:()=>NY.go(p[0])}));
  Object.entries(NY.ROLES).forEach(([k,r])=>{if(k!==role)out.push({g:'Switch demo role',t:r.label,i:'users',hint:'Role',run:()=>{NY.store.set({role:k});NY.go('/app/overview');NY.render();NY.toast('Switched to '+r.label)}})});
  out.push({g:'Actions',t:NY.theme()==='dark'?'Use the light theme':'Use the dark theme',i:NY.theme()==='dark'?'sun':'moon',hint:'Theme',run:()=>NY.acts.theme()});
  if(document.getElementById('appshell'))out.push({g:'Actions',t:'Collapse or expand the sidebar',i:'panel',hint:'Layout',run:()=>NY.acts.rail()});
  out.push({g:'Actions',t:'Reset demo data',i:'route',hint:'Demo',run:()=>NY.acts.resetdemo&&NY.acts.resetdemo({dataset:{}})});
  return out;
}
let sel=0,list=[];
function draw(q){
  const all=items(),t=q.toLowerCase().split(/\s+/).filter(Boolean);
  list=all.filter(x=>t.every(w=>(x.t+' '+x.g+' '+x.hint).toLowerCase().includes(w))).slice(0,40);
  if(sel>=list.length)sel=0;
  let last='',h='';
  list.forEach((x,i)=>{if(x.g!==last){last=x.g;h+=`<li class="gh">${NY.esc(x.g)}</li>`}h+=`<li data-i="${i}" class="${i===sel?'on':''}" role="option">${NY.i(x.i)}<span>${NY.esc(x.t)}</span><small>${NY.esc(x.hint)}</small></li>`});
  const ul=document.getElementById('cmdl');if(!ul)return;
  ul.innerHTML=h||`<li class="gh">Nothing matches. Try a page name like wallet, survey or grievance.</li>`;
  const on=ul.querySelector('li.on');on&&on.scrollIntoView({block:'nearest'});
}
function run(i){const x=list[i];if(!x)return;close();x.run()}
function close(){const m=document.getElementById('mask');m&&m.remove()}
function open(){
  close();sel=0;
  const m=document.createElement('div');m.className='mask cm';m.id='mask';
  m.innerHTML=`<div class="cmdk" role="dialog" aria-modal="true" aria-label="Quick search"><input id="cmdq" type="text" placeholder="Jump to a page, switch role, change theme" autocomplete="off" aria-label="Search the portal"><ul id="cmdl" role="listbox"></ul><div class="ft"><span><span class="kbd">Up</span> <span class="kbd">Down</span> move</span><span><span class="kbd">Enter</span> open</span><span><span class="kbd">Esc</span> close</span></div></div>`;
  m.addEventListener('mousedown',e=>{if(e.target===m)close()});
  document.body.appendChild(m);
  const q=document.getElementById('cmdq');q.focus();draw('');
  q.addEventListener('input',()=>{sel=0;draw(q.value)});
  q.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(list.length-1,sel+1);draw(q.value)}
    else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(0,sel-1);draw(q.value)}
    else if(e.key==='Enter'){e.preventDefault();run(sel)}
    else if(e.key==='Escape'){close()}
  });
  document.getElementById('cmdl').addEventListener('click',e=>{const li=e.target.closest('li[data-i]');li&&run(+li.dataset.i)});
}
NY.openPalette=open;
NY.act('cmdk',(a,e)=>{e&&e.preventDefault&&e.preventDefault();open()});
document.addEventListener('keydown',e=>{
  const tag=(e.target.tagName||'').toLowerCase(),typing=tag==='input'||tag==='textarea'||tag==='select'||e.target.isContentEditable;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}
  else if(e.key==='/'&&!typing&&!document.getElementById('mask')){e.preventDefault();open()}
});
})();
