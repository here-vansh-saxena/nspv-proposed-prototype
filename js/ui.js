/* Shared helpers for NYSP v2: view state, persistent demo state, forms, extra charts */
(function(){
const NY=window.NY,N2=window.N2,D=window.NYSP_DATA,E=NY.esc;
NY.V={f:{}};                       // in-memory view state (filters etc.)
NY.x=(k,def)=>{const e=NY.store.get().extra;return e[k]===undefined?(typeof def==='function'?def():def):e[k]};
NY.xs=(k,v)=>NY.store.update(s=>{s.extra[k]=v});
NY.xu=(k,def,fn)=>{const v=NY.x(k,def);const c=JSON.parse(JSON.stringify(v));const r=fn(c);NY.xs(k,r===undefined?c:r);return NY.x(k)};
NY.cr=v=>'\u20B9'+(v>=100?NY.n(Math.round(v)):v.toFixed(1))+' cr';
NY.rs=v=>'\u20B9'+NY.n(Math.round(v));
NY.pct=(a,b,d=0)=>b?((a/b)*100).toFixed(d)+'%':'0%';
NY.sum=a=>a.reduce((x,y)=>x+y,0);
NY.ILL='Illustrative demo data';
NY.realTag=t=>`<span class="demo real" title="Actual survey responses">${NY.i('check')}${t||'Real survey data'}</span>`;
NY.card=(title,body,opts={})=>`<div class="card ${opts.cls||''}" ${opts.style?`style="${opts.style}"`:''}>${title?`<div class="row between wrapf" style="margin-bottom:10px"><h3 style="margin:0">${title}</h3>${opts.tag===false?'':opts.tag===undefined?NY.demoTag(NY.ILL):opts.tag}${opts.right||''}</div>`:''}${body}</div>`;
NY.note=(t,kind)=>`<div class="notice ${kind||''}" role="note">${t}</div>`;
NY.sel=(k,opts,val,label,h)=>`<label class="fl"><span>${label}</span><select data-change="${h||'flt'}" data-k="${k}" aria-label="${label}">${opts.map(o=>{const v=Array.isArray(o)?o[0]:o,l=Array.isArray(o)?o[1]:o;return `<option value="${E(v)}" ${String(val)===String(v)?'selected':''}>${E(l)}</option>`}).join('')}</select></label>`;
NY.changes.flt=a=>{NY.V.f[a.dataset.k]=a.value;NY.render(true)};
NY.status=(t)=>{const g=['Credited','Verified','Resolved','Approved','Completed','Done','Closed','Funded','On track','Announced','Active','Received','Utilised','Merged','Compliant','Strong'],a=['Processing','Pending','Pending verification','Under review','Submitted','Watch','In progress','Awaiting funding','Initial screening','District verification','Technical review','Independently sampled','Awaiting supervisor review','Awaiting community feedback','Under district verification','Medium','Info','Nomination','Supervisor recommendation','Institution verification','District review','Final approval','Awaiting','Explanation requested','Verification queued','Committed','Pending receipt','Information','Low','Conditional'],r=['Delayed','On hold','Rejected','Escalated','At risk','High','Returned for correction','Placement suspended','Action plan sent','Shortfall'];
 const c=g.includes(t)?'g':r.includes(t)?'r':a.includes(t)?'a':'n';return `<span class="pill ${c}">${E(t)}</span>`};
/* horizontal bars (responsive, HTML) */
NY.hbar=(rows,o={})=>{const mx=o.max||Math.max(...rows.map(r=>r.value))||1,f=o.fmt||NY.n;return `<div class="hb">${rows.map(r=>`<div class="hbr" ${r.act?`data-act="${r.act}" data-s="${E(r.key||r.label)}" tabindex="0" role="button"`:''}><span class="hl">${E(r.label)}</span><span class="ht"><i style="width:${Math.max(1.5,r.value/mx*100)}%;background:${r.color||o.color||'#3563C9'}"></i></span><b class="mono">${r.text||f(r.value)}</b></div>`).join('')}</div>`};
/* grouped bar chart (SVG) */
NY.gbar=({labels,series,h=240,fmt=v=>NY.n(Math.round(v))})=>{const w=Math.max(380,labels.length*(40+series.length*20)),pad=48,mx=Math.max(...series.flatMap(s=>s.data.map(v=>v||0)))||1,gw=(w-pad-10)/labels.length,bw=Math.min(26,gw*.8/series.length);
return `<svg class="chart" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grouped bar chart">${[0,.5,1].map(f=>`<line x1="${pad}" x2="${w-6}" y1="${h-30-(h-60)*f}" y2="${h-30-(h-60)*f}" stroke="#ece7d8"/><text x="${pad-6}" y="${h-26-(h-60)*f}" text-anchor="end">${fmt(mx*f)}</text>`).join('')}${labels.map((l,i)=>{const x0=pad+i*gw+(gw-bw*series.length)/2;return series.map((s,j)=>{const v=s.data[i]||0,bh=(h-60)*v/mx;return `<rect class="bar" x="${x0+j*bw}" y="${h-30-bh}" width="${bw-2}" height="${bh}" rx="3" fill="${s.color}"><title>${E(s.name)}, ${E(l)}: ${fmt(v)}</title></rect>`}).join('')+`<text x="${pad+i*gw+gw/2}" y="${h-12}" text-anchor="middle">${E(l.length>12?l.slice(0,11)+'.':l)}</text>`}).join('')}</svg><div class="legend mt8">${series.map(s=>`<span><i style="background:${s.color}"></i>${E(s.name)}</span>`).join('')}</div>`};
/* stacked 100% bar for Likert */
NY.likert=(label,counts,colors,labels,n)=>{const t=counts.reduce((a,b)=>a+b,0)||1;return `<div class="lk"><div class="row between"><span>${E(label)}</span><span class="tiny muted">n=${n||t}</span></div><div class="lkbar" role="img" aria-label="${E(label)}: ${counts.map((c,i)=>labels[i]+' '+Math.round(c/t*100)+'%').join(', ')}">${counts.map((c,i)=>c?`<i style="width:${c/t*100}%;background:${colors[i]}" title="${E(labels[i])}: ${c} (${Math.round(c/t*100)}%)">${c/t>.09?Math.round(c/t*100)+'%':''}</i>`:'').join('')}</div></div>`};
/* form helper: submit handler registry */
NY.forms={};
document.addEventListener('submit',e=>{const f=e.target.closest('form[data-form]');if(!f)return;e.preventDefault();const fn=NY.forms[f.dataset.form];if(!fn)return;if(!f.checkValidity()){f.reportValidity();return}const data=Object.fromEntries(new FormData(f).entries());f.querySelectorAll('input[type=file]').forEach(i=>{data[i.name]=[...i.files].map(x=>x.name).join(', ')});const err=fn(data,f);if(err){NY.toast(err,'err')}});
NY.fld=(name,label,type,o={})=>{const id='f_'+name,req=o.req?'required':'',ph=o.ph?`placeholder="${E(o.ph)}"`:'',help=o.help?`<small class="hint">${o.help}</small>`:'';let c;
 if(type==='select')c=`<select id="${id}" name="${name}" ${req}>${o.empty?'<option value="">Select</option>':''}${o.options.map(x=>`<option ${x===o.value?'selected':''}>${E(x)}</option>`).join('')}</select>`;
 else if(type==='textarea')c=`<textarea id="${id}" name="${name}" rows="${o.rows||3}" ${req} ${o.min?`minlength="${o.min}"`:''} ${ph}>${E(o.value||'')}</textarea>`;
 else if(type==='file')c=`<input id="${id}" name="${name}" type="file" ${o.multiple?'multiple':''}>`;
 else if(type==='check')return `<label class="chk"><input type="checkbox" name="${name}" ${req} ${o.value?'checked':''}> ${label}</label>`;
 else c=`<input id="${id}" name="${name}" type="${type}" value="${E(o.value??'')}" ${req} ${ph} ${o.min!==undefined?`min="${o.min}"`:''} ${o.max!==undefined?`max="${o.max}"`:''} ${o.step?`step="${o.step}"`:''}>`;
 return `<div class="field"><label for="${id}">${label}${o.req?' *':''}</label>${c}${help}</div>`};
/* downloads */
NY.dlCsv=(name,rows)=>{NY.download(name,NY.csv(rows),'text/csv');NY.toast('Downloaded '+name)};
NY.printReport=(title,html)=>{const w=window.open('','_blank');if(!w){NY.download(title.replace(/\W+/g,'_')+'.html',reportDoc(title,html),'text/html');NY.toast('Pop-up blocked, downloaded as HTML instead');return}w.document.write(reportDoc(title,html));w.document.close();setTimeout(()=>w.print(),400)};
function reportDoc(t,h){return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${E(t)}</title><style>body{font:14px/1.5 Arial,sans-serif;max-width:800px;margin:30px auto;color:#111;padding:0 20px}h1{color:#0F1230}h2{color:#1B3A78;border-bottom:1px solid #ddd;padding-bottom:4px;margin-top:26px}table{border-collapse:collapse;width:100%;margin:10px 0}td,th{border:1px solid #bbb;padding:6px 8px;text-align:left;font-size:13px}th{background:#0F1230;color:#fff}.demo{background:#fff3e0;border:1px solid #D99A1E;padding:8px 10px;border-radius:6px;font-size:12px}</style></head><body><p class="demo">Proposed policy model. Illustrative demo data unless marked as real survey findings. Not an official report.</p><h1>${E(t)}</h1>${h}</body></html>`}
/* drawer-like expandable */
NY.exp=(title,body,open)=>`<details class="xp" ${open?'open':''}><summary>${title}</summary><div class="xpb">${body}</div></details>`;
NY.SURVEY_NOTE='Survey findings are indicative of this sample and should not be interpreted as national public opinion.';
NY.addNotif=(role,n)=>NY.xu('notifs_'+role,[],a=>{a.unshift(Object.assign({id:'x'+Date.now(),when:'Just now'},n))});
NY.notifs=role=>[...(NY.x('notifs_'+role,[])),...(N2.NOTIFS[role]||[])];
NY.unread=role=>NY.notifs(role).filter(n=>!NY.store.get().readNotifs[role+n.id]).length;
})();
