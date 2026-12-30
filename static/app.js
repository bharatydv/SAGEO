const ICON_SEO={search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',gauge:'<path d="M12 14l4-4M4 20a8 8 0 1 1 16 0"/>',doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',code:'<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',link:'<path d="M9 13a4 4 0 0 0 6 .5l2-2a4 4 0 0 0-6-6l-1 1M15 11a4 4 0 0 0-6-.5l-2 2a4 4 0 0 0 6 6l1-1"/>',pin:'<path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',chart:'<path d="M3 3v18h18M7 14l3-3 3 3 4-5"/>',shield:'<path d="M12 2l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V5z"/><path d="M9 12l2 2 4-4"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'};
const ICON_AEO={message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',code:'<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',award:'<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 22l5-2.5L17 22l-1.5-8.5"/>',refresh:'<path d="M20 11.5A8.5 8.5 0 1 1 17 5.2M20 3v4h-4"/>',gauge:'<path d="M12 14l4-4M4 20a8 8 0 1 1 16 0"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',pin:'<path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',chart:'<path d="M3 3v18h18M7 14l3-3 3 3 4-5"/>'};
const ICON_GEO={building:'<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M8 8h2M8 12h2M8 16h2"/>',star:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7z"/>',id:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="12" r="2"/><path d="M13 10h5M13 14h4"/>',code:'<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',link:'<path d="M9 13a4 4 0 0 0 6 .5l2-2a4 4 0 0 0-6-6l-1 1M15 11a4 4 0 0 0-6-.5l-2 2a4 4 0 0 0 6 6l1-1"/>',device:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',chart:'<path d="M3 3v18h18M7 14l3-3 3 3 4-5"/>',shield:'<path d="M12 2l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V5z"/><path d="M9 12l2 2 4-4"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',pin:'<path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'};
const ICON_AI={robot:'<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 8V4M9 4h6M9 13h.01M15 13h.01M9 17h6"/>',doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',code:'<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',award:'<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 22l5-2.5L17 22l-1.5-8.5"/>',refresh:'<path d="M20 11.5A8.5 8.5 0 1 1 17 5.2M20 3v4h-4"/>',message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',chart:'<path d="M3 3v18h18M7 14l3-3 3 3 4-5"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'};
const ICON=Object.assign({},ICON_SEO,ICON_AEO,ICON_GEO,ICON_AI);
const ic=n=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[n]||''}</svg>`;
const SI={pass:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12l5 5L20 6"/></svg>',warn:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 8v5M12 17h.01"/></svg>',fail:'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',na:'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12h14"/></svg>',nd:'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="7"/></svg>'};

// Pillar labels and colours. Real check data always comes from /api/analyze -
// there is deliberately no sample audit to fall back to.
const PILLARMETA={
 seo:{name:'SEO',title:'SEO audit \u2014 technical, on-page & local',sub:'How well the site ranks in Google.',acc:'var(--seo)',soft:'var(--seo-soft)',accd:'var(--seo-ink)'},
 aeo:{name:'AEO',title:'AEO audit \u2014 answer engines & AI Overviews',sub:'How well the site wins snippets, PAA and AI answers.',acc:'var(--aeo)',soft:'var(--aeo-soft)',accd:'var(--aeo-ink)'},
 geo:{name:'GEO',title:'GEO audit \u2014 local & geo-targeting',sub:'Local visibility: relevance, distance, prominence.',acc:'var(--geo)',soft:'var(--geo-soft)',accd:'var(--geo-ink)'},
 ai:{name:'AI Search',title:'AI Search audit \u2014 generative engines',sub:'Cited by ChatGPT, Perplexity, Claude, Copilot & Gemini.',acc:'var(--ai)',soft:'var(--ai-soft)',accd:'var(--ai-ink)'},
};
let SITES=[];let USER=null;
const state={view:'boot',page:'dashboard',siteId:null,pillar:'seo',filter:'all',
             collapsed:{},tab:'overview',set:'account'};
const PILLARS=['seo','aeo','geo','ai'];
function site(){return SITES.find(x=>x.id===state.siteId)||SITES[0];}
const SITEDATA={};
function P(id,k){const d=SITEDATA[id];return (d&&typeof d==='object'&&d[k])?d[k]:null;}
function hasData(id){const d=SITEDATA[id];return !!(d&&typeof d==='object');}
function isLoading(id){const d=SITEDATA[id];return d===undefined||d==='loading';}
function acounts(id,k){let p=0,w=0,f=0,nd=0;const A=P(id,k);if(A)A.cats.forEach(c=>c.checks.forEach(ch=>{if(ch.s==='pass')p++;else if(ch.s==='warn')w++;else if(ch.s==='fail')f++;else if(ch.s==='nd')nd++;}));return{p,w,f,nd,total:p+w+f};}
function combined(id){if(!hasData(id))return null;return Math.round(PILLARS.reduce((s,k)=>s+P(id,k).overall,0)/PILLARS.length);}
let FULL={};const LIMIT={};
// Scans run on the server's job queue: POST /api/scan returns a job id and we
// poll it. Reopening the page rejoins the job already running for that site
// instead of queueing a second one.
const SCANST={};
function scanMsg(id,fallback){return SCANST[id]||fallback;}
const sleep=ms=>new Promise(f=>setTimeout(f,ms));
async function scanJob(s,deep,onstate){
 let jid=null;
 try{const r=await fetch('/api/scan/site/'+s.id+'?deep='+(deep?1:0));
  if(r.ok){const j=(await r.json()).job;if(j&&(j.status==='queued'||j.status==='running'))jid=j.id;}}catch(e){}
 for(let a=0;!jid&&a<120;a++){
  let r,j;
  try{r=await fetch('/api/scan',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:s.dom,location:s.loc,site_id:s.id,deep:!!deep})});j=await r.json();}catch(e){return{error:'Cannot reach the server'};}
  if(r.status===429){
   // The per-account in-flight cap just means "no slot yet" — open a dashboard
   // of six sites and three of them start here. Wait for a slot; only the daily
   // cap is a real stop.
   if(j&&j.reason==='inflight'){SCANST[s.id]='waiting for a slot\u2026';render();await sleep(4000);continue;}
   toast(j.error||'Scan limit reached');return{error:j.error||'limit',limit:true};
  }
  if(!r.ok||!j.id)return{error:(j&&j.error)||'Could not start the scan'};
  jid=j.id;
 }
 if(!jid)return{error:'No scan slot came free'};
 for(let i=0;i<400;i++){
  let st;
  try{const r=await fetch('/api/scan/'+jid);if(!r.ok)return{error:'Lost track of the scan'};st=await r.json();}catch(e){return{error:'Cannot reach the server'};}
  if(st.status==='done')return{result:st.result};
  if(st.status==='error')return{error:st.error||'The scan failed'};
  if(onstate)onstate(st);
  await new Promise(f=>setTimeout(f,1500));
 }
 return{error:'The scan is taking longer than expected'};
}
function scanProgress(id,deep){return st=>{const q=(st.queue&&st.queue.queued)||0;
 SCANST[id]=st.status==='queued'?('queued'+(q>1?' \u00b7 '+q+' ahead':'\u2026')):(deep?'deep scan\u2026':'scanning\u2026');render();};}
async function loadLive(id){id=id||state.siteId;const s=SITES.find(x=>x.id===id);if(!s)return;if(SITEDATA[id]&&SITEDATA[id]!=='loading')return;SITEDATA[id]='loading';render();
 const out=await scanJob(s,false,scanProgress(id,false));delete SCANST[id];
 LIMIT[id]=out.limit?out.error:null;
 SITEDATA[id]=(out.result&&out.result.pillars)?out.result.pillars:(out.limit?'limit':'error');render();
 if(typeof SITEDATA[id]==='object')loadFull(id);}
async function loadFull(id){if(FULL[id])return;const s=SITES.find(x=>x.id===id);if(!s)return;FULL[id]='loading';render();
 const out=await scanJob(s,true,scanProgress(id,true));delete SCANST[id];
 const d=out.result;
 if(d&&d.pillars){SITEDATA[id]=d.pillars;FULL[id]={pages:d.pages_crawled||0,total:d.pages_total||0};}else{FULL[id]='error';}
 render();}
function loadAll(){SITES.forEach(s=>{if(!SITEDATA[s.id])loadLive(s.id);});}
let GST=null;
async function loadGoogleStatus(){try{const r=await fetch('/api/google/status');GST=r.ok?await r.json():{configured:false,connected:false};}catch(e){GST={configured:false,connected:false};}render();}
async function googleDisconnect(){try{await fetch('/api/google/disconnect',{method:'POST'});}catch(e){}GST&& (GST.connected=false);toast('Google disconnected');render();}
function loadRefresh(id){delete SITEDATA[id];delete FULL[id];const s=SITES.find(x=>x.id===id);toast('Re-scanning '+(s?s.dom:'site'));loadLive(id);}
function ring(overall,size){
 if(overall==null)return `<svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${size/2-6}" fill="none" stroke="var(--ring-track)" stroke-width="9"/></svg><div class="rlbl"><div class="rn">\u2014</div></div>`;const r=size/2-6,C=2*Math.PI*r,off=C*(1-overall/100);const col=overall>=70?'var(--pass)':overall>=45?'var(--warn)':'var(--fail)';const c=size/2;return `<svg width="${size}" height="${size}"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--ring-track)" stroke-width="9"/><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}" transform="rotate(-90 ${c} ${c})"/></svg><div class="rlbl"><div class="rn">${overall}</div><div class="rx">/100</div></div>`;}

function siteCard(s){
 const st=SITEDATA[s.id];
 const loading=(st===undefined||st==='loading');
 let tag;
 if(loading){tag='<span class="sc-live scanning"><span class="spin"></span>'+scanMsg(s.id,'scanning…')+'</span>';}
 else if(st&&typeof st==='object'){
  const f=FULL[s.id];
  if(f==='loading'){tag='<span class="sc-live"><span class="spin"></span>'+scanMsg(s.id,'deep scan…')+'</span>';}
  else if(f&&f.pages){tag='<span class="sc-live"><span class="dot"></span>'+((f.total&&f.total>f.pages)?f.pages+' of '+f.total+' pages':f.pages+(f.pages===1?' page':' pages'))+'</span>';}
  else{tag='<span class="sc-live"><span class="dot"></span>live</span>';}
 }else if(st==='limit'){tag='<span class="sc-live err">scan limit reached</span>';}
 else{tag='<span class="sc-live err">couldn’t reach site</span>';}
 const pills=PILLARS.map(k=>{const M=PILLARMETA[k],A=P(s.id,k);
  const val=A?`<b>${A.overall}</b>`:(loading?'<i class="sk-bar"></i>':'<b>—</b>');
  return `<div class="sc-pill" style="color:${M.accd};background:${M.soft}"><span>${M.name}</span>${val}</div>`;}).join('');
 const title=escHtml(s.label||s.dom);
 return `<button class="scard${loading?' scanning-card':''}" onclick="openSite('${s.id}')">
  <span class="sc-menu" role="button" tabindex="0" title="Site settings" onclick="siteMenu(event,'${s.id}')"
   onkeydown="if(event.key==='Enter')siteMenu(event,'${s.id}')">
   <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg></span>
  <div class="sc-h"><div class="sc-ic">${title[0].toUpperCase()}</div>
   <div style="min-width:0"><div class="sc-dom">${title}</div>
    <div class="sc-loc">${s.label?escHtml(s.dom):(escHtml(s.loc)||'—')}</div></div>${tag}</div>
  <div class="sc-p">${pills}</div></button>`;
}
function addCard(label){
 return `<button class="scard add" onclick="addSiteModal()"><div class="add-i">+</div><div>${label}</div></button>`;
}

/* The first-run checklist. It reads live state rather than a stored flag, so it
   stays honest if a user deletes a site or disconnects Google later. */
function onboardHTML(){
 if(!SITES.length)return '';
 const scanned=SITES.some(s=>hasData(s.id));
 const targeted=SITES.some(s=>(s.kw||[]).length);
 const connected=!!(GST&&GST.connected);
 const steps=[
  [true,'Add your first site','Done — '+SITES.length+' tracked',''],
  [scanned,'Run an audit','Every check runs against the live site',
   `<button class="btn-s sm" onclick="openSite('${SITES[0].id}')">Open</button>`],
  [targeted,'Set target keywords','Unlocks rankings and competitor discovery',
   `<button class="btn-s sm" onclick="targetsModal('${SITES[0].id}')">Set them</button>`],
  [connected,'Connect Search Console','Your real clicks, impressions and queries',
   `<button class="btn-s sm" onclick="go('/settings/connections')">Connect</button>`],
 ];
 const done=steps.filter(s=>s[0]).length;
 if(done===steps.length)return '';
 return `<div class="onb"><div class="onb-h"><h3>Finish setting up</h3>
  <div class="onb-bar"><i style="width:${100*done/steps.length}%"></i></div>
  <span class="onb-c">${done} of ${steps.length}</span></div>
  ${steps.map(s=>`<div class="onb-i${s[0]?' done':''}">
   <span class="onb-t"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M5 12l5 5L20 6"/></svg></span>
   <div><div class="onb-n">${s[1]}</div><div class="onb-d">${s[2]}</div></div>
   ${s[0]?'':s[3]}</div>`).join('')}</div>`;
}
function emptyState(){
 return `<div class="empty">
  <div class="e-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></div>
  <h3>Let's see what the engines see</h3>
  <p>Add a site and SAGEO runs all 184 checks against it — Google, answer engines,
   local search and the AI assistants — then tells you exactly what to fix first.</p>
  <div class="empty-act"><button class="btn-p" onclick="addSiteModal()">Add your first site</button></div></div>`;
}
const MICON={
 gauge:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14l4-4"/><path d="M3.3 17a9 9 0 1 1 17.4 0"/></svg>',
 globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
 alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/></svg>',
};
function dashboardHTML(){
 if(!SITES.length)return emptyState();
 let F=0,W=0,ND=0;
 SITES.forEach(s=>PILLARS.forEach(k=>{const c=acounts(s.id,k);F+=c.f;W+=c.w;ND+=c.nd;}));
 const scored=SITES.map(s=>combined(s.id)).filter(v=>v!=null);
 const ov=scored.length?Math.round(scored.reduce((a,b)=>a+b,0)/scored.length)+'<small>/100</small>'
                       :'<span class="skel" style="width:56px;height:26px"></span>';
 const M=[['Overall visibility',ov,'gauge','brand'],['Sites tracked',SITES.length,'globe','seo'],
          ['Open issues',scored.length?F+W:'—','alert','warn'],['Failing checks',scored.length?F:'—','x','fail']];
 const worst=SITES.filter(s=>combined(s.id)!=null)
   .sort((a,b)=>combined(a.id)-combined(b.id))[0];
 const focus=worst?`<div class="sec-h"><div class="sec-t">Needs you most</div><div class="sp"></div>
   <button class="btn-s sm" onclick="openSite('${worst.id}')">Open ${escHtml(siteName(worst))}</button></div>
   <div class="grid">${siteCard(worst)}</div>`:'';
 return `<div class="mgrid">${M.map(m=>`<div class="metric" style="--mc:var(--${m[3]});--mc-soft:var(--${m[3]}-soft)"><span class="m-ic">${MICON[m[2]]}</span><div style="min-width:0"><div class="m-l">${m[0]}</div><div class="m-v">${m[1]}</div></div></div>`).join('')}</div>
  ${onboardHTML()}
  ${SITES.length>2?focus:''}
  <div class="sec-h"><div class="sec-t">Your sites</div><div class="sp"></div>
   <button class="btn-s sm" onclick="addSiteModal()">+ Add site</button></div>
  <div class="grid">${SITES.map(siteCard).join('')}${addCard('Add a site')}</div>`;
}
function sitesHTML(){
 if(!SITES.length)return emptyState();
 return `<div class="grid">${SITES.map(siteCard).join('')}${addCard('Add a site')}</div>`;
}

const MARKETS=[['us','United States'],['gb','United Kingdom'],['in','India'],['ca','Canada'],['au','Australia'],['de','Germany'],['fr','France'],['ae','UAE'],['sg','Singapore'],['jp','Japan']];
const MKNAME=Object.fromEntries(MARKETS);
let RANKINGS={};
async function loadRankings(id,force,peek){
 if(RANKINGS[id]&&RANKINGS[id]!=='loading'&&!force&&!(RANKINGS[id].unchecked&&!peek))return;
 RANKINGS[id]='loading';render();
 const q=force?'?refresh=1':(peek?'?peek=1':'');
 try{const r=await fetch('/api/rankings/'+id+q);RANKINGS[id]=r.ok?await r.json():{error:1};}catch(e){RANKINGS[id]={error:1};}
 render();
 if(!peek&&RHIST[id])loadRankHist(id,1);
}
function mkName(c){return MKNAME[c]||c.toUpperCase();}
function rankCell(cell){
 if(cell.position==null)return '<td class="rk-cell"><span class="rk-none">—</span></td>';
 const cls=cell.page1?'rk-good':(cell.position<=20?'rk-mid':'rk-none');
 return `<td class="rk-cell"><span class="${cls}">#${cell.position}</span></td>`;
}
function rankingsCard(s){
 const id=s.id;const R=RANKINGS[id];
 const hasTargets=(s.kw&&s.kw.length)&&(s.markets&&s.markets.length);
 let inner;
 if(!hasTargets){
  inner=`<div class="rk-empty"><div>Track where <b>${s.dom}</b> ranks in each country you care about — rankings differ by location.</div><button class="btn-p" onclick="targetsModal('${id}')">Set keywords &amp; countries</button></div>`;
 }else if(!R){
  inner=`<div class="rk-empty"><div>Keywords: ${s.kw.map(k=>`<span class="kw-chip">${k}</span>`).join(' ')}<br>Countries: ${s.markets.map(mkName).join(', ')}</div><div><button class="btn-p" onclick="loadRankings('${id}')">Check rankings</button> <button class="btn-s" onclick="targetsModal('${id}')">Edit</button></div></div>`;
 }else if(R==='loading'){
  inner=`<div class="rk-empty"><span class="spin"></span> Checking Google in ${s.markets.length} countr${s.markets.length===1?'y':'ies'}…</div>`;
 }else if(R.error){
  inner=`<div class="rk-empty">Couldn't load rankings. <button class="btn-s" onclick="loadRankings('${id}',1)">Retry</button></div>`;
 }else if(R.needsSetup){
  inner=`<div class="rk-empty"><div>Add keywords and countries first.</div><button class="btn-p" onclick="targetsModal('${id}')">Set targets</button></div>`;
 }else if(R.unchecked){
  inner=`<div class="rk-empty"><div>Not checked today. Keywords: ${s.kw.map(k=>`<span class="kw-chip">${k}</span>`).join(' ')}<br>Countries: ${s.markets.map(mkName).join(', ')}</div><div><button class="btn-p" onclick="loadRankings('${id}')">Check rankings</button> <button class="btn-s" onclick="targetsModal('${id}')">Edit</button></div></div>`;
 }else if(R.live===false){
  inner=`<div class="rk-empty"><div>Rankings need a serper.dev key — add <b>SERPER_API_KEY</b> to your .env and restart.<br>Keywords: ${s.kw.join(', ')} · Countries: ${s.markets.map(mkName).join(', ')}</div><button class="btn-s" onclick="targetsModal('${id}')">Edit targets</button></div>`;
 }else{
  const head=`<tr><th>Keyword</th>${R.markets.map(m=>`<th>${mkName(m)}</th>`).join('')}</tr>`;
  const body=R.rows.map(row=>`<tr><td class="rk-kw">${row.keyword}</td>${row.cells.map(rankCell).join('')}</tr>`).join('');
  inner=`<div class="rk-wrap"><table class="rk-tbl">${head}${body}</table></div><div class="rk-legend"><span><span class="rk-good">#1–10</span> first page</span><span><span class="rk-mid">#11–20</span> page 2</span><span><span class="rk-none">—</span> not in top 20</span><span style="margin-left:auto"><button class="btn-s" onclick="loadRankings('${id}',1)">↻ Refresh</button> <button class="btn-s" onclick="targetsModal('${id}')">Edit</button></span></div>`;
 }
 return `<div class="card"><h3 class="c-t">Rankings by country</h3>${inner}</div>`;
}
function scanState(s){
 if(isLoading(s.id))return `<div class="errcard"><h3><span class="spin"></span> Scanning ${s.dom}\u2026</h3><p>${(SCANST[s.id]||'').indexOf('queued')===0?'Waiting for a free scan worker \u2014 '+SCANST[s.id]+'.':'Fetching the site and crawling its key pages.'}</p></div>`;
 if(SITEDATA[s.id]==='limit')return `<div class="errcard"><h3>Scan limit reached</h3><p>${LIMIT[s.id]||'This account is out of scans for today.'}</p><button class="btn-p" onclick="loadRefresh('${s.id}')">Try again</button></div>`;
 return `<div class="errcard"><h3>Couldn\u2019t reach ${s.dom}</h3><p>The site didn\u2019t respond, or blocked our crawler. Nothing is shown rather than guessed.</p><button class="btn-p" onclick="loadRefresh('${s.id}')">Try again</button></div>`;
}
let TRAFFIC={},COMPS={},CMP={},HIST={};
const CC={usa:'United States',gbr:'United Kingdom',ind:'India',can:'Canada',aus:'Australia',deu:'Germany',fra:'France',are:'UAE',sgp:'Singapore',jpn:'Japan',esp:'Spain',ita:'Italy',nld:'Netherlands',bra:'Brazil',zaf:'South Africa',pak:'Pakistan',phl:'Philippines',idn:'Indonesia',mex:'Mexico',pol:'Poland'};
function ccName(c){return CC[(c||'').toLowerCase()]||(c||'').toUpperCase();}
function nf(v){return v>=1000?(v/1000).toFixed(v>=10000?0:1)+'k':String(v);}
function setTTab(t){state.ttab=t;render();}
async function loadTraffic(id){if(TRAFFIC[id]&&TRAFFIC[id]!=='loading')return;TRAFFIC[id]='loading';render();try{const r=await fetch('/api/traffic/'+id);TRAFFIC[id]=r.ok?await r.json():{error:1};}catch(e){TRAFFIC[id]={error:1};}render();}
// Who you compete with depends on where the search happens, so the competitor
// set is cached per (site, scope) rather than per site.
const KWS={};
function cscope(){return state.cscope||'world';}
function cplaceOf(s){return state.cplace!==undefined?state.cplace:(s?s.loc:'')||'';}
function ckey(id){const sc=cscope();return id+'|'+sc+'|'+(sc==='country'?(state.ccountry||'us'):sc==='local'?cplaceOf(SITES.find(x=>x.id===id)):'');}
function cquery(id){const sc=cscope();let q='?scope='+sc;
 if(sc==='country')q+='&country='+encodeURIComponent(state.ccountry||'us');
 if(sc==='local')q+='&place='+encodeURIComponent(cplaceOf(SITES.find(x=>x.id===id)));
 return q;}
async function loadCompetitors(id){const k=ckey(id);if(COMPS[k]&&COMPS[k]!=='loading')return;COMPS[k]='loading';render();try{const r=await fetch('/api/competitors/'+id+cquery(id));COMPS[k]=r.ok?await r.json():{error:1};}catch(e){COMPS[k]={error:1};}render();}
function setScope(sc){state.cscope=sc;state.cmp=null;render();loadCompetitors(state.siteId);}
function setCountry(cc){state.ccountry=cc;state.cscope='country';render();loadCompetitors(state.siteId);}
function setPlace(){const el=document.getElementById('cplace');if(!el)return;state.cplace=el.value.trim();state.cscope='local';render();loadCompetitors(state.siteId);}
function forgetComps(id){Object.keys(COMPS).forEach(k=>{if(k.indexOf(id+'|')===0)delete COMPS[k];});}

// Read target keywords off the site itself — the alternative is a blank box
// nobody fills in.
async function suggestKeywords(id){KWS[id]='loading';render();
 try{const r=await fetch('/api/keywords/'+id);const d=await r.json();KWS[id]=r.ok?d:{ok:false,error:(d&&d.error)||'Could not read the site'};}
 catch(e){KWS[id]={ok:false,error:'Cannot reach the server'};}
 const S=KWS[id];if(S&&S.keywords)S.picked=S.keywords.slice(0,5).map(k=>k.kw);
 render();}
function toggleKw(id,kw){const S=KWS[id];if(!S||!S.picked)return;const i=S.picked.indexOf(kw);
 if(i>=0)S.picked.splice(i,1);else if(S.picked.length>=5)toast('Five keywords is the limit');else S.picked.push(kw);
 render();}
async function useKeywords(id){const S=KWS[id];if(!S||!(S.picked||[]).length){toast('Pick at least one keyword');return;}
 const site=SITES.find(x=>x.id===id)||{};
 try{const r=await fetch('/api/sites/'+id+'/targets',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({keywords:S.picked,markets:site.markets||[]})});
  const j=await r.json();if(!r.ok){toast(j.error||'Could not save');return;}
  const i=SITES.findIndex(x=>x.id===id);if(i>=0)SITES[i]=j;
  delete KWS[id];forgetComps(id);delete RANKINGS[id];
  toast('Keywords saved \u2014 finding competitors');loadCompetitors(id);}
 catch(e){toast('Cannot reach the server');}}
async function loadCompare(id,dom){const k=id+'|'+dom;if(CMP[k]==='loading')return;CMP[k]='loading';state.cmp=k;render();try{const r=await fetch('/api/competitors/'+id+'/compare?domain='+encodeURIComponent(dom));CMP[k]=r.ok?await r.json():{error:'Request failed'};}catch(e){CMP[k]={error:'Cannot reach the server'};}render();}
async function loadHistory(id){if(HIST[id])return;HIST[id]='loading';try{const r=await fetch('/api/history/'+id);HIST[id]=r.ok?await r.json():[];}catch(e){HIST[id]=[];}render();}

function lineChart(pts,w,h,color){
 if(!pts||pts.length<2)return '';
 const mx=Math.max.apply(null,pts),mn=Math.min.apply(null,pts),rg=(mx-mn)||1,step=w/(pts.length-1);
 const d=pts.map((v,i)=>(i?'L':'M')+(i*step).toFixed(1)+','+(h-5-((v-mn)/rg)*(h-12)).toFixed(1)).join(' ');
 return `<svg class="chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function tiles(items){return `<div class="tiles">${items.map(t=>`<div class="tile"><div class="tl-l">${t[0]}</div><div class="tl-v">${t[1]}</div>${t[2]?`<div class="tl-d ${t[3]||''}">${t[2]}</div>`:''}</div>`).join('')}</div>`;}

function trendCard(id){
 const h=HIST[id];
 if(!h||h==='loading')return '';
 if(!h.length||h.length<2)return `<div class="card"><h3 class="c-t">Score history</h3><p class="c-s">Scores are recorded once a day. Come back tomorrow to see the trend.</p></div>`;
 const series=[['combined','Combined','var(--brand)'],['seo','SEO','var(--seo)'],['aeo','AEO','var(--aeo)'],['geo','GEO','var(--geo)'],['ai','AI','var(--ai)']];
 return `<div class="card"><h3 class="c-t">Score history <span class="c-sm">${h.length} days</span></h3><div class="trends">${series.map(s=>{const pts=h.map(r=>r[s[0]]).filter(v=>v!=null);const last=pts.length?pts[pts.length-1]:0;const first=pts.length?pts[0]:0;const dl=last-first;return `<div class="trend"><div class="tr-h"><span class="tr-n">${s[1]}</span><span class="tr-v">${last}<small>/100</small></span></div>${lineChart(pts,120,34,s[2])}<div class="tr-d ${dl>0?'up':(dl<0?'down':'')}">${dl>0?'+':''}${dl} since ${h[0].day||'start'}</div></div>`;}).join('')}</div></div>`;
}

function trafficHTML(s){
 const T=TRAFFIC[s.id];
 if(!T||T==='loading')return `<div class="errcard"><h3><span class="spin"></span> Loading Search Console data\u2026</h3></div>`;
 if(T.error)return `<div class="errcard"><h3>Couldn\u2019t load traffic</h3><p>Search Console didn\u2019t return data for this site.</p><button class="btn-s" onclick="delete TRAFFIC['${s.id}'];loadTraffic('${s.id}')">Retry</button></div>`;
 if(!T.connected)return `<div class="errcard"><h3>Connect Google Search Console</h3><p>Real clicks, impressions, CTR and positions for <b>${s.dom}</b> \u2014 straight from your own Search Console account.</p><button class="btn-p" onclick="location.href='/api/google/login'">Connect Google</button></div>`;
 if(!T.verified)return `<div class="errcard"><h3>${s.dom} isn\u2019t in your Search Console</h3><p>Google is connected, but this domain isn\u2019t a verified property on your account. Verify it in Search Console, then reload.</p></div>`;
 const t=T.totals||{};
 const tt=state.ttab||'queries';
 const SETS={queries:['query','Query'],pages:['page','Page'],countries:['country','Country'],devices:['device','Device']};
 const rows=(T[tt]||[]);
 const kf=SETS[tt][0];
 const body=rows.length?rows.map(r=>{let label=r[kf]||'\u2014';if(tt==='countries')label=ccName(label);if(tt==='devices')label=label.charAt(0)+label.slice(1).toLowerCase();if(tt==='pages')label=label.replace(/^https?:\/\/[^/]+/,'')||'/';return `<tr><td class="tk" title="${escHtml(r[kf]||'')}">${escHtml(label)}</td><td>${nf(r.clicks)}</td><td>${nf(r.impressions)}</td><td>${r.ctr}%</td><td>${r.position}</td></tr>`;}).join(''):'<tr><td colspan="5" class="c-s">No data in this window.</td></tr>';
 const dayPts=(T.byday||[]).map(r=>r.clicks);
 return tiles([['Clicks',nf(t.clicks||0),T.delta!=null?(T.delta>0?'+':'')+T.delta+'% vs previous '+T.days+'d':'',T.delta>0?'up':(T.delta<0?'down':'')],['Impressions',nf(t.impressions||0)],['Average CTR',(t.ctr||0)+'%'],['Average position',t.position||'\u2014']])
 +`<div class="card"><h3 class="c-t">Clicks per day <span class="c-sm">last ${T.days} days</span></h3>${dayPts.length>1?lineChart(dayPts,600,90,'var(--brand)'):'<p class="c-s">Not enough days of data yet.</p>'}</div>`
 +`<div class="card"><h3 class="c-t">Search performance</h3><div class="tabs sub">${Object.keys(SETS).map(k=>`<button class="tab ${tt===k?'on':''}" onclick="setTTab('${k}')">${SETS[k][1]==='Query'?'Queries':SETS[k][1]+'s'}</button>`).join('')}</div><div class="tblwrap"><table class="dtbl"><tr><th>${SETS[tt][1]}</th><th>Clicks</th><th>Impr.</th><th>CTR</th><th>Pos.</th></tr>${body}</table></div></div>`;
}

function scopeBar(s){
 const sc=cscope(),cc=state.ccountry||'us';
 const opts=MARKETS.map(m=>`<option value="${m[0]}"${m[0]===cc?' selected':''}>${m[1]}</option>`).join('');
 return `<div class="scopebar">
  <div class="scopetabs">
   <button class="scopet${sc==='world'?' on':''}" onclick="setScope('world')">Worldwide</button>
   <button class="scopet${sc==='country'?' on':''}" onclick="setScope('country')">Country</button>
   <button class="scopet${sc==='local'?' on':''}" onclick="setScope('local')">State or city</button>
  </div>
  ${sc==='country'?`<select class="scopein" onchange="setCountry(this.value)">${opts}</select>`:''}
  ${sc==='local'?`<input class="scopein" id="cplace" value="${escHtml(cplaceOf(s))}" placeholder="Texas, United States" onkeydown="if(event.key==='Enter')setPlace()"><button class="btn-s sm" onclick="setPlace()">Go</button>`:''}
  <span class="scopenote">${sc==='world'?'Google\u2019s global results \u2014 who leads your market anywhere.':sc==='country'?'Results as they appear inside that country.':'Results for one place \u2014 this is where local rivals show up.'}</span>
 </div>`;
}

function keywordPicker(s){
 const S=KWS[s.id];
 if(S==='loading')return `<div class="card"><h3 class="c-t"><span class="spin"></span> Finding your keywords\u2026</h3><p class="c-s">Checking Search Console for the searches that already bring you traffic, and crawling your pages for what you sell.</p></div>`;
 if(S&&S.ok===false)return `<div class="card"><h3 class="c-t">Couldn\u2019t read the site</h3><p class="c-s">${escHtml(S.error||'')}</p><button class="btn-s" onclick="suggestKeywords('${s.id}')">Try again</button> <button class="btn-s" onclick="targetsModal('${s.id}')">Type them instead</button></div>`;
 if(S&&S.keywords){
  if(!S.keywords.length)return `<div class="card"><h3 class="c-t">Nothing clear enough to suggest</h3><p class="c-s">We read ${S.pages_read} page${S.pages_read===1?'':'s'} but couldn\u2019t find distinct product or heading text. Set them yourself \u2014 you know the terms your buyers use.</p><button class="btn-p" onclick="targetsModal('${s.id}')">Set keywords</button></div>`;
  const picked=S.picked||[];
  const chips=S.keywords.map(k=>{
   const gsc=k.source==='gsc';
   const note=gsc?(nf(k.impressions)+' impressions \u00b7 avg #'+Math.round(k.position)):escHtml(k.why);
   return `<button class="kwchip${picked.indexOf(k.kw)>=0?' on':''}${gsc?' real':''}" onclick="toggleKw('${s.id}','${escHtml(k.kw).replace(/'/g,"\\'")}')"><b>${escHtml(k.kw)}</b><i>${note}</i></button>`;}).join('');
  const nreal=S.from_search_console||0;
  const head=nreal?`Your real searches <span class="c-sm">${nreal} from Search Console \u00b7 ${S.pages_read} page${S.pages_read===1?'':'s'} read</span>`
                 :`From your site <span class="c-sm">${S.pages_read} page${S.pages_read===1?'':'s'} read${S.is_shop?' \u00b7 online store':''}</span>`;
  const blurb=nreal?`The first ${nreal} are what people actually typed to reach you, from Search Console \u2014 measured demand, not a guess. The rest come from your own product names and headings. Pick up to five to track.`
                  :`These come from your own product names, headings and page titles \u2014 nothing invented. Connect Search Console in Settings and we\u2019ll use your real searches instead. Pick up to five to track.`;
  return `<div class="card"><h3 class="c-t">${head}</h3>
   <p class="c-s">${blurb}</p>
   <div class="kwchips">${chips}</div>
   <div class="kwact"><button class="btn-p" onclick="useKeywords('${s.id}')">Use ${picked.length} keyword${picked.length===1?'':'s'}</button><button class="btn-s" onclick="targetsModal('${s.id}')">Edit by hand</button></div></div>`;
 }
 return '';
}

function hostOf(u){return String(u||'').replace(/^https?:\/\//,'').replace(/^www\./,'').split(/[/?#]/)[0];}
function competitorsHTML(s){
 const C=COMPS[ckey(s.id)];
 if(!C||C==='loading')return scopeBar(s)+`<div class="errcard"><h3><span class="spin"></span> Finding who ranks against you\u2026</h3></div>`;
 if(C.error)return scopeBar(s)+`<div class="errcard"><h3>Couldn\u2019t load competitors</h3><button class="btn-s" onclick="forgetComps('${s.id}');loadCompetitors('${s.id}')">Retry</button></div>`;
 if(C.live===false)return `<div class="errcard"><h3>Competitor discovery needs SERP data</h3><p>Add <b>SERPER_API_KEY</b> to your <code>.env</code> and restart to see who ranks alongside you.</p></div>`;
 if(C.needsPlace)return scopeBar(s)+`<div class="errcard"><h3>Which place?</h3><p>Type a city, state or region above \u2014 local competitors are whoever Google shows people searching there.</p></div>`;
 if(C.needsKeywords||!(C.keywords||[]).length){
  const S=KWS[s.id];
  return (S?'':`<div class="errcard"><h3>What should you rank for?</h3><p>Competitors are worked out from who shares your search results, so we need your target keywords. We can find them for you \u2014 from your Search Console searches if it\u2019s connected, otherwise from your product names, headings and page titles.</p><button class="btn-p" onclick="suggestKeywords('${s.id}')">Find my keywords</button> <button class="btn-s" onclick="targetsModal('${s.id}')">Set them myself</button></div>`)+keywordPicker(s);
 }
 const kws=C.keywords||[];
 const head=`<tr><th>Competitor</th><th>Shared keywords</th>${kws.map(k=>`<th class="kwh" title="${escHtml(k)}">${escHtml(k.length>16?k.slice(0,15)+'\u2026':k)}</th>`).join('')}<th></th></tr>`;
 const mine=`<tr class="mine"><td class="tk">${escHtml(hostOf(s.dom))} <span class="you">you</span></td><td>\u2014</td>${kws.map(k=>{const p=(C.my_positions||{})[k];return `<td>${p?`<span class="${p<=10?'rk-good':'rk-mid'}">#${p}</span>`:'<span class="rk-none">\u2014</span>'}</td>`;}).join('')}<td></td></tr>`;
 const rows=(C.competitors||[]).map(c=>`<tr><td class="tk">${escHtml(c.domain)}</td><td>${c.overlap}</td>${kws.map(k=>{const p=c.positions[k];return `<td>${p?`<span class="${p<=10?'rk-good':'rk-mid'}">#${p}</span>`:'<span class="rk-none">\u2014</span>'}</td>`;}).join('')}<td><button class="btn-s sm" onclick="loadCompare('${s.id}','${escHtml(c.domain)}')">Compare</button></td></tr>`).join('');
 let panel='';
 const k=state.cmp,R=k?CMP[k]:null;
 if(R==='loading')panel=`<div class="card"><h3 class="c-t"><span class="spin"></span> Auditing both sites\u2026</h3><p class="c-s">Running all ${'\u200b'}checks against each site. This takes a few seconds.</p></div>`;
 else if(R&&R.error)panel=`<div class="card"><h3 class="c-t">Comparison failed</h3><p class="c-s">${escHtml(R.error)}</p></div>`;
 else if(R&&R.you){
  const bar=(a,b)=>`<div class="vs"><div class="vs-n">${a.domain}</div><div class="vs-b"><i style="width:${a.combined}%"></i></div><b>${a.combined}</b></div><div class="vs"><div class="vs-n">${b.domain}</div><div class="vs-b them"><i style="width:${b.combined}%"></i></div><b>${b.combined}</b></div>`;
  const pil=PILLARS.map(x=>`<tr><td>${PILLARMETA[x].name}</td><td><b>${R.you.pillars[x]}</b></td><td>${R.them.pillars[x]}</td><td class="${R.you.pillars[x]>=R.them.pillars[x]?'up':'down'}">${R.you.pillars[x]-R.them.pillars[x]>0?'+':''}${R.you.pillars[x]-R.them.pillars[x]}</td></tr>`).join('');
  const lose=R.losing.length?R.losing.map(x=>`<div class="gap"><span class="btag" style="background:${PILLARMETA[x.pillar].soft};color:${PILLARMETA[x.pillar].accd}">${PILLARMETA[x.pillar].name}</span><span class="gp-n">${escHtml(x.check)}</span><span class="cbadge b-${x.you}">${x.you==='warn'?'Warning':'Fail'}</span></div>`).join(''):'<p class="c-s">Nothing \u2014 you match or beat them on every check.</p>';
  panel=`<div class="card"><h3 class="c-t">${R.you.domain} vs ${R.them.domain}</h3>${bar(R.you,R.them)}<div class="tblwrap"><table class="dtbl vt"><tr><th>Pillar</th><th>You</th><th>Them</th><th>Diff</th></tr>${pil}</table></div></div>`
   +`<div class="card"><h3 class="c-t">They pass, you don\u2019t <span class="c-sm">${R.losing_total} checks</span></h3><p class="c-s">Fix these to close the gap. You already lead on ${R.leading_total}.</p>${lose}</div>`;
 }
 const where=C.scope==='local'?('in '+escHtml(C.place||'')):C.scope==='country'?('in '+mkName(C.gl||'')):'worldwide';
 const empty=(C.competitors||[]).length?'':`<tr><td colspan="${kws.length+3}" class="c-s">No one else ranked for these keywords ${where}. Try a wider scope or different keywords.</td></tr>`;
 return scopeBar(s)+`<div class="card"><h3 class="c-t">Top ${(C.competitors||[]).length||5} competitors <span class="c-sm">${where}</span></h3><p class="c-s">Worked out from the top 10 for each of your target keywords \u2014 not a guess. <button class="linkbtn" onclick="delete KWS['${s.id}'];suggestKeywords('${s.id}')">Find my keywords again</button></p><div class="tblwrap"><table class="dtbl">${head}${mine}${rows}${empty}</table></div></div>`+panel;
}

/* ===========================================================================
   Rank history — positions per keyword x country, one point per day
   =========================================================================== */
let RHIST={};
async function loadRankHist(id,force){
 if(RHIST[id]&&RHIST[id]!=='loading'&&!force)return;
 RHIST[id]='loading';render();
 const r=await req('/api/rankings/'+id+'/history');
 RHIST[id]=r.ok?r.data:{error:r.data.error||'Could not load history'};render();
}
function rankSpark(pts,w,h){
 // Lower is better, so #1 sits at the top. A day outside the top 20 breaks the line.
 const got=pts.map(p=>p.position).filter(v=>v);
 if(got.length<2)return '<span class="c-sm">'+(got.length?'one day so far':'not ranked yet')+'</span>';
 const mx=Math.max(20,...got),step=w/(pts.length-1);
 let d='',pen=false;
 pts.forEach((p,i)=>{
  if(!p.position){pen=false;return;}
  const y=(4+((p.position-1)/(mx-1))*(h-8)).toFixed(1);
  d+=(pen?'L':'M')+(i*step).toFixed(1)+','+y+' ';pen=true;
 });
 return `<svg class="chart spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="var(--brand)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function posTxt(p){return p?'#'+p:'<span class="rk-none">—</span>';}
function rankHistCard(s){
 const H=RHIST[s.id];
 if(!H||H==='loading')return `<div class="card"><h3 class="c-t"><span class="spin"></span> Loading rank history…</h3></div>`;
 if(H.error)return `<div class="card"><h3 class="c-t">Couldn’t load rank history</h3><p class="c-s">${escHtml(H.error)}</p></div>`;
 if(!H.series.length)return `<div class="card"><h3 class="c-t">Rank history</h3><p class="c-s">Every rankings check is stored, one per day. Check rankings above to record today${has('scheduled')?' — nightly re-scans add a point every day from now on.':'. With an active plan, rankings are re-checked every night.'}</p></div>`;
 const rows=H.series.map(x=>{
  const dl=(x.first&&x.last)?x.first-x.last:null;
  const ch=dl==null?(x.last&&!x.first?'<span class="up">new</span>':(x.first&&!x.last?'<span class="down">dropped out</span>':'—'))
   :(dl>0?`<span class="up">▲ ${dl}</span>`:dl<0?`<span class="down">▼ ${-dl}</span>`:'—');
  return `<tr><td class="tk">${escHtml(x.keyword)}</td><td>${mkName(x.market)}</td><td class="sparkcell">${rankSpark(x.points,140,30)}</td><td>${posTxt(x.first)}</td><td><b>${posTxt(x.last)}</b></td><td>${posTxt(x.best)}</td><td>${ch}</td></tr>`;}).join('');
 return `<div class="card"><h3 class="c-t">Rank history <span class="c-sm">last ${H.days} days · top 20 tracked</span></h3>
  <p class="c-s">Where you’ve ranked each day a check ran. A gap in the line is a day you weren’t in the top 20.</p>
  <div class="tblwrap"><table class="dtbl"><tr><th>Keyword</th><th>Country</th><th>Trend</th><th>First</th><th>Now</th><th>Best</th><th>Change</th></tr>${rows}</table></div></div>`;
}
function rankingsTabHTML(s){return rankingsCard(s)+rankHistCard(s);}

/* ===========================================================================
   Shared helpers for paid screens
   =========================================================================== */
function lockCard(title,body){
 return `<div class="errcard"><h3>${title} <span class="lock">Upgrade</span></h3><p>${body}</p><button class="btn-p" onclick="upgradeModal()">See plans</button></div>`;
}
async function pollJob(jid,onstate){
 const t0=Date.now();
 while(Date.now()-t0<15*60*1000){
  const r=await req('/api/scan/'+jid);
  if(!r.ok)return {error:r.data.error||'Lost track of the job'};
  if(onstate)onstate(r.data);
  if(r.data.status==='done')return r.data;
  if(r.data.status==='error')return {error:r.data.error||'The run failed'};
  await new Promise(res=>setTimeout(res,2500));
 }
 return {error:'Still running — check back in a few minutes.'};
}
function fmtN(v){return v==null?'—':nf(Math.round(v));}
function money(v){return v==null?'—':'$'+(v>=100?Math.round(v).toLocaleString():Number(v).toFixed(2));}
function kdTag(v){if(v==null)return '<span class="rk-none">—</span>';const c=v>=70?'b-fail':v>=40?'b-warn':'b-pass';return `<span class="cbadge ${c}">${v}</span>`;}
function bars(items,max){ // [[label,value,isYou]]
 max=max||Math.max(1,...items.map(i=>i[1]||0));
 return items.map(i=>`<div class="vs"><div class="vs-n">${i[0]}</div><div class="vs-b${i[2]?'':' them'}"><i style="width:${Math.round(100*(i[1]||0)/max)}%"></i></div><b>${i[1]==null?'—':i[1]}${i[3]||''}</b></div>`).join('');
}

/* ===========================================================================
   AI visibility — share of voice across the assistants
   =========================================================================== */
const ENGNAME={claude:'Claude',chatgpt:'ChatGPT',perplexity:'Perplexity',gemini:'Gemini'};
const ENGKEY={claude:'ANTHROPIC_API_KEY',chatgpt:'OPENAI_API_KEY',perplexity:'PERPLEXITY_API_KEY',gemini:'GOOGLE_API_KEY'};
let VIS={},VISRUN={};
async function loadVis(id,force){
 if(VIS[id]&&VIS[id]!=='loading'&&!force)return;
 VIS[id]='loading';render();
 const r=await req('/api/visibility/'+id);
 VIS[id]=r.ok?r.data:(r.status===402?{locked:1}:{error:r.data.error||'Could not load'});render();
}
function visSetupOpen(id){state.visEdit=state.visEdit===id?null:id;render();}
function addSuggested(id,i){const V=VIS[id];const el=document.getElementById('vis-prompts');if(!V||!el)return;
 const lines=el.value.split('\n').map(x=>x.trim()).filter(Boolean);const p=V.suggested[i];
 if(lines.indexOf(p)<0&&lines.length<V.max_prompts)lines.push(p);el.value=lines.join('\n');}
async function saveVis(id){
 const prompts=document.getElementById('vis-prompts').value.split('\n').map(x=>x.trim()).filter(Boolean);
 const rivals=document.getElementById('vis-rivals').value.split(',').map(x=>x.trim()).filter(Boolean);
 const brand=document.getElementById('vis-brand').value.trim();
 const r=await put('/api/visibility/'+id,{prompts,rivals,brand});
 if(!r.ok){toast(r.data.error||'Could not save','err');return;}
 VIS[id]=r.data;state.visEdit=null;toast('Saved');render();
}
async function runVis(id){
 VISRUN[id]='starting…';render();
 const r=await post('/api/visibility/'+id+'/run');
 if(!r.ok){delete VISRUN[id];toast(r.data.error||'Could not start','err');render();return;}
 const out=await pollJob(r.data.id,st=>{VISRUN[id]=st.status==='queued'?'waiting for a worker…':'asking the assistants…';render();});
 delete VISRUN[id];
 if(out.error){toast(out.error,'err');}
 else if(out.result&&out.result.ok===false){toast(out.result.error||'Nothing came back','err');}
 else toast('Answers collected');
 loadVis(id,1);
}
function visSetup(s,V){
 const open=state.visEdit===s.id||!V.prompts.length;
 const live=V.engines_live||[];
 const eng=V.engines_all.map(e=>`<span class="engchip ${live.indexOf(e)>=0?'on':''}" title="${live.indexOf(e)>=0?'Asked on every run':'Add '+ENGKEY[e]+' to .env to include it'}">${ENGNAME[e]}${live.indexOf(e)>=0?'':' · not set'}</span>`).join('');
 if(!open)return `<div class="card visbar"><div style="min-width:0"><h3 class="c-t">Tracking ${V.prompts.length} prompt${V.prompts.length===1?'':'s'} for <b>${escHtml(V.brand)}</b></h3>
  <p class="c-s" style="margin:0">${V.rivals.length?'Against '+V.rivals.map(escHtml).join(', '):'No competitors tracked — add some to measure share of voice.'}</p></div>
  <div class="engchips">${eng}</div>
  <div style="display:flex;gap:8px">${VISRUN[s.id]?`<button class="btn-p" disabled><span class="spin"></span> ${VISRUN[s.id]}</button>`:`<button class="btn-p" onclick="runVis('${s.id}')">Run now</button>`}<button class="btn-s" onclick="visSetupOpen('${s.id}')">Edit</button></div></div>`;
 const sug=(V.suggested||[]).map((p,i)=>`<button class="kwchip" onclick="addSuggested('${s.id}',${i})"><b>+ ${escHtml(p)}</b></button>`).join('');
 return `<div class="card"><h3 class="c-t">What should we ask the assistants?</h3>
  <p class="c-s">Write the questions your buyers would type into ChatGPT or Claude — one per line, up to ${V.max_prompts}. Every run asks each one on every engine with a key: <span class="engchips inline">${eng}</span></p>
  <div class="visform">
   <label>Your brand, as answers would name it<input id="vis-brand" value="${escHtml(V.brand_set?V.brand:'')}" placeholder="${escHtml(V.brand)}"></label>
   <label>Competitors to compare against <i>comma-separated, up to ${V.max_rivals}</i><input id="vis-rivals" value="${escHtml(V.rivals.join(', '))}" placeholder="Rival One, Rival Two"></label>
   <label>Prompts <i>one per line</i><textarea id="vis-prompts" rows="5" placeholder="What is the best … for …?">${escHtml(V.prompts.join('\n'))}</textarea></label>
  </div>
  ${sug?`<p class="c-s" style="margin:12px 0 0">Built from your target keywords — click to add:</p><div class="kwchips">${sug}</div>`:''}
  <div class="kwact"><button class="btn-p" onclick="saveVis('${s.id}')">Save</button>${V.prompts.length?`<button class="btn-s" onclick="visSetupOpen('${s.id}')">Cancel</button>`:''}</div></div>`;
}
function visHTML(s){
 const V=VIS[s.id];
 if(!V||V==='loading')return `<div class="errcard"><h3><span class="spin"></span> Loading AI visibility…</h3></div>`;
 if(V.locked)return lockCard('AI share of voice','Track the questions your buyers ask ChatGPT, Claude, Perplexity and Gemini — how often each one names you, where you rank against competitors, how it talks about you and which sources it cites.');
 if(V.error)return `<div class="errcard"><h3>Couldn’t load AI visibility</h3><p>${escHtml(V.error)}</p><button class="btn-s" onclick="loadVis('${s.id}',1)">Retry</button></div>`;
 const setup=visSetup(s,V);
 if(!V.prompts.length)return setup;
 const S=V.summary;
 if(!S)return setup+`<div class="errcard"><h3>No answers yet</h3><p>Run the prompts to see how often each assistant names ${escHtml(V.brand)}.${(V.engines_live||[]).length?'':' No AI engine keys are set on this server yet.'}</p></div>`;
 const head=tiles([
  ['Share of voice',S.share_of_voice==null?'—':S.share_of_voice+'<small>%</small>',S.share_of_voice==null?'add competitors to measure':'your mentions vs tracked rivals'],
  ['Mention rate',S.mention_rate+'<small>%</small>',S.answers+' answers on '+V.day],
  ['Average position',S.avg_rank==null?'—':'#'+S.avg_rank,'among brands named'],
  ['Your site in sources',S.cited_you,S.answers_with_sources+' answers drew on the web'],
 ]);
 const engRows=V.engines_all.map(e=>{const x=S.engines[e];
  return x?[ENGNAME[e],x.rate,1,'%']:[ENGNAME[e]+' <span class="c-sm">not measured</span>',null,1];});
 const engCard=`<div class="card"><h3 class="c-t">Mention rate by assistant</h3><p class="c-s">Share of answers that named ${escHtml(V.brand)}. An assistant without a key is left out, not counted as zero.</p>${bars(engRows,100)}</div>`;
 const field=[[escHtml(V.brand)+' <span class="you">you</span>',S.mention_rate,1,'%']].concat(S.rivals.map(r=>[escHtml(r.name),r.rate,0,'%']));
 const others=S.others.length?`<p class="c-s" style="margin:14px 0 6px">Also named, but not on your list:</p><div class="kwchips">${S.others.map(o=>`<span class="kw-chip">${escHtml(o.name)} · ${o.mentions}</span>`).join('')}</div>`:'';
 const rivCard=`<div class="card"><h3 class="c-t">Who the assistants name</h3><p class="c-s">How often each brand appears across the same answers.</p>${S.rivals.length?bars(field,100):'<p class="c-s">Add competitors to compare against.</p>'}${others}</div>`;
 let sentCard;
 if(!S.sentiment)sentCard=`<div class="card"><h3 class="c-t">Sentiment</h3><p class="c-s">${V.sentiment_live?'None of today’s answers named you, so there’s nothing to read.':'Not measured — sentiment is read by Claude and needs <code>ANTHROPIC_API_KEY</code>.'}</p></div>`;
 else{const t=S.sentiment.positive+S.sentiment.neutral+S.sentiment.negative||1;
  sentCard=`<div class="card"><h3 class="c-t">Sentiment <span class="c-sm">answers that named you</span></h3><div class="sentbar">${['positive','neutral','negative'].map(k=>S.sentiment[k]?`<i class="s-${k}" style="width:${100*S.sentiment[k]/t}%"></i>`:'').join('')}</div><div class="sentkey">${['positive','neutral','negative'].map(k=>`<span><i class="s-${k}"></i>${k[0].toUpperCase()+k.slice(1)} ${S.sentiment[k]}</span>`).join('')}</div></div>`;}
 const dom=hostOf(s.dom);
 const srcCard=`<div class="card"><h3 class="c-t">Sources behind the answers</h3><p class="c-s">The pages Claude’s and Perplexity’s web searches pulled in for today’s answers (ChatGPT and Gemini answer from memory here). Being in this list is how you get named.</p>${S.top_sources.length?`<div class="tblwrap"><table class="dtbl"><tr><th>Domain</th><th>Answers using it</th></tr>${S.top_sources.map(x=>`<tr${x.domain===dom||x.domain.endsWith('.'+dom)?' class="mine"':''}><td class="tk">${escHtml(x.domain)}${x.domain===dom?' <span class="you">you</span>':''}</td><td>${x.answers}</td></tr>`).join('')}</table></div>`:'<p class="c-s">No sources cited today.</p>'}</div>`;
 const tr=V.trend||[];
 const trendCard=tr.length>1?`<div class="card"><h3 class="c-t">Mention rate over time <span class="c-sm">${tr.length} runs</span></h3>${lineChart(tr.map(x=>x.mention_rate),600,90,'var(--ai)')}<div class="tr-d">${tr[0].day}: ${tr[0].mention_rate}% → ${tr[tr.length-1].day}: ${tr[tr.length-1].mention_rate}%</div></div>`:'';
 const engs=V.engines_all.filter(e=>V.by_prompt.some(p=>p.engines[e]));
 const prow=V.by_prompt.map((p,i)=>`<tr><td class="tk" title="${escHtml(p.prompt)}"><button class="linkbtn" onclick="state.visOpen=state.visOpen===${i}?null:${i};render()">${escHtml(p.prompt)}</button></td>${engs.map(e=>{const x=p.engines[e];if(!x)return '<td><span class="rk-none">—</span></td>';return `<td>${x.mentioned?`<span class="rk-good">#${x.rank||'?'}</span>`:'<span class="rk-none">not named</span>'}${x.cited_you?' <span class="you">your page used</span>':''}</td>`;}).join('')}</tr>`).join('');
 let detail='';
 const o=state.visOpen!=null?V.by_prompt[state.visOpen]:null;
 if(o)detail=`<div class="card"><h3 class="c-t">“${escHtml(o.prompt)}”</h3>${engs.filter(e=>o.engines[e]).map(e=>{const x=o.engines[e];return `<div class="ansblk"><div class="ans-h"><b>${ENGNAME[e]}</b>${x.mentioned?`<span class="cbadge b-pass">named you #${x.rank||'?'}</span>`:'<span class="cbadge b-na">didn’t name you</span>'}${x.sentiment?`<span class="cbadge b-${x.sentiment==='positive'?'pass':x.sentiment==='negative'?'fail':'na'}">${x.sentiment}</span>`:''}</div><div class="ans-t">${escHtml((x.answer||'').slice(0,1500))}${(x.answer||'').length>1500?'…':''}</div>${x.sources.length?`<div class="ans-s">${x.sources.slice(0,6).map(u=>`<a href="${escHtml(u)}" target="_blank" rel="noopener">${escHtml(hostOf(u))}</a>`).join('')}</div>`:''}</div>`;}).join('')}</div>`;
 const pCard=`<div class="card"><h3 class="c-t">Prompt by prompt <span class="c-sm">${V.day}</span></h3><p class="c-s">Your position among the brands each answer named. Click a prompt to read the answers.</p><div class="tblwrap"><table class="dtbl"><tr><th>Prompt</th>${engs.map(e=>`<th>${ENGNAME[e]}</th>`).join('')}</tr>${prow}</table></div></div>`;
 return setup+head+`<div class="two">${engCard}${rivCard}</div><div class="two">${sentCard}${srcCard}</div>`+trendCard+pCard+detail;
}

/* ===========================================================================
   Research data (DataForSEO): backlinks, keywords, domains
   =========================================================================== */
let BL={},RSTATUS=null;const RES={kw:{},dom:{}};
async function loadResearchStatus(){const r=await req('/api/research/status');RSTATUS=r.ok?r.data:{configured:false,allowed:false,countries:[]};render();}
async function researchGet(url){
 const r=await req(url);
 if(r.data&&r.data.allowance&&RSTATUS)RSTATUS.allowance=r.data.allowance;
 if(r.ok)return r.data;
 if(r.status===402)return {locked:1};
 return {error:r.data.error||'Lookup failed',configured:r.data.configured};
}
async function loadBacklinks(target,force){
 target=hostOf(target);
 if(BL[target]&&BL[target]!=='loading'&&!force)return;
 BL[target]='loading';render();
 BL[target]=await researchGet('/api/research/backlinks?target='+encodeURIComponent(target));render();
}
function researchErr(R,what){
 if(R.locked)return lockCard(what,'Keyword volumes, backlinks and domain traffic come from a paid data provider (DataForSEO). They come with the free trial and every plan, so pick a plan to keep using them.');
 return `<div class="errcard"><h3>${R.configured===false?'Research data isn’t connected':'Lookup failed'}</h3><p>${escHtml(R.error)}</p></div>`;
}
function srcNote(R){
 const a=R.allowance||{};
 return `<p class="admeta">Data: DataForSEO · fetched ${escHtml(R.fetched_at||'')}${R.cached?' (cached)':''}${a.limit==null?'':' · '+(a.used||0)+' of '+a.limit+' lookups used today'}</p>`;
}
function newLostChart(rows){
 if(!rows||!rows.length)return '<p class="c-s">No change history returned.</p>';
 const mx=Math.max(1,...rows.map(r=>Math.max(r.new,r.lost)));const w=600,h=110,bw=w/rows.length;
 const b=rows.map((r,i)=>{const x=i*bw;const hn=(h/2-6)*r.new/mx,hl=(h/2-6)*r.lost/mx;
  return `<rect x="${(x+bw*.18).toFixed(1)}" y="${(h/2-hn).toFixed(1)}" width="${(bw*.64).toFixed(1)}" height="${hn.toFixed(1)}" fill="var(--pass)" rx="2"><title>${r.date}: +${r.new} new</title></rect><rect x="${(x+bw*.18).toFixed(1)}" y="${h/2}" width="${(bw*.64).toFixed(1)}" height="${hl.toFixed(1)}" fill="var(--fail)" rx="2"><title>${r.date}: −${r.lost} lost</title></rect>`;}).join('');
 return `<svg class="chart" viewBox="0 0 ${w} ${h}">${b}<line x1="0" x2="${w}" y1="${h/2}" y2="${h/2}" stroke="var(--line)"/></svg><div class="nlkey"><span><i class="s-positive"></i>New backlinks</span><span><i class="s-negative"></i>Lost backlinks</span><span class="c-sm">${rows[0].date} → ${rows[rows.length-1].date}, by month</span></div>`;
}
function backlinksBody(R){
 const s=R.summary||{};
 return tiles([['Backlinks',fmtN(s.backlinks),s.broken_backlinks!=null?fmtN(s.broken_backlinks)+' broken':''],
  ['Referring domains',fmtN(s.referring_domains),s.referring_ips!=null?fmtN(s.referring_ips)+' IPs':''],
  ['Domain rank',s.rank==null?'—':s.rank+'<small>/100</small>','DataForSEO rank'],
  ['Spam score',s.backlinks_spam_score==null?'—':s.backlinks_spam_score+'<small>/100</small>','of the backlink profile']])
 +`<div class="card"><h3 class="c-t">New and lost backlinks <span class="c-sm">last 12 months</span></h3>${newLostChart(R.new_lost)}</div>`
 +`<div class="two"><div class="card"><h3 class="c-t">Top referring domains</h3><div class="tblwrap tall"><table class="dtbl"><tr><th>Domain</th><th>Rank</th><th>Backlinks</th><th>First seen</th></tr>${(R.referring_domains||[]).map(d=>`<tr><td class="tk">${escHtml(d.domain)}</td><td>${d.rank??'—'}</td><td>${fmtN(d.backlinks)}</td><td>${d.first_seen||'—'}</td></tr>`).join('')||'<tr><td colspan="4" class="c-s">None found.</td></tr>'}</table></div></div>`
 +`<div class="card"><h3 class="c-t">Anchor text</h3><div class="tblwrap tall"><table class="dtbl"><tr><th>Anchor</th><th>Backlinks</th><th>Domains</th></tr>${(R.anchors||[]).map(a=>`<tr><td class="tk" title="${escHtml(a.anchor)}">${escHtml(a.anchor||'(empty)')}</td><td>${fmtN(a.backlinks)}</td><td>${fmtN(a.referring_domains)}</td></tr>`).join('')||'<tr><td colspan="3" class="c-s">None found.</td></tr>'}</table></div></div></div>`
 +srcNote(R);
}
function backlinksHTML(s){
 const t=hostOf(s.dom),R=BL[t];
 if(!R||R==='loading')return `<div class="errcard"><h3><span class="spin"></span> Loading backlinks for ${escHtml(t)}…</h3></div>`;
 if(R.locked||R.error)return researchErr(R,'Backlink analysis');
 return backlinksBody(R)+`<p class="admeta"><button class="linkbtn" onclick="loadBacklinks('${t}',1)">Look again</button> — uses a lookup if the cached copy has expired.</p>`;
}

function setRTab(t){go('/research/'+t);}
function countrySel(id,cur){
 const cs=(RSTATUS&&RSTATUS.countries)||[['us','United States']];
 return `<select class="scopein" id="${id}">${cs.map(c=>`<option value="${c[0]}"${c[0]===cur?' selected':''}>${c[1]}</option>`).join('')}</select>`;
}
async function runKw(){
 const q=document.getElementById('rq').value.trim(),c=document.getElementById('rc').value;
 if(!q)return;state.rkw={q,c};RES.kw[q+'|'+c]='loading';render();
 RES.kw[q+'|'+c]=await researchGet('/api/research/keywords?q='+encodeURIComponent(q)+'&country='+c);render();
}
async function runDom(){
 const q=hostOf(document.getElementById('rq').value.trim()),c=document.getElementById('rc').value;
 if(!q)return;state.rdom={q,c};RES.dom[q+'|'+c]='loading';render();
 RES.dom[q+'|'+c]=await researchGet('/api/research/domain?target='+encodeURIComponent(q)+'&country='+c);render();
}
function kwTable(rows){
 if(!rows||!rows.length)return '<p class="c-s">Nothing returned.</p>';
 return `<div class="tblwrap tall"><table class="dtbl"><tr><th>Keyword</th><th>Volume</th><th>KD</th><th>CPC</th><th>Intent</th></tr>${rows.map(r=>`<tr><td class="tk">${escHtml(r.keyword||'')}</td><td>${fmtN(r.volume)}</td><td>${kdTag(r.difficulty)}</td><td>${money(r.cpc)}</td><td>${escHtml(r.intent||'—')}</td></tr>`).join('')}</table></div>`;
}
function kwResults(){
 const k=state.rkw;if(!k)return '';
 const R=RES.kw[k.q+'|'+k.c];
 if(R==='loading')return `<div class="errcard"><h3><span class="spin"></span> Looking up “${escHtml(k.q)}”…</h3></div>`;
 if(!R)return '';
 if(R.locked||R.error)return researchErr(R,'Keyword research');
 const o=R.overview;
 const head=o?tiles([['Monthly searches',fmtN(o.volume),mkName(R.country)],['Keyword difficulty',o.difficulty==null?'—':o.difficulty+'<small>/100</small>'],['Cost per click',money(o.cpc)],['Search intent',escHtml(o.intent||'—')]])
  +(o.trend&&o.trend.length>1?`<div class="card"><h3 class="c-t">Search volume, last ${o.trend.length} months</h3>${lineChart(o.trend.map(v=>v||0),600,80,'var(--brand)')}</div>`:'')
  :`<div class="card"><p class="c-s" style="margin:0">DataForSEO has no volume data for “${escHtml(R.seed)}” in ${mkName(R.country)} — it may be too rare to measure.</p></div>`;
 return head+`<div class="two"><div class="card"><h3 class="c-t">Keyword ideas <span class="c-sm">contain your phrase</span></h3>${kwTable(R.suggestions)}</div><div class="card"><h3 class="c-t">Related searches <span class="c-sm">same results page</span></h3>${kwTable(R.related)}</div></div>`+srcNote(R);
}
function domResults(){
 const k=state.rdom;if(!k)return '';
 const R=RES.dom[k.q+'|'+k.c];
 if(R==='loading')return `<div class="errcard"><h3><span class="spin"></span> Looking up ${escHtml(k.q)}…</h3></div>`;
 if(!R)return '';
 if(R.locked||R.error)return researchErr(R,'Domain overview');
 const m=(R.metrics||{}).organic||{},pd=(R.metrics||{}).paid||{};
 const blR=BL[R.target];
 const bl=!blR?`<div class="card"><h3 class="c-t">Backlinks</h3><p class="c-s">Referring domains, anchors and new/lost links for ${escHtml(R.target)}.</p><button class="btn-s" onclick="loadBacklinks('${escHtml(R.target)}')">Load backlinks</button></div>`
  :blR==='loading'?`<div class="errcard"><h3><span class="spin"></span> Loading backlinks…</h3></div>`
  :(blR.locked||blR.error)?researchErr(blR,'Backlink analysis'):`<h3 class="sec-t">Backlinks</h3>`+backlinksBody(blR);
 return tiles([['Organic keywords',fmtN(m.keywords),fmtN(m.top10)+' in the top 10'],['Est. organic traffic',fmtN(m.traffic),'visits / month'],['Traffic value',money(m.traffic_cost),'what it would cost in ads'],['Paid keywords',fmtN(pd.keywords),pd.traffic?fmtN(pd.traffic)+' paid visits':'']])
  +`<div class="card"><h3 class="c-t">Top keywords <span class="c-sm">by estimated traffic</span></h3><div class="tblwrap tall"><table class="dtbl"><tr><th>Keyword</th><th>Position</th><th>Volume</th><th>KD</th><th>Traffic</th><th>Ranking page</th></tr>${(R.keywords||[]).map(r=>`<tr><td class="tk">${escHtml(r.keyword||'')}</td><td>${posTxt(r.position)}</td><td>${fmtN(r.volume)}</td><td>${kdTag(r.difficulty)}</td><td>${fmtN(r.traffic)}</td><td class="tk" title="${escHtml(r.url||'')}">${escHtml((r.url||'').replace(/^https?:\/\/[^/]+/,'')||'/')}</td></tr>`).join('')||'<tr><td colspan="6" class="c-s">No ranking keywords found.</td></tr>'}</table></div></div>`
  +`<div class="card"><h3 class="c-t">Top pages</h3><div class="tblwrap"><table class="dtbl"><tr><th>Page</th><th>Keywords</th><th>Traffic</th></tr>${(R.pages||[]).map(p=>`<tr><td class="tk" title="${escHtml(p.url||'')}">${escHtml((p.url||'').replace(/^https?:\/\//,''))}</td><td>${fmtN(p.keywords)}</td><td>${fmtN(p.traffic)}</td></tr>`).join('')||'<tr><td colspan="3" class="c-s">None found.</td></tr>'}</table></div></div>`
  +srcNote(R)+bl;
}
function researchHTML(){
 const t=state.rtab||'keywords';
 const tabs=`<div class="tabs" role="tablist">${[['keywords','Keyword research'],['domain','Domain overview']].map(x=>`<button class="tab ${t===x[0]?'on':''}" role="tab" aria-selected="${t===x[0]}" onclick="setRTab('${x[0]}')">${x[1]}</button>`).join('')}</div>`;
 if(RSTATUS===null)return tabs+`<div class="errcard"><h3><span class="spin"></span> Loading…</h3></div>`;
 if(!RSTATUS.allowed)return tabs+lockCard(t==='domain'?'Domain overview':'Keyword research','Search volumes, keyword difficulty, any domain’s traffic, top keywords and backlinks — from DataForSEO’s licensed data.');
 const note=RSTATUS.configured?'':`<div class="card"><h3 class="c-t">Not connected yet</h3><p class="c-s" style="margin:0">This server has no DataForSEO account. Add <code>DATAFORSEO_LOGIN</code> and <code>DATAFORSEO_PASSWORD</code> to <code>.env</code> and restart — cached results still load without it.</p></div>`;
 const cur=t==='domain'?state.rdom:state.rkw;
 const bar=`<div class="scopebar"><input class="scopein grow" id="rq" value="${escHtml(cur?cur.q:'')}" placeholder="${t==='domain'?'competitor.com':'a keyword, e.g. running shoes'}" onkeydown="if(event.key==='Enter')${t==='domain'?'runDom()':'runKw()'}">${countrySel('rc',cur?cur.c:'us')}<button class="btn-p" onclick="${t==='domain'?'runDom()':'runKw()'}">${t==='domain'?'Analyze':'Research'}</button>
  <span class="scopenote">${RSTATUS.allowance.limit==null?'Unlimited lookups':(RSTATUS.allowance.remaining+' of '+RSTATUS.allowance.limit+' lookups left today')} · repeat lookups within a week are free</span></div>`;
 return tabs+note+bar+(t==='domain'?domResults():kwResults());
}

function crawlNote(id){
 if(FULL[id]==='loading')return ' · deep scan running…';
 const f=FULL[id];
 if(!f||!f.pages)return '';
 return ' · '+((f.total&&f.total>f.pages)
   ? f.pages+' of '+f.total+' pages scanned'
   : f.pages+(f.pages===1?' page scanned':' pages scanned'));
}
function siteDetailHTML(){
 const s=site();const id=s.id;const tab=state.tab||'overview';
 const TABS=[['overview','Overview'],['rankings','Rankings'],['visibility','AI visibility'],
             ['backlinks','Backlinks'],['traffic','Traffic'],['competitors','Competitors'],
             ['report','Report']];
 const tabs=`<div class="tabs" role="tablist">${TABS.map(t=>
  `<button class="tab ${tab===t[0]?'on':''}" role="tab" aria-selected="${tab===t[0]}"
    onclick="setTab('${t[0]}')">${t[1]}</button>`).join('')}</div>`;
 const head=`<div class="sd-head"><div class="sd-ring">${ring(combined(id),92)}</div>
  <div style="min-width:0"><h2 class="sd-t">${escHtml(siteName(s))}</h2>
   <p class="sd-s">${s.label?escHtml(s.dom)+' · ':''}${escHtml(s.loc)||'no location set'}${crawlNote(id)}</p>
   <div style="display:flex;gap:8px;flex-wrap:wrap">
    <button class="btn-p" onclick="loadRefresh('${id}')">↻ Re-run all audits</button>
    <button class="btn-s" onclick="setTab('report')">Export / share</button>
    <button class="btn-s" onclick="siteMenu(event,'${id}')">Settings</button>
   </div></div></div>`;
 if(tab==='rankings')return head+tabs+rankingsTabHTML(s);
 if(tab==='visibility')return head+tabs+visHTML(s);
 if(tab==='backlinks')return head+tabs+backlinksHTML(s);
 if(tab==='traffic')return head+tabs+trafficHTML(s);
 if(tab==='competitors')return head+tabs+competitorsHTML(s);
 if(tab==='report')return head+tabs+reportHTML(s);
 if(!hasData(id))return head+tabs+scanState(s);
 return head+tabs+overviewHTML(s);
}

/* ===========================================================================
   Report tab — the thing you actually hand to a client
   =========================================================================== */
const REPORT={};
async function loadReport(id,force){
 if(REPORT[id]&&REPORT[id]!=='loading'&&!force)return;
 REPORT[id]='loading';render();
 const r=await req('/api/report/'+id);
 REPORT[id]=r.ok?r.data:{error:r.data.error||'Could not load the report'};
 render();
}
const RP_ICONS={
 pdf:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15h6M9 18h4"/>',
 csv:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10M15 10v10"/>',
 chart:'<path d="M3 3v18h18M7 14l3-3 3 3 4-5"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
};
function rpAction(icon,title,sub,onclick,disabled,lock){
 return `<button class="rp-a" ${disabled?'disabled':''} onclick="${onclick}">
  <span class="rp-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${RP_ICONS[icon]}</svg></span>
  <b>${title}${lock?'<span class="lock">'+lock+'</span>':''}</b><span>${sub}</span></button>`;
}
function reportHTML(s){
 const id=s.id,R=REPORT[id];
 if(!R||R==='loading')return `<div class="errcard"><h3><span class="spin"></span> Loading report…</h3></div>`;
 if(R.error)return `<div class="errcard"><h3>Couldn’t load the report</h3><p>${escHtml(R.error)}</p>
  <button class="btn-s" onclick="loadReport('${id}',1)">Retry</button></div>`;
 if(!R.ready)return `<div class="empty">
  <div class="e-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${RP_ICONS.pdf}</svg></div>
  <h3>Nothing to report yet</h3>
  <p>A report is built from the audit that actually ran — there is no template to fill in.
   Run a scan and this page fills up with it.</p>
  <div class="empty-act"><button class="btn-p" onclick="loadRefresh('${id}');setTab('overview')">Run a scan</button></div></div>`;
 const c=R.counts||{};
 const summary=tiles([
  ['Combined score',(R.combined!=null?R.combined:'—')+'<small>/100</small>'],
  ['Issues to fix',R.issues||0,(c.fail||0)+' failing · '+(c.warn||0)+' warnings'],
  ['Checks graded',c.graded||0,(c.nd||0)+' not measured'],
  ['Scanned',(R.scanned_at||'').slice(0,10)||'—',(R.pages||1)+' page'+((R.pages||1)===1?'':'s')],
 ]);
 const canShare=R.can_share;
 const actions=`<div class="rp-grid">
  ${rpAction('pdf','Open printable report','A full report you can print or save as PDF — score, priorities and every check.',`openReport('${id}')`)}
  ${rpAction('csv','Download checks (CSV)','Every check with its status, what we found, and the fix.',`dlCsv('${id}','checks')`)}
  ${rpAction('chart','Download history (CSV)','The daily score series for all four pillars.',`dlCsv('${id}','history')`)}
  ${rpAction('share','Create share link',canShare?'A read-only page for a client. No login, revoke any time.':'Shareable links come with every plan.',canShare?`shareModal('${id}')`:`upgradeModal()`,false,canShare?'':'Upgrade')}
 </div>`;
 const brandNote=R.can_brand
  ? `<p class="c-s">${R.brand_on?'Reports carry your branding.':'Your plan includes white-label reports.'}
     <button class="linkbtn" onclick="go('/settings/reports')">${R.brand_on?'Edit branding':'Set up branding'}</button></p>`
  : `<p class="c-s">Reports carry the SAGEO mark. <button class="linkbtn" onclick="upgradeModal()">Growth</button> replaces it with your own logo, colour and footer.</p>`;
 let shares='';
 const live=(R.shares||[]);
 if(canShare){
  shares=`<div class="card"><h3 class="c-t">Share links <span class="c-sm">${live.filter(x=>x.live).length} live</span></h3>
   <p class="c-s">Each link shows this site's latest report and nothing else — no account, no other sites.
    Views are counted so you know whether the client opened it.</p>
   ${live.length?live.map(x=>`<div class="shrow${x.live?'':' shdead'}">
     <span class="shlink">${escHtml(R.base_url)}/r/${escHtml(x.token)}</span>
     <span class="shmeta">${x.views} view${x.views===1?'':'s'}${x.last_view?' · last '+escHtml(x.last_view.slice(0,10)):''}
      · ${x.revoked?'revoked':(x.expires?'expires '+x.expires:'no expiry')}</span>
     ${x.live?`<span style="display:flex;gap:6px">
       <button class="btn-s sm" onclick="copyText('${escHtml(R.base_url)}/r/${escHtml(x.token)}')">Copy</button>
       <button class="btn-s sm" onclick="revokeShare('${id}','${escHtml(x.token)}')">Revoke</button></span>`:''}
    </div>`).join(''):'<p class="c-s">No links yet.</p>'}</div>`;
 }
 return summary+`<div class="card"><h3 class="c-t">Export this audit</h3>
   <p class="c-s">Everything below is built from the scan that ran on
    ${escHtml((R.scanned_at||'').slice(0,16))} — nothing is regenerated or estimated.</p>
   ${actions}${brandNote}</div>`+shares;
}
function openReport(id){window.open('/api/report/'+id+'/view','_blank','noopener');}
function dlCsv(id,kind){window.location.href='/api/report/'+id+'/csv?kind='+kind;}
function copyText(t){
 navigator.clipboard.writeText(t).then(()=>toast('Link copied','good'),
                                      ()=>toast('Could not copy','bad'));
}
function shareModal(id){
 modal(`<h3>Create a share link</h3>
 <p>Anyone with the link sees this site's latest report, read-only. They can't see your
  other sites or your account.</p>
 <label class="fld"><span>Link expires</span><select id="sh-exp">
  <option value="7">In 7 days</option><option value="30" selected>In 30 days</option>
  <option value="90">In 90 days</option><option value="never">Never</option></select></label>
 <p class="hint">A client link that never expires is the kind of thing you find out about
  two years later. 30 days is the default for a reason.</p>
 <div class="m-row"><button class="btn-s" onclick="closeModal()">Cancel</button>
  <button class="btn-p" onclick="createShare('${id}')">Create link</button></div>`);
}
async function createShare(id){
 const exp=document.getElementById('sh-exp').value;
 const r=await post('/api/report/'+id+'/share',{expires:exp});
 if(!r.ok){closeModal();return toast(r.data.error||'Could not create the link','bad');}
 if(REPORT[id]&&REPORT[id]!=='loading')REPORT[id].shares=r.data.shares;
 closeModal();copyText(r.data.url);render();
}
async function revokeShare(id,token){
 const r=await del('/api/report/'+id+'/share/'+token);
 if(r.ok&&REPORT[id]&&REPORT[id]!=='loading')REPORT[id].shares=r.data.shares;
 toast('Link revoked');render();
}

function overviewHTML(s){
 const id=s.id;
 const cards=PILLARS.map(k=>{const A=P(id,k),cc=acounts(id,k);const PM=PILLARMETA[k];return `<button class="pcard" style="--acc:${PM.acc};--acc-soft:${PM.soft};--accd:${PM.accd}" onclick="openAudit('${k}')"><div class="pc-top"><span class="a-tag">${A.name}</span><div class="pc-score">${A.overall}<small>/100</small></div></div><div class="pc-sub">${A.sub}</div><div class="pbar"><i style="width:${A.overall}%"></i></div><div class="pc-counts"><span><span class="d dd-fail"></span>${cc.f} failed</span><span><span class="d dd-warn"></span>${cc.w} warnings</span><span><span class="d dd-pass"></span>${cc.p} ok</span></div><div class="pc-foot">View full audit <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></div></button>`;}).join('');
 const bigs=[];PILLARS.forEach(k=>{let n=0;P(id,k).cats.forEach(c=>c.checks.forEach(ch=>{if(ch.s==='fail'&&n<2){bigs.push({k,t:ch.n,fix:ch.fix});n++;}}));});
 const rows=bigs.map(b=>{const A=P(id,b.k),PM=PILLARMETA[b.k];return `<button class="bigrow" onclick="openAudit('${b.k}')"><span class="btag" style="background:${PM.soft};color:${PM.accd}">${A.name}</span><div class="bg-b"><div class="bg-t">${b.t}</div><div class="bg-f">${b.fix||''}</div></div><svg class="bg-ar" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></button>`;}).join('');
 return `<div class="phub">${cards}</div>${trendCard(id)}${rankingsCard(s)}<div class="sec-t">Biggest issues across every engine</div><div class="bigs">${rows}</div>`;
}
function catScoreRaw(checks,fixed){
 const g=checks.filter(k=>k.s==='pass'||k.s==='warn'||k.s==='fail');
 if(!g.length)return null;
 let v=0;g.forEach(k=>{const st=(fixed&&fixed.has(k.__id))?'pass':k.s;v+=st==='pass'?1:st==='warn'?0.5:0;});
 return 100*v/g.length;
}
function pillarRaw(cats,fixed){
 const a=cats.map(c=>catScoreRaw(c.checks,fixed)).filter(x=>x!=null);
 return a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
}
function escHtml(s){return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
const PLAYBOOK=[
 {k:/crawlable|crawling|important pages/,where:'Server / <code>robots.txt</code> level \u2014 affects the whole site.',steps:['In robots.txt, make sure your main pages are not Disallowed.','Also allow CSS & JS folders so Google can render pages.'],code:`User-agent: *\nAllow: /\nAllow: /assets/\nAllow: /*.css$\nAllow: /*.js$`},
 {k:/noindex|indexable/,where:'The <code>&lt;head&gt;</code> of each page (and your CMS \u201csearch visibility\u201d setting).',steps:['Remove any accidental <meta name="robots" content="noindex"> from pages you want ranked.','In WordPress, uncheck Settings \u2192 Reading \u2192 \u201cDiscourage search engines.\u201d'],code:`<meta name="robots" content="index, follow">`},
 {k:/duplicate content/,where:'Site-wide URL settings + each page\u2019s <code>&lt;head&gt;</code>.',steps:['Pick ONE version of your site (https + non-www) and 301-redirect the rest.','Add a canonical tag on each page pointing to its single URL.'],code:`<link rel="canonical" href="https://yoursite.com/page">`},
 {k:/sitemap/,where:'<code>yoursite.com/sitemap.xml</code> + Google Search Console.',steps:['Generate an XML sitemap (most CMS/plugins do this automatically).','Submit it in Search Console and link it at the bottom of robots.txt.'],code:`Sitemap: https://yoursite.com/sitemap.xml`},
 {k:/robots\.txt|robots configured|robots file/,where:'Your website\u2019s ROOT folder \u2014 the file must open at <code>yoursite.com/robots.txt</code>.',steps:['Open a plain text editor (Notepad on Windows, TextEdit on Mac \u2014 plain text mode).','Paste the lines below. Do NOT block CSS/JS \u2014 Google needs them to render your pages.','Save the file with the exact name robots.txt (no .txt.txt).','Upload it to your site root: hosting File Manager (cPanel \u2192 public_html), an FTP app, or a WordPress SEO plugin (Yoast \u2192 Tools \u2192 File editor).','Check it worked: open yoursite.com/robots.txt in your browser.'],code:`User-agent: *\nAllow: /\nAllow: /*.css$\nAllow: /*.js$\n\nSitemap: https://yoursite.com/sitemap.xml`},
 {k:/llms\.txt|llms file|llm file|\bllms\b/,where:'Your website\u2019s ROOT folder \u2014 it must open at <code>yoursite.com/llms.txt</code> (same place as robots.txt).',steps:['llms.txt is a simple guide that tells AI models (ChatGPT, Claude, Perplexity) what your site is about and which pages matter most.','Open a plain text editor and paste the template below.','Edit it with your business name, a one-line description, and links to your key pages.','Save it with the exact name llms.txt.','Upload it to your site root (same way as robots.txt), then open yoursite.com/llms.txt to confirm.'],code:`# YourBrand\n> One-line description of what your business does.\n\n## Key pages\n- [Home](https://yoursite.com/): what you offer\n- [Services](https://yoursite.com/services): your main services\n- [Pricing](https://yoursite.com/pricing): plans and costs\n- [About](https://yoursite.com/about): who you are\n- [Contact](https://yoursite.com/contact): how to reach you`},
 {k:/canonical/,where:'The <code>&lt;head&gt;</code> of each page (set via your CMS SEO plugin).',steps:['Choose the preferred URL for the page.','Add a canonical link with the full https:// URL.'],code:`<link rel="canonical" href="https://yoursite.com/running-shoes">`},
 {k:/\bhttps\b|\bssl\b|secure (connection|site)/,where:'Server / hosting level \u2014 whole domain.',steps:['Install a free SSL certificate from your host.','Force all http:// to redirect to https://.'],code:`# Apache .htaccess\nRewriteEngine On\nRewriteCond %{HTTPS} off\nRewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]`},
 {k:/mobile usability|tap target/,where:'Your mobile stylesheet / theme \u2014 buttons and links.',steps:['Add spacing so buttons are at least 48px apart on mobile.','Raise tiny font sizes to 16px+.'],code:`a, button { min-height: 48px; padding: 12px 16px; }`},
 {k:/viewport|responsive|mobile-?first/,where:'The <code>&lt;head&gt;</code> of every page.',steps:['Add the responsive viewport meta tag.','Test on a phone or Chrome mobile view.'],code:`<meta name="viewport" content="width=device-width, initial-scale=1">`},
 {k:/url structure/,where:'Your CMS page/post \u201cpermalink\u201d or \u201cslug\u201d settings.',steps:['Use short, descriptive, keyword paths \u2014 e.g. /dental-implants not /?p=42.','Avoid long query strings; set clean slugs per page.'],code:`Good:  yoursite.com/dental-implants\nAvoid: yoursite.com/page?id=42&cat=7`},
 {k:/broken links?|redirect chain/,where:'Across your pages \u2014 in your body links and menus.',steps:['Fix or 301-redirect the broken internal links.','Collapse redirect chains (A\u2192B\u2192C) to a single hop (A\u2192C).'],code:''},
 {k:/largest contentful|\blcp\b/,where:'Homepage hero \u2014 your biggest image/heading, plus fonts & server.',steps:['Compress the hero image and serve WebP/AVIF.','Preload the hero image and your main font.','Use a CDN and improve server response time.'],code:`<link rel="preload" as="image" href="/hero.webp">`},
 {k:/interaction to next paint|\binp\b/,where:'Your JavaScript \u2014 theme scripts and third-party tags.',steps:['Reduce and defer non-essential JavaScript.','Break up long tasks; remove heavy third-party scripts.'],code:`<script src="/app.js" defer><\/script>`},
 {k:/cumulative layout shift|\bcls\b/,where:'Your images, ads and embeds \u2014 anything that loads late.',steps:['Set width and height on images and iframes.','Reserve space for ads/embeds so content does not jump.'],code:`<img src="banner.jpg" width="1200" height="400" alt="...">`},
 {k:/pagespeed score/,where:'Whole page \u2014 images, CSS, JS and caching.',steps:['Compress images, defer non-critical JS/CSS.','Enable browser caching and remove unused code.'],code:''},
 {k:/image optimization|uncompressed|next-gen|webp/,where:'Your image files site-wide (home & product pages first).',steps:['Compress and convert images to WebP/AVIF.','Set width & height on every <img> to stop layout shift.'],code:`<img src="photo.webp" width="800" height="600" alt="Descriptive text">`},
 {k:/render-?blocking/,where:'Your theme\u2019s <code>&lt;head&gt;</code> \u2014 scripts and stylesheets.',steps:['Add defer or async to non-critical scripts.','Inline the critical CSS; load the rest after.'],code:`<script src="/main.js" defer><\/script>\n<link rel="preload" href="/style.css" as="style">`},
 {k:/image alt|alt text|alt attribute|images? lack|missing alt/,where:'Your <code>&lt;img&gt;</code> tags \u2014 add via the CMS \u201calt text\u201d field.',steps:['Describe what each meaningful image shows.','Include keywords where natural; use alt="" for decorative images.'],code:`<img src="shoe.jpg" alt="Blue trail running shoe, side view">`},
 {k:/title tag|page title|missing title|no title/,where:'Each page\u2019s <code>&lt;head&gt;</code> \u2014 your CMS \u201cSEO title\u201d field (Yoast/RankMath).',steps:['Write a unique 50\u201360 char title with the main keyword near the front.','One per page \u2014 no duplicates.'],code:`<title>Dental Implants in Koramangala | YourClinic</title>`},
 {k:/meta description/,where:'Each page\u2019s <code>&lt;head&gt;</code> \u2014 your CMS \u201cMeta description\u201d field.',steps:['Write a 150\u2013160 char summary with a call-to-action.','Include the keyword; keep it unique per page.'],code:`<meta name="description" content="Affordable dental implants in Koramangala. Same-day consults, 0% EMI. Book online today.">`},
 {k:/heading structure|single h1|\bh1\b/,where:'Homepage hero + top of every page \u2014 the single biggest headline.',steps:['Add exactly one <h1> describing the page.','Example hero text: \u201cTrusted Dental Care in Koramangala\u201d. Use <h2>/<h3> below it.'],code:`<h1>Dental Implants & Cosmetic Dentistry in Koramangala</h1>`},
 {k:/internal link/,where:'Inside your page body text (blog posts & service pages).',steps:['Link relevant words to your other important pages.','Give every page at least one internal link so none are orphaned.'],code:`Read more about our <a href="/dental-implants">dental implants</a>.`},
 {k:/snippet|featured|position zero|answer box/,where:'Near the top of the relevant page (below the question).',steps:['Add a clear question as a heading.','Right under it, write a direct 40\u201360 word answer; add a list/table.'],code:`<h2>How much do dental implants cost?</h2>\n<p>A single dental implant typically costs \u20b925,000\u2013\u20b945,000, including the crown...</p>`},
 {k:/keyword (research|mapping|map)/,where:'A simple spreadsheet + each page\u2019s on-page text.',steps:['Give every page ONE primary keyword (by volume & intent).','Use it in the title, H1 and first paragraph of that page.'],code:''},
 {k:/e-?e-?a-?t|\bauthor\b|credential|expertise/,where:'Top or bottom of each blog post \u2014 an author byline box.',steps:['Add author name, photo and a short bio; link to an About/author page.','Cite reputable sources, especially for health/medical topics.'],code:`<div class="author">By Dr. A. Sharma, BDS, MDS \u2014 <a href="/about">About the author</a></div>`},
 {k:/thin content|word count|little text|content depth|low word|not enough content/,where:'The main body copy of thin pages.',steps:['Expand pages to fully answer the visitor\u2019s question (500+ words where relevant).','Add headings, examples, FAQs; merge or redirect low-value pages.'],code:''},
 {k:/content freshness|freshness|stale|updated in \d/,where:'Your older blog posts and service pages.',steps:['Update outdated info and the visible \u201clast updated\u201d date.','Run a content audit every few months.'],code:''},
 {k:/structured for ai|\bsge\b|ai overview|ai answer|generative/,where:'Bottom of your key service pages \u2014 add a Q&A / answer block.',steps:['Add short, factual answer blocks and bullet lists AI can lift.','Back them with FAQ schema (below).'],code:`<h2>Frequently asked questions</h2>\n<p><b>Are implants painful?</b> No \u2014 the procedure is done under local anaesthesia...</p>`},
 {k:/gptbot|oai-?searchbot|claudebot|perplexitybot|ai crawler|ai bots?|ai-?search bot|blocked in robots/,where:'Your <code>robots.txt</code> file in the site ROOT \u2014 it must open at <code>yoursite.com/robots.txt</code>.',steps:['Open your robots.txt (or create one in a plain text editor \u2014 Notepad/TextEdit).','Make sure AI crawlers are NOT Disallowed; add Allow rules for the main AI bots (below).','Save it as robots.txt and upload to your site root (cPanel File Manager, FTP, or a WordPress SEO plugin).','Confirm by opening yoursite.com/robots.txt in your browser.'],code:`User-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: *\nAllow: /`},
 {k:/localbusiness|local schema/,where:'Homepage and Contact page \u2014 a JSON-LD script in the <code>&lt;head&gt;</code>.',steps:['Add LocalBusiness schema with full NAP, hours and geo-coordinates.','Keep it identical to your Google Business Profile.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Dentist","name":"YourClinic","telephone":"+91-80-1234-5678","address":{"@type":"PostalAddress","streetAddress":"12 80ft Rd","addressLocality":"Koramangala","addressRegion":"Karnataka","postalCode":"560095","addressCountry":"IN"},"geo":{"@type":"GeoCoordinates","latitude":12.9352,"longitude":77.6245},"openingHours":"Mo-Sa 09:00-19:00"}\n<\/script>`},
 {k:/faq|faqpage|questions? and answers?/,where:'On your service pages \u2014 a visible Q&A section + FAQ schema.',steps:['Write real Q&As on the page.','Add FAQPage JSON-LD matching the visible text.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Do you offer EMI?","acceptedAnswer":{"@type":"Answer","text":"Yes, 0% EMI is available."}}]}\n<\/script>`},
 {k:/article schema|blogposting/,where:'Each blog post \u2014 a JSON-LD script in the <code>&lt;head&gt;</code>.',steps:['Add Article/BlogPosting schema.','Include headline, author and datePublished.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"BlogPosting","headline":"5 Signs You Need a Dental Implant","author":{"@type":"Person","name":"Dr. A. Sharma"},"datePublished":"2026-01-15"}\n<\/script>`},
 {k:/breadcrumb/,where:'Your page templates \u2014 breadcrumb navigation + schema.',steps:['Show a breadcrumb trail (Home \u203a Services \u203a Implants).','Add BreadcrumbList JSON-LD; verify in the Rich Results Test.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://yoursite.com/"}]}\n<\/script>`},
 {k:/organization (schema|structured|markup)/,where:'Homepage \u2014 a JSON-LD script in the <code>&lt;head&gt;</code>.',steps:['Add Organization schema with name, URL, logo and profiles.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Organization","name":"YourBrand","url":"https://yoursite.com","logo":"https://yoursite.com/logo.png","sameAs":["https://twitter.com/yourbrand"]}\n<\/script>`},
 {k:/sameas|social profile|social links?/,where:'Inside your Organization JSON-LD (homepage <head>).',steps:['List your official social/profile URLs as a sameAs array.'],code:`"sameAs":["https://facebook.com/yourbrand","https://instagram.com/yourbrand"]`},
 {k:/hreflang|language (target|version)|multi-?language|international/,where:'The <code>&lt;head&gt;</code> of each localized page.',steps:['Add an hreflang link per language/region, plus a self-reference.'],code:`<link rel="alternate" hreflang="en-in" href="https://yoursite.com/in/">`},
 {k:/\bnap\b|name.?address.?phone|nap consistency/,where:'Your site footer + every directory listing (Google, Justdial, Practo).',steps:['Make Name, Address, Phone identical everywhere \u2014 same format.','Fix mismatches across all listings.'],code:`YourClinic\n12, 80ft Road, Koramangala, Bengaluru 560095\n+91 80 1234 5678`},
 {k:/google business profile|business profile|\bgbp\b/,where:'Your Google Business Profile dashboard (business.google.com) \u2014 not your website.',steps:['Complete category, hours, description, local phone and photos.','Keep details identical to your website NAP.'],code:''},
 {k:/reviews?/,where:'Off-site: Google Business Profile. On-site: a testimonials section on the homepage.',steps:['Ask happy customers for Google reviews (share your review link).','Reply to every review; show a few on your site.'],code:''},
 {k:/citation|directory|directories/,where:'External local directories (Justdial, Practo, Sulekha, local lists).',steps:['Add consistent listings on the top directories for your niche.','Use the exact same NAP everywhere.'],code:''},
 {k:/geo page|local content|city|area landing|locally-?targeted/,where:'New pages you create \u2014 one per area, e.g. yoursite.com/dentist-koramangala.',steps:['Create a page for each area you serve with natural geo-keywords.','Add local content, directions and area-specific info.'],code:`URL:  yoursite.com/dentist-koramangala\n<h1>Dentist in Koramangala, Bengaluru</h1>`},
 {k:/local links?/,where:'Off-site \u2014 local websites, news, blogs and associations.',steps:['Earn links from local news, blogs and business associations.','Sponsor or partner with local organisations.'],code:''},
 {k:/referring domain|domain authority|backlink|link building/,where:'Off-site \u2014 outreach and link-worthy content.',steps:['Publish link-worthy content (guides, data, tools).','Earn links from industry blogs, directories and press over time.'],code:''},
 {k:/brand mention|social presence|social profile/,where:'Off-site \u2014 social platforms and the wider web.',steps:['Complete and stay consistent across your social profiles.','Build brand awareness so people search your name.'],code:''},
 {k:/search console/,where:'Google Search Console (search.google.com/search-console).',steps:['Verify your site and keep it connected.','Use it for real clicks, impressions and positions.'],code:''},
 {k:/analytics 4|\bga4\b|google analytics/,where:'Google Analytics 4 (Admin \u2192 Property settings).',steps:['Install GA4 and link it to Search Console.','Admin \u2192 Product links \u2192 Search Console links.'],code:''},
 {k:/conversion|goals?/,where:'Google Analytics 4 (Admin \u2192 Events \u2192 Key events).',steps:['Create events for calls, form submits and bookings.','Mark them as Key events (conversions).'],code:''},
 {k:/rank tracking/,where:'SAGEO\u2019s \u201cRankings by country\u201d + Search Console.',steps:['Track your top keywords weekly to spot trends.','Watch position changes after each fix.'],code:''},
 {k:/json-?ld|structured data|schema markup|rich (result|snippet)|microdata/,where:'A JSON-LD <code>&lt;script&gt;</code> in the page <head>.',steps:['Pick the right type (Organization, Product, Article...).','Add accurate fields; validate at validator.schema.org.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Organization","name":"YourBrand","url":"https://yoursite.com"}\n<\/script>`},
 {k:/open graph|og:|social (preview|share|card)/,where:'The <code>&lt;head&gt;</code> of each page.',steps:['Add Open Graph title, description and a 1200\u00d7630 image.'],code:`<meta property="og:title" content="YourBrand">\n<meta property="og:image" content="https://yoursite.com/share.jpg">`},
 {k:/indexnow/,where:'Your site root (key file) + a ping to search engines.',steps:['Host an IndexNow key file at your root.','Ping IndexNow when you publish/update pages.'],code:`https://api.indexnow.org/indexnow?url=https://yoursite.com/new-page&key=YOUR_KEY`}
];
const _PLAYBOOK_OLD=[
 {k:/gptbot|oai-?searchbot|claudebot|perplexitybot|ai crawler|ai bots?|ai-?search bot|crawler access|blocked in robots/,where:'Your <code>robots.txt</code> file at <code>yoursite.com/robots.txt</code>.',steps:['Open your robots.txt (or create one in your site root).','Make sure AI crawlers are not Disallowed.','Add explicit Allow rules for the main AI bots, then re-upload.'],code:`User-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: *\nAllow: /`},
 {k:/meta description/,where:'The <code>&lt;head&gt;</code> of the page — one per page.',steps:['Write a unique 140–160 character summary of the page.','Include your main keyword naturally.','Add it inside the page <head>.'],code:`<meta name="description" content="Lightweight running shoes for every terrain. Free shipping and 30-day returns.">`},
 {k:/title tag|page title|missing title|no title/,where:'The <code>&lt;title&gt;</code> in the page <code>&lt;head&gt;</code>.',steps:['Write a 50–60 character title with your main keyword near the front.','Keep it unique on every page.','Place it in the <head>.'],code:`<title>Running Shoes for Women | YourBrand</title>`},
 {k:/\bh1\b|h1 heading|h1 tag/,where:'The main heading in the page body.',steps:['Add exactly one <h1> describing the page topic.','Include the primary keyword.','Use <h2>/<h3> for sub-sections.'],code:`<h1>Women's Trail Running Shoes</h1>`},
 {k:/canonical/,where:'The <code>&lt;head&gt;</code> of each page.',steps:['Pick the preferred URL for the page.','Add a canonical link pointing to it.','Always use the full https:// URL.'],code:`<link rel="canonical" href="https://yoursite.com/running-shoes">`},
 {k:/viewport|responsive|mobile-?friendly/,where:'The <code>&lt;head&gt;</code> of every page.',steps:['Add the responsive viewport meta tag.','Test on a phone or Chrome mobile view.'],code:`<meta name="viewport" content="width=device-width, initial-scale=1">`},
 {k:/alt text|image alt|alt attribute|images? lack|missing alt/,where:'Your <code>&lt;img&gt;</code> tags, especially on the home and product pages.',steps:['Add a descriptive alt to every meaningful image.','Say what the image shows; include keywords where natural.','Use alt="" only for purely decorative images.'],code:`<img src="shoe.jpg" alt="Blue trail running shoe, side view">`},
 {k:/\bhttps\b|\bssl\b|\btls\b|not served over https|secure (connection|site)/,where:'Server / hosting level — applies to the whole domain.',steps:['Install an SSL certificate (most hosts offer free Let’s Encrypt).','Force all http:// traffic to redirect to https://.','Update internal links to https.'],code:`# Apache .htaccess\nRewriteEngine On\nRewriteCond %{HTTPS} off\nRewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]`},
 {k:/sitemap/,where:'<code>yoursite.com/sitemap.xml</code> and Google Search Console.',steps:['Generate an XML sitemap (most CMS/plugins do this).','Upload it to your site root.','Submit it in Search Console and link it in robots.txt.'],code:`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://yoursite.com/</loc></url>\n</urlset>`},
 {k:/robots\.txt|robots file|robots exclusion/,where:'<code>yoursite.com/robots.txt</code>.',steps:['Create a robots.txt in your site root.','Allow crawlers to reach your pages.','Link your sitemap at the bottom.'],code:`User-agent: *\nAllow: /\nSitemap: https://yoursite.com/sitemap.xml`},
 {k:/organization (schema|structured|markup)/,where:'A JSON-LD script in the <code>&lt;head&gt;</code> (usually the home page).',steps:['Add an Organization JSON-LD block.','Fill in your real name, URL, logo and profiles.','Validate at validator.schema.org.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Organization","name":"YourBrand","url":"https://yoursite.com","logo":"https://yoursite.com/logo.png","sameAs":["https://twitter.com/yourbrand"]}\n<\/script>`},
 {k:/faq|faqpage|questions? and answers?/,where:'A JSON-LD script on pages that answer common questions.',steps:['Group real questions and answers on the page.','Add FAQPage JSON-LD listing each Q&A.','Keep visible text and schema identical.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Do you ship free?","acceptedAnswer":{"@type":"Answer","text":"Yes, on all orders."}}]}\n<\/script>`},
 {k:/sameas|social profile|social links?|profile links?/,where:'Inside your Organization JSON-LD, in the page <head>.',steps:['List your official social/profile URLs.','Add them as a sameAs array in Organization schema.'],code:`"sameAs":["https://twitter.com/yourbrand","https://www.instagram.com/yourbrand","https://www.linkedin.com/company/yourbrand"]`},
 {k:/hreflang|language (target|version)|multi-?language|international targeting/,where:'The <code>&lt;head&gt;</code> of each localized page.',steps:['Add an hreflang link for each language/region version.','Point each to the correct URL.','Include a self-referencing hreflang.'],code:`<link rel="alternate" hreflang="en-us" href="https://yoursite.com/us/">\n<link rel="alternate" hreflang="en-gb" href="https://yoursite.com/uk/">`},
 {k:/\bnap\b|phone number|business address|local business|contact (info|details)/,where:'Your contact/footer area and a LocalBusiness JSON-LD block.',steps:['Show a consistent Name, Address, Phone (NAP) sitewide.','Match it exactly to your Google Business Profile.','Add LocalBusiness schema with the phone number.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"LocalBusiness","name":"YourBrand","telephone":"+1-555-123-4567","address":{"@type":"PostalAddress","streetAddress":"12 Main St","addressLocality":"Austin","addressRegion":"TX","postalCode":"78701"}}\n<\/script>`},
 {k:/lcp|core web vital|cwv|largest contentful|page ?speed|load time|performance|\bfcp\b|\bcls\b|\binp\b/,where:'Your page’s images, fonts and scripts (front-end performance).',steps:['Compress and resize hero/product images (use WebP/AVIF).','Preload the largest above-the-fold image.','Defer non-critical JavaScript and remove unused code.'],code:`<link rel="preload" as="image" href="/hero.webp">`},
 {k:/open graph|og:|social (preview|share|card)/,where:'The <code>&lt;head&gt;</code> of each page.',steps:['Add Open Graph tags for title, description and image.','Use a 1200×630 share image.'],code:`<meta property="og:title" content="Running Shoes | YourBrand">\n<meta property="og:description" content="Lightweight shoes for every run.">\n<meta property="og:image" content="https://yoursite.com/share.jpg">`},
 {k:/indexnow/,where:'Your site root (a key file) plus a ping to search engines.',steps:['Generate an IndexNow key and host it as a text file at your root.','Ping IndexNow whenever you publish or update a page.'],code:`https://api.indexnow.org/indexnow?url=https://yoursite.com/new-page&key=YOUR_KEY`},
 {k:/featured snippet|answer box|position zero/,where:'The content near the top of the relevant page.',steps:['Add a short, direct 40–55 word answer to the target question.','Put a clear question as a heading right above it.','Support with a list or table where useful.'],code:''},
 {k:/people also ask|paa|related questions?/,where:'Q&A sections across your key pages.',steps:['Find the “People also ask” questions for your topic.','Answer each one concisely on the page.','Reinforce with FAQ schema.'],code:''},
 {k:/json-?ld|structured data|schema markup|rich (result|snippet)|microdata/,where:'A JSON-LD <code>&lt;script&gt;</code> in the page <head>.',steps:['Choose the right type (Organization, Product, Article…).','Add a JSON-LD block with accurate fields.','Validate at validator.schema.org.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Organization","name":"YourBrand","url":"https://yoursite.com"}\n<\/script>`},
 {k:/thin|word count|little text|content depth|low word|not enough content|content length/,where:'The main body copy of the page.',steps:['Expand the page to genuinely useful depth (aim 500+ words where relevant).','Answer the real questions a visitor would ask.','Add headings, examples and specifics — avoid filler.'],code:''}
];
function matchPlay(name){const n=(name||'').toLowerCase();for(const p of PLAYBOOK){if(p.k.test(n))return p;}return null;}
function whereFallback(cat){return 'Across your site — in the <b>'+cat+'</b> area. Check the pages/templates it applies to.';}
function stepsFallback(k){return k.fix?[k.fix]:['Review this factor on your site and update it to meet the recommendation above.'];}
const CATGUIDE={
 'Crawling & Indexing':{where:'Your robots.txt (site root, opens at yoursite.com/robots.txt) and each page\u2019s <code>&lt;head&gt;</code>.',steps:['Make sure important pages are not blocked in robots.txt (and don\u2019t block CSS/JS).','Remove accidental noindex tags from pages you want ranked.','Submit your sitemap in Google Search Console.'],code:`User-agent: *\nAllow: /\nSitemap: https://yoursite.com/sitemap.xml`},
 'Technical & Architecture':{where:'Server/hosting settings plus your navigation and URLs.',steps:['Serve every page over HTTPS and use clean, descriptive URLs.','Keep important pages within ~3 clicks of the homepage.','Fix broken links and collapse redirect chains.'],code:''},
 'Core Web Vitals & Page Experience':{where:'Your images, fonts, CSS and JavaScript (front-end performance).',steps:['Compress images (WebP/AVIF) and set width/height.','Preload the hero image and main font; defer non-critical JS.','Re-test in PageSpeed Insights after changes.'],code:`<link rel="preload" as="image" href="/hero.webp">`},
 'On-Page SEO':{where:'Each page\u2019s <code>&lt;head&gt;</code> and body \u2014 usually via your CMS SEO fields (Yoast/RankMath).',steps:['Set a unique title (50\u201360 chars) and meta description (150\u2013160) per page.','Use one clear <h1> and descriptive alt text on images.','Add internal links between related pages.'],code:`<title>Primary Keyword | YourBrand</title>\n<meta name="description" content="Compelling 150-160 character summary with a call to action.">`},
 'Content & Keywords':{where:'The body content of each page.',steps:['Map one primary keyword to each page (by volume & intent).','Write in-depth content that fully answers the query; add FAQs.','Refresh outdated pages and add author/E-E-A-T signals.'],code:''},
 'Structured Data':{where:'A JSON-LD <code>&lt;script&gt;</code> in the <code>&lt;head&gt;</code> of the relevant page.',steps:['Add schema.org JSON-LD for your type (Organization, Product, Article, FAQ, LocalBusiness).','Keep schema values identical to the visible page.','Validate at validator.schema.org / Rich Results Test.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Organization","name":"YourBrand","url":"https://yoursite.com"}\n<\/script>`},
 'Off-Page / Backlinks':{where:'Off-site \u2014 other websites, blogs, directories and press (not your own pages).',steps:['Create link-worthy content (guides, data, tools).','Earn links via outreach, partnerships, directories and local press.','Disavow only genuinely toxic links.'],code:''},
 'Local SEO':{where:'Your Google Business Profile + your site\u2019s local pages, footer NAP and LocalBusiness schema.',steps:['Complete your Business Profile (category, hours, photos, local phone).','Keep NAP identical everywhere; add LocalBusiness schema.','Create area/city landing pages and earn local citations.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"LocalBusiness","name":"YourBrand","telephone":"+1-555-123-4567","address":{"@type":"PostalAddress","addressLocality":"City","addressRegion":"ST"}}\n<\/script>`},
 'Analytics & Tracking':{where:'Google Search Console and Google Analytics 4 dashboards.',steps:['Verify Search Console and install GA4; link them together.','Set up conversion events (calls, forms, bookings).','Review clicks, impressions and conversions regularly.'],code:''},
 'Penalties, Security & Migration':{where:'Google Search Console (Security & Manual Actions) and your server.',steps:['Check Search Console for manual actions and security issues.','Keep the site malware-free and on HTTPS.','On any redesign/migration, 301-map old URLs to new ones.'],code:''},
 'International SEO':{where:'The <code>&lt;head&gt;</code> of each localized page (hreflang) and your URL structure.',steps:['Add hreflang links for each language/region (with a self-reference).','Use a consistent locale structure (subfolder/subdomain/ccTLD).','Skip if you serve a single region.'],code:`<link rel="alternate" hreflang="en-us" href="https://yoursite.com/us/">`},
 'Answer features \u2014 where you show up':{where:'The content near the top of pages that answer common questions.',steps:['Target question-style queries with clear question headings.','Add a concise 40\u201360 word answer directly under each.','Support with lists/tables to win snippets & AI answers.'],code:`<h2>How long does delivery take?</h2>\n<p>Standard delivery takes 3\u20135 business days...</p>`},
 'Answer content & formatting':{where:'The body of your key content pages.',steps:['Lead with the direct answer, then the details.','Use short paragraphs, bullet lists and clear subheadings.','Add a visible FAQ section of real questions.'],code:''},
 'Schema for answers':{where:'A JSON-LD <code>&lt;script&gt;</code> in the <code>&lt;head&gt;</code> of answer/FAQ pages.',steps:['Add FAQPage / QAPage / HowTo schema matching the visible Q&A.','Keep answers concise and factual.','Validate with the Rich Results Test.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"...","acceptedAnswer":{"@type":"Answer","text":"..."}}]}\n<\/script>`},
 'Entities & semantics':{where:'Your Organization schema, About page and consistent naming across the site.',steps:['Define your brand/people/products as entities with schema and sameAs.','Use consistent names; link to authoritative profiles (Wikidata, LinkedIn).','Cover related subtopics so engines grasp your expertise.'],code:`"sameAs":["https://www.wikidata.org/wiki/Q...","https://www.linkedin.com/company/yourbrand"]`},
 'Authority & E-E-A-T':{where:'Your author bylines, About page and cited sources.',steps:['Add author names, photos, bios and credentials to content.','Cite reputable sources; keep facts accurate and dated.','Build brand mentions and reviews across the web.'],code:''},
 'Freshness':{where:'Your existing pages\u2019 content and their visible \u201clast updated\u201d dates.',steps:['Update stale pages with current information.','Show a clear last-updated date; keep dateModified in schema.','Refresh important pages on a schedule.'],code:`"dateModified":"2026-01-15"`},
 'Page experience':{where:'Front-end performance and mobile layout (images, JS, spacing).',steps:['Improve Core Web Vitals: compress images, defer JS.','Make tap targets and fonts comfortable on mobile.','Avoid intrusive pop-ups over the main content.'],code:''},
 'Crawl & technical':{where:'Your robots.txt, sitemap and server responses (site root).',steps:['Allow crawlers (incl. AI bots) in robots.txt; don\u2019t block CSS/JS.','Keep a valid XML sitemap and fast, error-free responses.','Serve everything over HTTPS.'],code:`User-agent: *\nAllow: /\nSitemap: https://yoursite.com/sitemap.xml`},
 'Local AEO':{where:'Your Google Business Profile and local content/FAQ on your pages.',steps:['Complete your Business Profile and gather reviews.','Answer local questions on the page (\u201cbest X in [city]\u201d).','Add LocalBusiness schema with NAP and geo.'],code:''},
 'International AEO':{where:'The <code>&lt;head&gt;</code> of localized pages and the language of your answers.',steps:['Provide answers in each target language/region.','Add hreflang for each locale.','Keep facts consistent across languages.'],code:`<link rel="alternate" hreflang="en-in" href="https://yoursite.com/in/">`},
 'Measurement & monitoring':{where:'Search Console, GA4, and manual checks inside the AI engines.',steps:['Track impressions/clicks and AI-referral traffic.','Ask the AI engines your key questions; note if you\u2019re cited.','Watch which pages get pulled into answers.'],code:''},
 'Google Business Profile':{where:'Your Google Business Profile dashboard at business.google.com \u2014 NOT your website.',steps:['Claim and verify the profile; pick the exact primary category.','Fill hours, description, local phone, services and photos.','Post updates; keep everything identical to your website NAP.'],code:''},
 'Reviews':{where:'Off-site: Google Business Profile. On-site: a testimonials section.',steps:['Ask happy customers for Google reviews (share your review link).','Respond to every review, positive or negative.','Aim for a steady stream, not a one-time burst.'],code:''},
 'NAP & citations':{where:'Your site footer/Contact page and every directory listing.',steps:['Use one identical Name, Address, Phone everywhere.','Fix mismatches across Google, Justdial, Practo, etc.','Claim listings on the top directories for your niche.'],code:`YourBusiness\n12 Main St, City, Region 000000\n+1 555 123 4567`},
 'Local schema & structured data':{where:'A JSON-LD <code>&lt;script&gt;</code> in the <code>&lt;head&gt;</code> of your homepage and Contact page.',steps:['Add LocalBusiness schema with full NAP, hours and geo-coordinates.','Use the most specific type (Dentist, Restaurant, etc.).','Validate with the Rich Results Test.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"LocalBusiness","name":"YourBusiness","telephone":"+1-555-123-4567","address":{"@type":"PostalAddress","streetAddress":"12 Main St","addressLocality":"City","addressRegion":"ST","postalCode":"00000"},"geo":{"@type":"GeoCoordinates","latitude":0.0,"longitude":0.0},"openingHours":"Mo-Sa 09:00-18:00"}\n<\/script>`},
 'On-page local signals (relevance)':{where:'Your service and location pages\u2019 visible content.',steps:['Use natural geo-keywords in titles, H1s and text (\u201cdentist in [area]\u201d).','Create a page per area/service you serve.','Embed a Google Map and add directions.'],code:`<h1>Dentist in Koramangala, Bengaluru</h1>`},
 'Local links & mentions (prominence)':{where:'Off-site \u2014 local news, blogs, associations and sponsorships.',steps:['Earn links/mentions from local sites and press.','Sponsor or partner with local events/organisations.','Get listed by local business associations.'],code:''},
 'Mobile, speed & technical':{where:'Front-end performance and mobile layout of your local pages.',steps:['Ensure fast mobile load (compress images, defer JS).','Make tap targets large and click-to-call easy.','Serve over HTTPS.'],code:`<a href="tel:+15551234567">Call us</a>`},
 'Measurement & KPIs':{where:'Google Business Profile Insights + Search Console + GA4.',steps:['Track calls, direction requests and profile views in GBP Insights.','Watch local rankings (SAGEO Rankings by country) and clicks.','Tie leads back to source in GA4.'],code:''},
 'Business Profile & local pack':{where:'Your Google Business Profile (business.google.com) \u2014 off your site.',steps:['Claim and verify the profile, and set your website on it.','Pick the most specific primary category and fill in every field.','Earn reviews steadily and reply to them; add photos and posts.'],code:''},
 'Multi-location & compliance':{where:'A dedicated landing page per location + a Business Profile per location.',steps:['Create a unique page for each location with its own NAP.','Maintain a separate, verified Business Profile per location.','Keep details accurate and consistent everywhere.'],code:''},
 'National & international targeting':{where:'Your URL/locale structure and hreflang tags.',steps:['Decide subfolder/subdomain/ccTLD for each country.','Add hreflang for each locale with a self-reference.','Adapt content to each market.'],code:`<link rel="alternate" hreflang="en-gb" href="https://yoursite.com/uk/">`},
 'AI crawler access':{where:'Your robots.txt in the site root (yoursite.com/robots.txt) + an llms.txt guide.',steps:['Allow AI bots (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot) in robots.txt.','Don\u2019t block CSS/JS; keep the site crawlable.','Add an llms.txt at your root pointing AI models to key pages.'],code:`User-agent: GPTBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: ClaudeBot\nAllow: /`},
 'Retrievability & LLM formatting':{where:'The structure of your key content pages.',steps:['Put clear, self-contained answers under descriptive headings.','Use lists, tables and short paragraphs AI can lift.','State facts (names, numbers, dates) in text, not images.'],code:''},
 'Schema & entity readiness':{where:'JSON-LD <code>&lt;script&gt;</code> in the <code>&lt;head&gt;</code> + your sameAs profiles.',steps:['Add Organization/Product/Article schema with accurate fields.','Link entities via sameAs (Wikidata, LinkedIn, Crunchbase).','Validate the markup.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Organization","name":"YourBrand","url":"https://yoursite.com","sameAs":["https://www.wikidata.org/wiki/Q..."]}\n<\/script>`},
 'Authority & trust (for citation)':{where:'Your author info, cited sources and off-site reputation.',steps:['Show clear authorship and credentials.','Cite primary/reputable sources AI can corroborate.','Earn mentions on trusted third-party sites.'],code:''},
 'Visibility per engine':{where:'Inside each AI assistant (ChatGPT, Perplexity, Claude, Copilot, Gemini).',steps:['Ask each engine your key questions; note if you\u2019re mentioned.','Improve pages that should be cited but aren\u2019t.','Re-check after fixes \u2014 AI indexes update over time.'],code:''},
 'AI measurement & analytics':{where:'Search Console (AI/Overview data) and GA4 referrals.',steps:['Track referral traffic from AI tools in GA4.','Watch impressions in Search Console\u2019s newer reports.','Log manual citation checks over time.'],code:''},
 'Technical foundation':{where:'Server/hosting + the <code>&lt;head&gt;</code> of pages (HTTPS, sitemap, speed).',steps:['Serve over HTTPS with fast responses.','Keep a valid sitemap and clean HTML.','Ensure content is in the HTML, not only rendered by JS.'],code:''}
};
const CHECKGUIDE={
 'Site architecture / crawl depth':{where:'Your navigation menus and internal links.',steps:['Keep every important page within ~3 clicks of the homepage.','Add clear menus and internal links to deep pages.','Use a logical folder structure in URLs.'],code:''},
 'No intrusive interstitials / ads':{where:'Your pop-ups, cookie banners and ads (especially on mobile).',steps:['Remove pop-ups that cover the main content on mobile.','Make cookie/consent banners small and easy to dismiss.','Stop ads from pushing content far down.'],code:''},
 'Safe browsing / security':{where:'Your server + Google Search Console (Security Issues).',steps:['Check Search Console \u2192 Security Issues for warnings.','Keep software/plugins updated; scan for malware.','Serve over HTTPS with a valid certificate.'],code:''},
 'Search intent match':{where:'Each page\u2019s content versus the query it targets.',steps:['Identify the intent (info / commercial / transactional) of the keyword.','Match the page format to it (guide, product, comparison).','Answer the exact question the searcher has.'],code:''},
 'Toxic / spammy links':{where:'Off-site \u2014 your backlink profile (Search Console / link tools).',steps:['Review referring domains for spammy or paid links.','Disavow only genuinely harmful links (Search Console Disavow tool).','Never buy links.'],code:''},
 'Anchor-text profile':{where:'Off-site \u2014 the text other sites use to link to you.',steps:['Aim for natural, varied anchors (brand, URL, topic).','Avoid over-optimized exact-match anchors.','Earn contextual links rather than forcing keywords.'],code:''},
 'Paid / UGC links marked nofollow':{where:'Any sponsored or user-generated links on your pages.',steps:['Add rel="sponsored" to paid/affiliate links.','Add rel="ugc" to user-generated links (comments, forums).'],code:`<a href="https://partner.com" rel="sponsored">Partner</a>\n<a href="https://user.com" rel="ugc nofollow">User link</a>`},
 'Manual actions (penalties)':{where:'Google Search Console \u2192 Manual actions.',steps:['Open Search Console \u2192 Manual actions and check for any.','Fix the cited issue (spam, unnatural links, etc.).','Submit a reconsideration request.'],code:''},
 'Security issues':{where:'Google Search Console \u2192 Security issues + your server.',steps:['Check Search Console \u2192 Security issues.','Clean any hacked content/malware; update passwords & software.','Request a review once fixed.'],code:''},
 'Redirect / migration health':{where:'Your server redirects (.htaccess or host settings).',steps:['301-redirect each old URL to its new equivalent (not all to the homepage).','Avoid redirect chains and loops.','Update internal links to the final URLs.'],code:`Redirect 301 /old-page https://yoursite.com/new-page`},
 'People Also Ask (PAA) presence':{where:'Q&A sections on your topic pages.',steps:['Find the \u201cPeople also ask\u201d questions for your topic.','Add each as an H2/H3 question with a concise answer.','Reinforce with FAQ schema.'],code:''},
 'Knowledge Panel / entity presence':{where:'Your Google Business Profile + Organization schema (homepage <head>).',steps:['Verify your Google Business Profile.','Add Organization schema with sameAs linking your official profiles.','Use your name consistently everywhere.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Organization","name":"YourBrand","sameAs":["https://www.linkedin.com/company/yourbrand","https://www.wikidata.org/wiki/Q..."]}\n<\/script>`},
 'Question-style headings':{where:'The headings (H2/H3) on your content pages.',steps:['Turn key points into real questions as headings.','Put the answer right below the question.'],code:`<h2>How much does a root canal cost?</h2>`},
 'Direct answer near the top':{where:'Right under each question heading.',steps:['Give a 2\u20133 sentence direct answer immediately after the question.','Add supporting detail below it.'],code:''},
 'Answer format matches intent':{where:'The format of each answer block.',steps:['Use ordered lists for how-to answers.','Use tables for comparisons.','Google and AI lift these formats often.'],code:''},
 'Conversational tone (voice)':{where:'The wording of your answers.',steps:['Write the way people actually ask and speak.','Use plain language; avoid jargon.','Target long-tail, spoken-style phrases.'],code:''},
 'Complete, in-depth answers':{where:'Your answer content.',steps:['Go beyond the snippet \u2014 add examples, context and next steps.','Anticipate and answer follow-up questions.'],code:''},
 'No hidden / script-only answers':{where:'How your answer content is rendered.',steps:['Make sure answers are in the HTML, not injected only by JavaScript.','Avoid tabs/accordions that don\u2019t load content in the HTML.','Check with \u201cView source\u201d.'],code:''},
 'QAPage / Question / Answer schema':{where:'A JSON-LD <code>&lt;script&gt;</code> on dedicated question pages.',steps:['Add QAPage schema (one main question + accepted answer).','Match the visible Q&A; validate with the Rich Results Test.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"QAPage","mainEntity":{"@type":"Question","name":"...","acceptedAnswer":{"@type":"Answer","text":"..."}}}\n<\/script>`},
 'HowTo schema':{where:'A JSON-LD <code>&lt;script&gt;</code> on step-by-step guide pages.',steps:['Add HowTo schema with each step as an item.','Keep steps identical to the page.','Google no longer shows HowTo rich results (since 2023); the markup still helps Bing and AI engines read your steps.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"HowTo","name":"...","step":[{"@type":"HowToStep","text":"Step 1..."}]}\n<\/script>`},
 'Speakable schema (voice)':{where:'A JSON-LD <code>&lt;script&gt;</code> marking your key answer blocks.',steps:['Google reads speakable only on news articles \u2014 add it there.','Point it at the CSS selectors of your headline and summary.','Keep those blocks short.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"WebPage","speakable":{"@type":"SpeakableSpecification","cssSelector":[".answer"]}}\n<\/script>`},
 'Entity markup (Organization / Person)':{where:'A JSON-LD <code>&lt;script&gt;</code> in the homepage / author page <head>.',steps:['Add Organization and Person (author) schema.','Link them via sameAs to authoritative profiles.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Person","name":"Dr. A. Sharma","jobTitle":"Dentist","worksFor":"YourClinic"}\n<\/script>`},
 'Topic comprehensiveness (semantic)':{where:'Your content coverage across the topic.',steps:['Cover related questions, synonyms and subtopics.','Interlink related articles into a topic cluster.'],code:''},
 'Intent match':{where:'Each page versus the specific question it answers.',steps:['Make the page answer the exact user question clearly.','Remove tangents that don\u2019t serve the query.'],code:''},
 'Expert authorship & bios':{where:'An author byline box on each article (top or bottom).',steps:['Add author name, photo, credentials and a short bio.','Link to an author/About page \u2014 vital for health (YMYL) topics.'],code:`<div class="author">By Dr. A. Sharma, BDS, MDS \u2014 <a href="/about">About</a></div>`},
 'No thin / spun / auto content':{where:'Your low-value or very short pages.',steps:['Expand thin pages with genuinely useful, first-hand content.','Remove or merge pages that add no value.'],code:''},
 'Content up-to-date':{where:'Your time-sensitive pages.',steps:['Refresh facts, prices and dates that change.','Update the visible last-updated date.'],code:''},
 'Honest lastmod dates':{where:'Your sitemap and each page\u2019s dateModified.',steps:['Only update lastmod/dateModified when content truly changes.','Keep sitemap dates truthful.'],code:`"dateModified":"2026-01-15"`},
 'Core Web Vitals':{where:'Your images, fonts and JavaScript (front-end performance).',steps:['Compress images, preload fonts, use a CDN.','Reduce and defer JavaScript.','Re-test in PageSpeed Insights.'],code:`<link rel="preload" as="image" href="/hero.webp">`},
 'No intrusive interstitials':{where:'Your mobile pop-ups and banners.',steps:['Remove pop-ups covering main content on mobile.','Make banners small and dismissible.'],code:''},
 'Indexation (crawled \u2013 not indexed)':{where:'Google Search Console \u2192 Pages report + the affected pages.',steps:['In Search Console, find \u201cCrawled \u2013 currently not indexed\u201d.','Improve/expand those pages; request indexing via URL Inspection.'],code:''},
 'Local Q&A / landing pages':{where:'Dedicated local pages on your site.',steps:['Create pages answering local queries (\u201cdentist in Koramangala\u201d).','Add local details, a map and FAQs.'],code:''},
 'x-default fallback':{where:'The hreflang set in your pages\u2019 <code>&lt;head&gt;</code>.',steps:['Add an x-default hreflang for users outside your listed locales.'],code:`<link rel="alternate" hreflang="x-default" href="https://yoursite.com/">`},
 'Localized content per locale':{where:'Each locale version of your pages.',steps:['Translate/adapt content per locale (not just currency).','Keep facts consistent across languages.'],code:''},
 'Claimed & verified':{where:'Google Business Profile dashboard (business.google.com).',steps:['Search your business on Google and click \u201cClaim / Own this business\u201d.','Complete verification (postcard, phone or video).'],code:''},
 'Official business name (no stuffing)':{where:'Business Profile \u2192 Name field.',steps:['Use your real business name only \u2014 no extra keywords or city.','Match the name on your storefront and website.'],code:''},
 'Primary category (most specific)':{where:'Business Profile \u2192 Category.',steps:['Pick the single most specific primary category (e.g. \u201cDentist\u201d).'],code:''},
 'Secondary categories':{where:'Business Profile \u2192 additional categories.',steps:['Add relevant secondary categories (e.g. Cosmetic dentist).','Don\u2019t add unrelated ones.'],code:''},
 'Address / service area accurate':{where:'Business Profile \u2192 Address / Service area.',steps:['Enter your exact address (or a service area if you have no storefront).','Match it to your website NAP.'],code:''},
 'Hours accurate (incl. holidays)':{where:'Business Profile \u2192 Hours.',steps:['Set regular hours and special/holiday hours.','Keep them current \u2014 Google favors open businesses.'],code:''},
 'Attributes & services':{where:'Business Profile \u2192 Attributes & Services.',steps:['Add attributes (accessibility, payments, amenities).','List your services with short descriptions.'],code:''},
 'Business description':{where:'Business Profile \u2192 Description.',steps:['Write a clear, natural description of what you offer.','Avoid keyword stuffing.'],code:''},
 'Photos / media':{where:'Business Profile \u2192 Photos.',steps:['Upload quality interior, exterior, team and work photos.','Add fresh photos regularly.'],code:''},
 'Questions & Answers seeded':{where:'The Q&A section on your Business Profile.',steps:['Post common questions and answer them yourself.','Monitor and answer new questions quickly.'],code:''},
 'Map pin placement':{where:'Business Profile \u2192 Map location.',steps:['Drag the map pin to your exact entrance.','Fix it if Google placed it wrong.'],code:''},
 'Average rating':{where:'Off-site \u2014 your Google reviews.',steps:['Deliver great service and ask for honest reviews.','Address the issues that cause low ratings.'],code:''},
 'Owner responses':{where:'Business Profile \u2192 Reviews.',steps:['Reply to every review politely.','Thank positives; resolve negatives professionally.'],code:''},
 'Data aggregators correct':{where:'Local data aggregators that feed directories.',steps:['Ensure your details are correct with the major data aggregators.','Use a listing service or submit directly.'],code:''},
 'No duplicate / fake listings':{where:'Google, Apple and Bing Maps.',steps:['Search for duplicate listings of your business.','Merge or request removal of duplicates/fakes.'],code:''},
 'GeoCoordinates':{where:'Your LocalBusiness JSON-LD (in the <code>&lt;head&gt;</code>).',steps:['Add geo lat/long to your LocalBusiness schema.','Use your exact coordinates.'],code:`"geo":{"@type":"GeoCoordinates","latitude":12.9352,"longitude":77.6245}`},
 'PostalAddress markup':{where:'Your LocalBusiness JSON-LD (in the <code>&lt;head&gt;</code>).',steps:['Include full PostalAddress fields.'],code:`"address":{"@type":"PostalAddress","streetAddress":"12 Main St","addressLocality":"Bengaluru","addressRegion":"KA","postalCode":"560095","addressCountry":"IN"}`},
 'Service-area (areaServed) markup':{where:'Your LocalBusiness JSON-LD (in the <code>&lt;head&gt;</code>).',steps:['Add areaServed listing the areas you serve.'],code:`"areaServed":["Koramangala","HSR Layout","Indiranagar"]`},
 'Location in title & meta':{where:'The <code>&lt;head&gt;</code> of your local pages.',steps:['Put the city/area in the title and meta description.'],code:`<title>Dentist in Koramangala | YourClinic</title>`},
 'Local keywords in content':{where:'The body text and headings of local pages.',steps:['Use geo terms (city, area, \u201cnear me\u201d) naturally.','Don\u2019t stuff \u2014 keep it readable.'],code:''},
 'Dedicated location page':{where:'A page per location on your site.',steps:['Create a location page with address, map embed, hours and photos.'],code:''},
 'Service / service-area pages':{where:'Pages for each service and each area.',steps:['Create a page per key service and per area served.','Interlink them.'],code:''},
 'Local PR / sponsorships':{where:'Off-site \u2014 local events, charities and press.',steps:['Sponsor local events/charities for a listing link.','Send local press releases.'],code:''},
 'Core Web Vitals (mobile)':{where:'Mobile front-end performance of your local pages.',steps:['Compress images, preload fonts, use a CDN.','Most local searches are on mobile \u2014 prioritize it.'],code:''},
 'Click-to-call button':{where:'The header/hero of your mobile pages.',steps:['Add a prominent tap-to-call button.'],code:`<a href="tel:+918012345678">Call now</a>`},
 'Not relying on geotags / IP':{where:'How your pages target location.',steps:['Rank via real local content and signals, not IP/geolocation tricks.','Serve consistent content to everyone.'],code:''},
 'Map views / impressions':{where:'Business Profile \u2192 Insights / Performance.',steps:['Track profile views, searches and map impressions over time.'],code:''},
 'One profile per real location':{where:'Google Business Profile.',steps:['Keep exactly one verified profile per physical location.','No profiles for non-existent locations.'],code:''},
 'No virtual office / PO box':{where:'Business Profile \u2192 Address.',steps:['Use a real, staffed address \u2014 not a PO box or virtual office.','Google may suspend rule-breakers.'],code:''},
 'Service-area handled correctly':{where:'Business Profile \u2192 Service-area settings.',steps:['If you visit customers, set a service area and hide the address.','List the regions you serve.'],code:''},
 'Industry-specific rules (medical)':{where:'Business Profile for medical practices.',steps:['Follow Google\u2019s practitioner rules (each doctor under their own name).','One profile per practitioner plus one for the practice.'],code:''},
 'Location-data privacy (GDPR/CCPA)':{where:'Your privacy policy + any geolocation prompts.',steps:['Disclose location/IP use in your privacy policy.','Use opt-in for browser geolocation.'],code:''},
 'Accessibility (WCAG) on local pages':{where:'Your local pages\u2019 markup.',steps:['Add alt text, form labels and sufficient colour contrast.','Ensure keyboard navigation \u2014 also a legal requirement in some regions.'],code:''},
 'ccTLD / subfolder structure':{where:'Your URL structure for different countries.',steps:['Choose ccTLD, subdomain or subfolder per country and stay consistent.','Pair it with hreflang.'],code:''},
 'Googlebot allowed':{where:'Your robots.txt (site root).',steps:['Ensure Googlebot is not disallowed \u2014 the baseline for Gemini and AI Overviews.'],code:`User-agent: Googlebot\nAllow: /`},
 'Claude-SearchBot allowed':{where:'Your robots.txt (site root).',steps:['Allow ClaudeBot and Claude-SearchBot.'],code:`User-agent: ClaudeBot\nAllow: /\nUser-agent: Claude-SearchBot\nAllow: /`},
 'Bingbot allowed (Copilot / Grok)':{where:'Your robots.txt (site root).',steps:['Allow Bingbot \u2014 Copilot and Grok pull from Bing.'],code:`User-agent: Bingbot\nAllow: /`},
 'No accidental AI-bot blocks':{where:'Your robots.txt (site root).',steps:['Review robots.txt for broad Disallow rules that catch AI bots.','Add explicit Allow rules for AI bots.'],code:`User-agent: *\nAllow: /`},
 'Content in HTML (not JS-only)':{where:'How your pages render their content.',steps:['Ensure main content is in the server HTML, not only via JavaScript.','Use server-side rendering / prerendering if needed.','Check with \u201cView source\u201d.'],code:''},
 'Chunkable structure':{where:'Your page structure (headings and paragraphs).',steps:['Use clear headings and short paragraphs so LLMs lift clean chunks.'],code:''},
 'Answer-first / summary on top':{where:'The top of your content pages.',steps:['Put the key answer or summary in the first lines.'],code:''},
 'Tables for comparisons / data':{where:'Your comparison and data sections.',steps:['Use HTML tables \u2014 LLMs paraphrase them well in answers.'],code:`<table><tr><th>Plan</th><th>Price</th></tr><tr><td>Basic</td><td>$0</td></tr></table>`},
 'Self-contained context per page':{where:'Each answer page.',steps:['Give each page enough context to stand alone.','Don\u2019t assume the reader saw other pages.'],code:''},
 'No content hidden behind login / infinite scroll':{where:'How you deliver content.',steps:['Keep key content public and in the initial HTML.','Avoid login walls and infinite scroll for important content.'],code:''},
 'Organization / Person schema':{where:'JSON-LD in the <code>&lt;head&gt;</code>.',steps:['Add Organization and Person (author) schema.'],code:`<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Organization","name":"YourBrand","url":"https://yoursite.com"}\n<\/script>`},
 'Wikipedia / Wikidata presence':{where:'Wikipedia and Wikidata (off-site).',steps:['If notable, create/claim Wikipedia + Wikidata entries \u2014 AI cites them heavily.','Link them via sameAs from your schema.'],code:''},
 'Clear entity references on page':{where:'The text of your key pages.',steps:['State your organization and author clearly by name.','Avoid only vague \u201cwe/us\u201d references.'],code:''},
 'Cites credible sources (outbound)':{where:'Your content\u2019s outbound links.',steps:['Cite reputable primary sources.','Link out to authoritative references.'],code:''},
 'Original, non-generic content':{where:'Your content.',steps:['Add original data, examples and insight AI can use as evidence.'],code:''},
 'No AI-generated fluff':{where:'Your content quality.',steps:['Avoid generic AI filler; add first-hand value.','Edit for accuracy and specifics.'],code:''},
 'Content recently updated':{where:'Your time-sensitive pages.',steps:['Refresh pages regularly \u2014 AI prefers the latest.','Update dateModified.'],code:`"dateModified":"2026-01-15"`},
 'Cited in ChatGPT Search':{where:'Inside ChatGPT (to verify) + your pages\u2019 schema/authority.',steps:['Ask ChatGPT your key questions and see if you\u2019re cited.','Improve schema, answers and authority so it sources you.'],code:''},
 'Cited in Perplexity':{where:'Inside Perplexity (to verify) + crawlability/authority.',steps:['Ask Perplexity your queries and check the citations.','Stay crawlable and become authoritative.'],code:''},
 'Cited in Bing Copilot':{where:'Bing (Webmaster/Places) + structured content.',steps:['Ensure Bing indexes you.','Use structured content \u2014 Copilot pulls from Bing.'],code:''},
 'Cited in Claude':{where:'Your robots.txt + entity/schema signals.',steps:['Allow Claude-SearchBot in robots.txt.','Strengthen entity and schema signals.'],code:''},
 'Cited in Grok (xAI)':{where:'Bing visibility + crawlability.',steps:['Grok uses Bing \u2014 ensure Bing visibility and crawlability.'],code:''},
 'Server-log AI-bot monitoring':{where:'Your server access logs.',steps:['Check logs for GPTBot, ClaudeBot, PerplexityBot, etc.','Confirm they fetch your key pages.'],code:''},
 'Prompt testing':{where:'Inside the AI engines.',steps:['Periodically query ChatGPT/Perplexity/Claude with your key questions.','Track whether and where you\u2019re cited.'],code:''},
 'Core Web Vitals / mobile':{where:'Mobile front-end performance.',steps:['Improve speed and mobile UX — poor UX can hide content from AI.'],code:''},
 'Sitemap URLs are live and indexable':{where:'Your sitemap generator (CMS SEO plugin or build step).',steps:['Remove URLs that 404, redirect or carry noindex from the sitemap.','List each page by its final, canonical URL.','Resubmit the sitemap in Search Console.'],code:''},
 'Missing pages return 404 (no soft 404s)':{where:'Your server, CDN or CMS “not found” handling.',steps:['Make the not-found page return HTTP 404 (or 410 for removed pages).','Don’t redirect unknown URLs to the home page.','Keep a helpful 404 page with search and key links.'],code:'# nginx\nerror_page 404 /404.html;\nlocation = /404.html { internal; }'},
 'Pages indexed in Google (Search Console)':{where:'Search Console → URL Inspection.',steps:['Inspect each non-indexed URL and read the stated reason.','Fix it (thin content, duplicate, blocked, redirect), then click “Request indexing”.','Link the page from somewhere already indexed.'],code:''},
 'HTTP and www versions redirect to one URL':{where:'Server or CDN redirect rules.',steps:['Pick one version (e.g. https://www.yoursite.com).','301 every other version — http://, the www or non-www twin — to it, keeping the path.','Use that version in canonicals, sitemap and internal links.'],code:'# nginx\nserver { listen 80; server_name yoursite.com www.yoursite.com;\n  return 301 https://www.yoursite.com$request_uri; }'},
 'No mixed content on HTTPS pages':{where:'Templates, CMS content and third-party embeds.',steps:['Change every http:// script, stylesheet, iframe and image URL to https://.','Search the database for hard-coded http:// asset URLs.','As a safety net, send the header below.'],code:'Content-Security-Policy: upgrade-insecure-requests'},
 'Server response time (TTFB)':{where:'Hosting, caching and server-side code.',steps:['Turn on full-page caching or serve HTML from a CDN edge.','Cut slow database queries and plugins on page load.','Upgrade hosting or move it closer to your visitors.'],code:''},
 'Text compression (gzip / brotli)':{where:'Server or CDN settings.',steps:['Enable brotli (or gzip) for HTML, CSS, JS, JSON and SVG.','Re-check the Content-Encoding response header.'],code:'# nginx\ngzip on;\ngzip_types text/html text/css application/javascript application/json image/svg+xml;'},
 'Favicon set':{where:'The <code>&lt;head&gt;</code> of your site template.',steps:['Make a square icon, 48×48px or larger (a multiple of 48).','Declare it in the head and keep the URL stable.'],code:'<link rel="icon" href="/favicon.png" sizes="48x48" type="image/png">'},
 'Open Graph / social share tags':{where:'Each page’s <code>&lt;head&gt;</code> — usually your SEO plugin’s social settings.',steps:['Add og:title, og:description and og:image (1200×630) to every template.','Add twitter:card so X shows a large preview.'],code:'<meta property="og:title" content="Page title">\n<meta property="og:description" content="One-line summary">\n<meta property="og:image" content="https://yoursite.com/share.jpg">\n<meta name="twitter:card" content="summary_large_image">'},
 'Keyword cannibalization (Search Console)':{where:'Search Console → Performance, filtered by the query.',steps:['Open the query and check the Pages tab to see which pages compete.','Merge them into the strongest page and 301 the others, or retarget one to a different intent.','Link the weaker page to the stronger one with the query as anchor text.'],code:''},
 'Referring domains':{where:'Off-site — other websites that could link to you.',steps:['Publish things people cite: original data, tools, in-depth guides.','Get listed by partners, suppliers, associations and local press.','Reclaim unlinked brand mentions.'],code:''},
 'Spammy / toxic backlinks':{where:'Research → Backlinks, sorted by spam score.',steps:['Review referring domains with a high spam score.','Ignore most of them — Google discounts spam on its own.','Disavow only links you bought or that triggered a manual action.'],code:''},
 'Anchor text distribution':{where:'Research → Backlinks → Anchors.',steps:['Stop building exact-match keyword anchors.','When asking for links, ask for your brand name or the bare URL.'],code:''},
 'Backlinks to broken pages':{where:'Server redirects for the broken URLs other sites link to.',steps:['Find the target URLs in Research → Backlinks.','301 each one to the closest live page.'],code:'# nginx\nlocation = /old-page { return 301 /new-page; }'},
 'Link growth (new vs lost referring domains)':{where:'Research → Backlinks → new and lost by month.',steps:['Check which domains stopped linking and why (page removed, link edited).','Ask for lost links back, or point them at a live page.'],code:''},
 'Snippets allowed (no nosnippet / max-snippet limits)':{where:'Robots meta tags in the <code>&lt;head&gt;</code>, and X-Robots-Tag server headers.',steps:['Remove nosnippet from pages you want quoted.','Remove max-snippet limits, or set max-snippet:-1 (no limit).','Use data-nosnippet only on text you really want kept out of answers.'],code:'<meta name="robots" content="max-snippet:-1, max-image-preview:large">'},
 'Snippet-length answers under question headings':{where:'The body of your FAQ, guide and service pages.',steps:['Put the answer in the first paragraph right under each question heading.','Keep that paragraph to 40–60 words; start it by restating the question.','Expand with detail, lists or tables below it.'],code:'<h2>How long does a boiler service take?</h2>\n<p>A standard boiler service takes 30–60 minutes. The engineer checks ...</p>'},
 'Lists for steps and rankings':{where:'The body of guide and comparison pages.',steps:['Write steps as a numbered <code>&lt;ol&gt;</code> and options as a <code>&lt;ul&gt;</code>.','Put a heading that names the list right above it.'],code:'<h2>How to bleed a radiator</h2>\n<ol><li>Turn the heating off.</li><li>Open the valve a quarter turn.</li><li>Close it when water appears.</li></ol>'},
 'People Also Ask questions answered on your site':{where:'Your topic pages — one section per question.',steps:['Search your main query and note the People Also Ask questions.','Add each one you can answer as an H2/H3 with a direct answer under it.','Answer follow-up questions on the same page.'],code:''},
 'Jump links on long answers':{where:'Long guides and FAQ pages.',steps:['Give every H2 an id.','Add a table of contents near the top linking to each one.'],code:'<nav><a href="#cost">Cost</a> · <a href="#time">How long it takes</a></nav>\n<h2 id="cost">How much does it cost?</h2>'},
 'Readable answers (plain language)':{where:'Your answer paragraphs.',steps:['Keep sentences under about 20 words.','Swap jargon for everyday words, and define terms you must use.','Lead with the answer, then the reasoning.'],code:''},
 'VideoObject schema on video content':{where:'A JSON-LD <code>&lt;script&gt;</code> on each page with a video.',steps:['Add VideoObject with name, description, thumbnailUrl, uploadDate and embedUrl.','Add Clip or SeekToAction markup to get key moments.'],code:'<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"VideoObject","name":"...","description":"...","thumbnailUrl":"https://yoursite.com/thumb.jpg","uploadDate":"2026-01-15","embedUrl":"https://www.youtube.com/embed/ID"}\n<\/script>'},
 'Article dates and author in schema':{where:'The Article/BlogPosting JSON-LD on each post.',steps:['Add datePublished and dateModified in ISO 8601 format.','Add author as a Person with a name and a url to their author page.','Only change dateModified when the content really changes.'],code:'"datePublished":"2026-03-01","dateModified":"2026-10-12",\n"author":{"@type":"Person","name":"Sam Lee","url":"https://yoursite.com/authors/sam-lee"}'},
 'Google Business Profile found':{where:'business.google.com',steps:['Search Google Maps for your business name and city.','If no listing shows, create one; if one shows that you don\u2019t control, request ownership.','Set your website, phone and address on it to match your site exactly.'],code:''},
 'Local pack ranking':{where:'Your Business Profile, plus your site\u2019s local pages.',steps:['Choose the primary category that matches the search, and add secondary ones.','Earn more reviews than the listings above you, and reply to them.','Make your location page name the city and service, with your address and an embedded map.'],code:''},
 'LocalBusiness details complete (address, phone, hours, geo)':{where:'The LocalBusiness JSON-LD on your home or location page.',steps:['Use the most specific type (Plumber, Dentist, ...).','Add address, telephone, openingHoursSpecification, geo, url and image.','Keep every value identical to your Business Profile.'],code:'<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Plumber","name":"Acme Plumbing","url":"https://yoursite.com","image":"https://yoursite.com/van.jpg","telephone":"+1-512-555-1234","address":{"@type":"PostalAddress","streetAddress":"1 Main St","addressLocality":"Austin","addressRegion":"TX","postalCode":"78701","addressCountry":"US"},"geo":{"@type":"GeoCoordinates","latitude":30.2672,"longitude":-97.7431},"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday"],"opens":"08:00","closes":"18:00"}]}\n<\/script>'},
 'Organization details complete (logo, url, contact)':{where:'The Organization JSON-LD on your home page.',steps:['Add logo, url and sameAs (your official profiles).','Add contactPoint, or telephone and address for a local business.'],code:'<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Organization","name":"YourBrand","url":"https://yoursite.com","logo":"https://yoursite.com/logo.png","sameAs":["https://www.wikidata.org/wiki/Q...","https://www.linkedin.com/company/yourbrand"],"contactPoint":{"@type":"ContactPoint","telephone":"+1-555-123-4567","contactType":"customer service"}}\n<\/script>'}
};
function copyCode(btn){try{const t=btn.parentNode.querySelector('pre').innerText;navigator.clipboard.writeText(t);const o=btn.textContent;btn.textContent='Copied!';setTimeout(()=>{btn.textContent=o;},1200);}catch(e){}}
function toggleFix(id){state.fixOpen=state.fixOpen||{};state.fixOpen[id]=!state.fixOpen[id];render();}
function toggleSim(id){state.sim=state.sim||{};if(state.sim[id])delete state.sim[id];else state.sim[id]=1;render();}
function clearSim(){state.sim={};render();}
function auditHTML(){
 const s=site();if(!hasData(s.id))return scanState(s);
 const A=P(s.id,state.pillar),cc=acounts(s.id,state.pillar),f=state.filter;
 A.cats.forEach((c,ci)=>c.checks.forEach((k,ki)=>{k.__id=state.pillar+'_'+ci+'_'+ki;}));
 const simSet=new Set(Object.keys(state.sim||{}));
 const baseRaw=pillarRaw(A.cats,null);
 const projected=Math.round(A.overall+(pillarRaw(A.cats,simSet)-baseRaw));
 const gain=Math.max(0,projected-A.overall);
 const bar=`<div class="sumbar"><i style="width:${100*cc.p/cc.total}%;background:var(--pass)"></i><i style="width:${100*cc.w/cc.total}%;background:var(--warn)"></i><i style="width:${100*cc.f/cc.total}%;background:var(--fail)"></i></div>`;
 const counts=`<div class="sumcounts"><span class="sc"><span class="d" style="background:var(--pass)"></span><b>${cc.p}</b> passed</span><span class="sc"><span class="d" style="background:var(--warn)"></span><b>${cc.w}</b> warnings</span><span class="sc"><span class="d" style="background:var(--fail)"></span><b>${cc.f}</b> failed</span>${cc.nd?`<span class="sc"><span class="d" style="background:var(--muted-2)"></span><b>${cc.nd}</b> not measured</span>`:''}</div>`;
 const F=[['all','All',cc.total+cc.nd],['fail','Failed',cc.f],['warn','Warnings',cc.w],['pass','Passed',cc.p],['nd','Not measured',cc.nd]];
 const filters=`<div class="filters">${F.map(x=>`<button class="filt ${f===x[0]?'on':''}" onclick="setFilter('${x[0]}')">${x[1]} <span class="cnt">${x[2]}</span></button>`).join('')}</div>`;
 const proj=(cc.f+cc.w>0)?`<div class="proj"><div><div class="proj-t">${A.name} score potential</div><div class="proj-n"><b>${A.overall}</b><svg class="proj-ar" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg><span class="proj-p">${projected}</span><small>/100</small></div></div><div class="proj-r">${simSet.size?`<div class="proj-s">${simSet.size} fix${simSet.size>1?'es':''} selected · <b>+${gain}</b> pts</div><button class="btn-s" onclick="clearSim()">Reset</button>`:`<div class="proj-s">Tick “Simulate fix” on any issue to preview your new score</div>`}</div></div>`:'';
 const cats=A.cats.map((c,i)=>{
   const shown=c.checks.filter(k=>f==='all'||k.s===f);
   if(f!=='all'&&shown.length===0) return '';
   let p=0,w=0,ff=0,ndc=0;c.checks.forEach(k=>{if(k.s==='pass')p++;else if(k.s==='warn')w++;else if(k.s==='fail')ff++;else if(k.s==='nd')ndc++;});
   const pills=c.na?`<span class="na-badge">N/A</span>`:`<div class="cat-pills">${ff?`<span class="cp cp-fail">${ff} fail</span>`:''}${w?`<span class="cp cp-warn">${w} warn</span>`:''}${p?`<span class="cp cp-pass">${p} ok</span>`:''}${ndc?`<span class="cp cp-nd">${ndc} n/m</span>`:''}</div>`;
   const score=(c.na||c.score==null)?`<span class="na-badge">n/m</span>`:`<div class="cat-score">${c.score}<small>/100</small></div>`;
   const rws=shown.map(k=>{
     const isIssue=(k.s==='fail'||k.s==='warn');
     const badge=`<span class="cbadge b-${k.s}">${k.s==='na'?'N/A':k.s==='nd'?'Not measured':k.s==='pass'?'Pass':k.s==='warn'?'Warning':'Fail'}</span>`;
     if(!isIssue) return `<div class="check"><span class="ci ci-${k.s}">${SI[k.s]}</span><div class="cb"><div class="cn">${k.n} ${badge}</div><div class="cd">${k.d}</div></div></div>`;
     let imp=pillarRaw(A.cats,new Set([k.__id]))-baseRaw;if(imp<0)imp=0;
     const cgx=CHECKGUIDE[k.n],pb=cgx?null:matchPlay(k.n),cg=CATGUIDE[c.name];
     const where=(cgx&&cgx.where)||(pb&&pb.where)||(cg&&cg.where)||whereFallback(c.name);
     const steps=(cgx&&cgx.steps)||(pb&&pb.steps)||(cg&&cg.steps)||stepsFallback(k);
     const code=cgx?(cgx.code||''):((pb&&pb.code)||(cg&&cg.code)||'');
     const open=state.fixOpen&&state.fixOpen[k.__id];
     const simOn=state.sim&&state.sim[k.__id];
     const panel=`<div class="fixp${open?' show':''}"><div class="fxrow"><span class="fxk">Where</span><div class="fxv">${where}</div></div><div class="fxrow"><span class="fxk">How to fix</span><div class="fxv"><ol class="fxsteps">${steps.map(x=>`<li>${x}</li>`).join('')}</ol></div></div>${code?`<div class="fxrow"><span class="fxk">Example</span><div class="fxv"><div class="codewrap"><button class="copybtn" onclick="copyCode(this)">Copy</button><pre class="codeblk">${escHtml(code)}</pre></div></div></div>`:''}<div class="fxrow"><span class="fxk">Impact</span><div class="fxv">Fixing this raises your ${A.name} score by about <b>+${imp.toFixed(1)}</b> points.</div></div></div>`;
     const ctrl=`<div class="chk-ctrl"><button class="howbtn" onclick="toggleFix('${k.__id}')">${open?'Hide fix':'How to fix'} <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></button><label class="simlbl"><input type="checkbox" ${simOn?'checked':''} onchange="toggleSim('${k.__id}')">Simulate fix</label></div>`;
     return `<div class="check"><span class="ci ci-${k.s}">${SI[k.s]}</span><div class="cb"><div class="cn">${k.n} ${badge}<span class="imp">+${imp.toFixed(1)} pts</span></div><div class="cd">${k.d}</div>${k.fix?`<div class="cfix">→ <b>Fix:</b> ${k.fix}</div>`:''}${ctrl}${panel}</div></div>`;
   }).join('');
   return `<div class="cat ${state.collapsed[i]?'collapsed':''}"><div class="cat-head" onclick="toggleCat(${i})"><span class="cic">${ic(c.icon)}</span><div><h3>${c.name}</h3><div class="csub">${c.checks.length} checks</div></div><div class="cat-mini">${pills}${score}<span class="chev"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></span></div></div><div class="checks">${rws}</div></div>`;
 }).join('');
 const PM=PILLARMETA[state.pillar];
 return `<div class="audit" style="--acc:${PM.acc};--acc-soft:${PM.soft};--accd:${PM.accd}"><button class="aback" onclick="openSite('${s.id}')"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg> Back to ${s.dom}</button><div class="a-head"><div class="a-ring">${ring(A.overall,108)}</div><div class="a-hr"><span class="a-tag">${A.name}</span><h2>${A.title}</h2><p>${A.sub} · ${cc.total} factors checked</p>${bar}${counts}</div></div>${proj}${filters}${cats}</div>`;
}
let HEALTH=null,QUEUE=null,BRAND=null,ALERTS=null;
async function loadHealth(){
 const r=await req('/api/health');HEALTH=r.ok?r.data:{};render();
 const q=await req('/api/scan');QUEUE=q.ok?q.data:{};render();
}
async function loadBrand(){const r=await req('/api/brand');BRAND=r.ok?r.data:{allowed:false};render();}
async function loadAlertPrefs(){const r=await req('/api/alerts');ALERTS=r.ok?r.data:null;render();}

const SETTAB=[['account','Account'],['connections','Connections'],
              ['reports','Reports & branding'],['alerts','Alerts'],['plan','Plan & billing']];
function setSet(t){go('/settings/'+t);}
function switchRow(name,desc,id,on,onchange,disabled){
 return `<div class="setrow"><div class="st-b"><div class="st-n">${name}</div>
  <div class="st-d">${desc}</div></div>
  <label class="sw"><input type="checkbox" id="${id}" ${on?'checked':''} ${disabled?'disabled':''}
   onchange="${onchange}"><i></i></label></div>`;
}
function settingsHTML(){
 const t=state.set||'account';
 const tabs=`<div class="tabs" role="tablist">${SETTAB.map(x=>
  `<button class="tab ${t===x[0]?'on':''}" role="tab" aria-selected="${t===x[0]}"
    onclick="setSet('${x[0]}')">${x[1]}</button>`).join('')}</div>`;
 const body={account:setAccount,connections:setConnections,reports:setReports,
             alerts:setAlerts,plan:setPlan}[t]||setAccount;
 return tabs+body();
}

/* ---- Account ------------------------------------------------------------ */
function setAccount(){
 if(!USER)return '';
 return `<div class="card"><h3 class="c-t">Your account</h3>
  <div class="setrow"><div class="st-b"><div class="st-n">${escHtml(USER.email)}</div>
   <div class="st-d">${planName()} plan${USER.created?' · joined '+escHtml(USER.created):''}
    · ${SITES.length} of ${USER.admin?'unlimited':USER.sites_limit} sites</div></div></div></div>

 <div class="card"><h3 class="c-t">Change password</h3>
  <p class="c-s">At least 8 characters. Changing it here doesn’t sign you out anywhere.</p>
  <div class="frow">
   <label class="fld"><span>Current password</span>
    <input type="password" id="pw-cur" autocomplete="current-password"></label>
   <label class="fld"><span>New password</span>
    <input type="password" id="pw-new" autocomplete="new-password"></label>
  </div>
  <div id="pw-msg" class="a-err"></div>
  <button class="btn-p" onclick="savePassword()">Update password</button></div>

 <div class="card"><h3 class="c-t">Appearance</h3>
  <div class="setrow"><div class="st-b"><div class="st-n">Theme</div>
   <div class="st-d">“System” follows your device. The choice is remembered on this browser.</div></div>
   <div class="seg">${THEMES.map(x=>`<button class="${themePref()===x?'on':''}"
    onclick="setTheme('${x}')">${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}</div></div></div>

 ${USER.admin?'':`<div class="card danger"><h3 class="c-t">Close your account</h3>
  <p class="c-s">Your sites, scans, score history, share links and Google connection are
   deleted in the same transaction. Share links stop working immediately. There is no undo.</p>
  <button class="btn-d" onclick="deleteAccountModal()">Delete my account</button></div>`}`;
}
function setTheme(t){try{localStorage.setItem('sageo-theme',t);}catch(e){}paintTheme();render();}
async function savePassword(){
 const cur=document.getElementById('pw-cur').value;
 const nw=document.getElementById('pw-new').value;
 const msg=document.getElementById('pw-msg');
 msg.className='a-err';
 if(!cur||!nw){msg.textContent='Fill in both fields';return;}
 const r=await post('/api/auth/password',{current:cur,new:nw});
 if(!r.ok){msg.textContent=r.data.error||'Could not change it';return;}
 msg.className='a-ok';msg.textContent='Password updated.';
 document.getElementById('pw-cur').value='';document.getElementById('pw-new').value='';
 toast('Password updated','good');
}
function deleteAccountModal(){
 modal(`<h3>Delete your account?</h3>
 <p>This removes <b>${escHtml(USER.email)}</b>, your ${SITES.length} site${SITES.length===1?'':'s'},
  every scan and every share link. It can't be undone.</p>
 <label class="fld"><span>Type your password to confirm</span>
  <input type="password" id="da-pw" autocomplete="current-password"></label>
 <div id="da-msg" class="a-err"></div>
 <div class="m-row"><button class="btn-s" onclick="closeModal()">Keep my account</button>
  <button class="btn-d" onclick="reallyDeleteAccount()">Delete everything</button></div>`);
}
async function reallyDeleteAccount(){
 const r=await post('/api/auth/delete',{password:document.getElementById('da-pw').value});
 if(!r.ok){document.getElementById('da-msg').textContent=r.data.error||'Could not delete';return;}
 closeModal();USER=null;location.hash='#/';location.reload();
}

/* ---- Connections -------------------------------------------------------- */
const KEYINFO={
 SERPER_API_KEY:['Google SERP data','Rankings, featured snippets, People Also Ask, AI Overview citations and your knowledge panel'],
 PAGESPEED_API_KEY:['PageSpeed Insights','Core Web Vitals — LCP, CLS, and INP from real users'],
 OPENAI_API_KEY:['OpenAI','Whether ChatGPT cites your site'],
 ANTHROPIC_API_KEY:['Anthropic','Whether Claude cites your site'],
 GOOGLE_API_KEY:['Google Gemini','Gemini answers in AI share of voice'],
 PERPLEXITY_API_KEY:['Perplexity','Whether Perplexity cites your site'],
 WEB_RISK_API_KEY:['Google Web Risk','Whether Google lists your site for malware or phishing — the Security issues check'],
 DATAFORSEO_LOGIN:['DataForSEO','Keyword volumes, backlinks and domain traffic — Research, Backlinks and the backlink checks (also needs DATAFORSEO_PASSWORD)'],
};
function keyRow(on,name,desc,state){
 return `<div class="keyrow"><span class="kdot ${on?'on':'off'}"></span>
  <div><div class="kname">${name}</div><div class="kdesc">${desc}</div></div>
  <span class="kstate ${on?'on':'off'}">${state}</span></div>`;
}
function setConnections(){
 let g;
 if(GST===null)g=`<div class="conn"><div><div class="cn-t">Google Search Console</div>
   <div class="cn-s">Checking…</div></div></div>`;
 else if(!GST.configured)g=`<div class="conn"><div><div class="cn-t">Google Search Console</div>
   <div class="cn-s">Add <code>GOOGLE_CLIENT_ID</code> and <code>GOOGLE_CLIENT_SECRET</code> to
    <code>.env</code>, then restart the server.</div></div>
   <button class="btn-s" disabled>Not configured</button></div>`;
 else if(GST.connected)g=`<div class="conn"><div>
   <div class="cn-t">Google Search Console <span style="color:var(--pass);font-size:11px">● connected</span></div>
   <div class="cn-s">Real clicks, impressions and positions for your verified properties</div></div>
   <button class="btn-s" onclick="googleDisconnect()">Disconnect</button></div>`;
 else g=`<div class="conn"><div><div class="cn-t">Google Search Console</div>
   <div class="cn-s">Connect your own Google account — SAGEO only reads the properties you verified</div></div>
   <button class="btn-p" onclick="location.href='/api/google/login'">Connect Google</button></div>`;

 let keys;
 if(HEALTH===null)keys='<div class="c-s">Checking…</div>';
 else{
  const ks=HEALTH.keys||{};
  keys=Object.keys(KEYINFO).map(k=>keyRow(!!ks[k],KEYINFO[k][0],KEYINFO[k][1],
       ks[k]?'active':'not configured')).join('');
 }
 let scan='<div class="c-s">Checking…</div>';
 if(QUEUE!==null){
  const q=QUEUE.queue||{},a=QUEUE.allowance||{};
  const busy=(q.running||0)+(q.queued||0);
  scan=[
   keyRow(true,(q.workers||0)+' scan worker'+(q.workers===1?'':'s'),
    'Scans run in the background, off the web request — this is also how many sites are crawled at once.',
    busy?((q.running||0)+' running, '+(q.queued||0)+' queued'):'idle'),
   keyRow(!!q.scheduler,'Nightly re-scan',
    q.scheduler?'Every site is re-scanned once a day, filling in score history and firing alerts.'
     :'Off. Set <code>SCAN_SCHEDULE=1</code> in <code>.env</code> to re-scan every site once a day.',
    q.scheduler?('daily at '+String(q.scheduled_hour).padStart(2,'0')+':00'):'off'),
   keyRow(true,'Your scans today',
    'Your scans use up to '+(a.running_limit||0)+' worker'+(a.running_limit===1?'':'s')+
    ' at a time; the rest wait in line.',
    (a.limit===0?(a.used||0)+' · unlimited':(a.used||0)+' of '+a.limit)),
  ].join('');
 }
 const mail=HEALTH&&HEALTH.mail;
 const mailRow=mail?keyRow(mail.configured,'Outgoing email',
   mail.configured?('Sending as '+escHtml(mail.from)+' via '+escHtml(mail.host))
    :'Password resets and alerts need <code>SMTP_HOST</code> and <code>MAIL_FROM</code> in <code>.env</code>.',
   mail.configured?'ready':'not configured'):'';
 return `<div class="card"><h3 class="c-t">Google Search Console</h3>
   <p class="c-s">Your own search data — every account connects its own Google.</p>${g}</div>
  <div class="card"><h3 class="c-t">Data sources</h3>
   <p class="c-s">Most of the audit runs by fetching and crawling your site, with no key at all.
    These unlock the rest — add them to <code>.env</code> and restart. Anything without a live
    source reports “not measured” rather than guessing.</p>${keys}</div>
  <div class="card"><h3 class="c-t">Scanning</h3>
   <p class="c-s">Every audit is queued and run by a background worker, so a deep crawl of a
    large site never ties up the app.</p>${scan}${mailRow}</div>`;
}

/* ---- Reports & branding ------------------------------------------------- */
function setReports(){
 if(BRAND===null)return '<div class="card"><div class="c-s">Loading…</div></div>';
 const b=BRAND,on=b.enabled,allowed=b.allowed;
 const color=b.color||'#5B5BD6';
 const preview=`<div class="brandprev">
  <span class="bp-mark" style="background:${escHtml(color)}">${b.logo_url
   ?`<img src="${escHtml(b.logo_url)}" alt="">`
   :escHtml((b.name||'S')[0].toUpperCase())}</span>
  <div><div class="bp-t">${escHtml(b.name||'SAGEO')}</div>
   <div class="bp-s">${escHtml(b.footer||'Report generated by SAGEO')}</div></div></div>`;
 if(!allowed)return `<div class="card"><h3 class="c-t">White-label reports</h3>
  <p class="c-s">On the Growth plan your name, colour, logo and footer replace ours on the
   printed report, on every share link, and on the alert emails your clients receive.</p>
  ${preview}
  <div style="margin-top:16px"><button class="btn-p" onclick="upgradeModal()">See Growth</button></div></div>
  <div class="card"><h3 class="c-t">Exports</h3>
   <p class="c-s">CSV and printable PDF reports are on every plan, including the free trial.
    Open any site and use the Report tab.</p></div>`;
 return `<div class="card"><h3 class="c-t">White-label reports</h3>
  <p class="c-s">Applied to the printable report, every share link, and alert emails.</p>
  ${switchRow('Use my branding','Turn this off to show the SAGEO mark again.','br-on',on,'saveBrand()')}
  <div class="frow" style="margin-top:14px">
   <label class="fld"><span>Brand name</span>
    <input id="br-name" value="${escHtml(b.name||'')}" placeholder="Northwind Digital" maxlength="60"></label>
   <label class="fld"><span>Accent colour</span>
    <input type="color" id="br-color" value="${escHtml(color)}"></label>
  </div>
  <label class="fld"><span>Logo URL <i style="font-weight:400;color:var(--muted-2)">(https, transparent PNG or SVG works best)</i></span>
   <input id="br-logo" value="${escHtml(b.logo_url||'')}" placeholder="https://yourdomain.com/logo.svg"></label>
  <label class="fld"><span>Report footer</span>
   <textarea id="br-footer" rows="2" maxlength="300" placeholder="Prepared by Northwind Digital · hello@northwind.co">${escHtml(b.footer||'')}</textarea></label>
  <label class="fld"><span>Reply-to for alert emails</span>
   <input id="br-reply" value="${escHtml(b.reply_to||'')}" placeholder="hello@northwind.co"></label>
  ${preview}
  <p class="hint">${on?'Applied now — every report and share link carries this.'
   :'Saved but not applied. Turn on “Use my branding” above to put it on your reports.'}</p>
  <div style="margin-top:16px;display:flex;gap:9px">
   <button class="btn-p" onclick="saveBrand(1)">Save branding</button>
   <button class="btn-s" onclick="loadBrand()">Reset</button></div></div>`;
}
async function saveBrand(explicit){
 const v=id=>{const el=document.getElementById(id);return el?el.value:'';};
 const body={enabled:document.getElementById('br-on').checked,
             name:v('br-name'),color:v('br-color'),logo_url:v('br-logo'),
             footer:v('br-footer'),reply_to:v('br-reply')};
 const r=await put('/api/brand',body);
 if(!r.ok)return toast(r.data.error||'Could not save branding','bad');
 BRAND=r.data;render();
 if(!explicit)return;
 // Filling the fields and leaving the switch off is the one way to "save" and see
 // nothing change, so say so rather than letting them find out from a client.
 toast(body.enabled?'Branding saved and applied'
   :'Saved — turn on “Use my branding” to apply it', body.enabled?'good':'');
}

/* ---- Alerts -------------------------------------------------------------- */
function setAlerts(){
 if(ALERTS===null)return '<div class="card"><div class="c-s">Loading…</div></div>';
 const a=ALERTS,mail=a.mail||{};
 if(!a.allowed)return `<div class="card"><h3 class="c-t">Email alerts</h3>
  <p class="c-s">On every plan, SAGEO emails you when a site's combined score drops by
   more than you're willing to ignore, and can send a Monday digest of everything you track.
   Both read the score history the nightly re-scan writes.</p>
  <button class="btn-p" onclick="upgradeModal()">See plans</button></div>`;
 const warn=mail.configured?'':`<div class="errcard" style="text-align:left;margin-bottom:14px">
   <h3>This server can’t send email yet</h3>
   <p style="margin:0">Set <code>SMTP_HOST</code> and <code>MAIL_FROM</code> in <code>.env</code>
    and restart. Your preferences below are saved either way — nothing will be sent until
    mail is configured.</p></div>`;
 const log=(a.recent||[]).length?`<div class="card"><h3 class="c-t">Recent emails</h3>
   <p class="c-s">What this server actually tried to send, and whether it worked.</p>
   ${a.recent.map(m=>`<div class="maillog"><span class="mldot ${m.ok?'ok':'no'}"></span>
    <span style="flex:1;min-width:0">${escHtml(m.subject||m.kind)}${m.error?' — '+escHtml(m.error):''}</span>
    <span>${escHtml((m.ts||'').slice(0,16))}</span></div>`).join('')}</div>`:'';
 return warn+`<div class="card"><h3 class="c-t">Email alerts</h3>
  <p class="c-s">Alerts compare recorded daily scores, and only run once the nightly re-scan
   has finished — so a site mid-crawl is never reported as having collapsed.</p>
  ${switchRow('Tell me when a score drops',
    'Sent the morning after the nightly pass, listing every site that fell.',
    'al-drop',a.on_drop,'saveAlerts()')}
  <div class="setrow"><div class="st-b"><div class="st-n">Drop threshold</div>
   <div class="st-d">Ignore anything smaller than this. Day-to-day noise is usually 1–3 points.</div></div>
   <div class="seg">${[3,5,10].map(n=>`<button class="${a.drop_points===n?'on':''}"
    onclick="saveAlerts({drop_points:${n}})">${n} pts</button>`).join('')}</div></div>
  ${switchRow('Weekly digest','Every Monday: where each site stands and what moved.',
    'al-weekly',a.weekly,'saveAlerts()')}
  <label class="fld" style="margin-top:14px"><span>Send to</span>
   <input id="al-to" value="${escHtml(a.to_addr||'')}" placeholder="${escHtml(a.default_to||'')}"></label>
  <p class="hint">Leave blank to use your account address. Point it at a shared inbox if your
   team would rather see these together.</p>
  <div style="display:flex;gap:9px;margin-top:14px">
   <button class="btn-p" onclick="saveAlerts(null,1)">Save</button>
   <button class="btn-s" onclick="testAlert()" ${mail.configured?'':'disabled'}>Send me a test</button></div>
  </div>`+log;
}
async function saveAlerts(over,explicit){
 const el=id=>document.getElementById(id);
 const body={on_drop:el('al-drop')?el('al-drop').checked:ALERTS.on_drop,
             weekly:el('al-weekly')?el('al-weekly').checked:ALERTS.weekly,
             drop_points:ALERTS.drop_points,
             to_addr:el('al-to')?el('al-to').value:ALERTS.to_addr};
 Object.assign(body,over||{});
 const r=await put('/api/alerts',body);
 if(!r.ok)return toast(r.data.error||'Could not save','bad');
 ALERTS=r.data;render();
 if(explicit)toast('Alert settings saved','good');
}
async function testAlert(){
 toast('Sending…');
 const r=await post('/api/alerts/test');
 if(!r.ok)return toast(r.data.error||'Could not send','bad');
 toast('Test sent to '+r.data.sent_to,'good');
 loadAlertPrefs();
}

/* ---- Plan & billing ------------------------------------------------------ */
function setPlan(){
 const live=HEALTH&&HEALTH.billing;
 const plan=(PLANMETA[USER.plan]||{});
 const feats=[['export','CSV and printable PDF reports'],
              ['share','Shareable client report links'],
              ['alerts','Email alerts and weekly digest'],
              ['scheduled','Nightly automatic re-scans'],
              ['whitelabel','White-label reports and emails']];
 return `<div class="card"><h3 class="c-t">Your plan</h3>
  <div class="setrow"><div class="st-b"><div class="st-n">${planName()}${USER.admin?' (admin)':''}</div>
   <div class="st-d">${USER.plan==='expired'?'Read-only: your sites and past scans stay, nothing new runs until you choose a plan.'
    :`${SITES.length} of ${USER.admin?'unlimited':USER.sites_limit} sites used${plan.price?' · $'+plan.price+'/month':''}${trialNote()?' · '+trialNote():''}`}</div></div>
   ${canUpgrade()?'<button class="btn-p" onclick="upgradeModal()">Change plan</button>':''}</div>
  ${(PAIDKEYS.indexOf(USER.plan)>=0&&live)?`<div class="setrow"><div class="st-b">
    <div class="st-n">Billing</div><div class="st-d">Change your card, download invoices or
    cancel — handled by Stripe.</div></div>
    <button class="btn-s" onclick="openPortal()">Open billing portal</button></div>`:''}
  </div>
 <div class="card"><h3 class="c-t">What's switched on for you</h3>
  ${feats.map(f=>keyRow(has(f[0]),f[1],has(f[0])?'Included in your plan':'Not on this plan',
    has(f[0])?'on':'upgrade')).join('')}
  ${canUpgrade()?'<div style="margin-top:14px"><button class="btn-s" onclick="upgradeModal()">Compare plans</button></div>':''}</div>
 ${live?'':'<div class="card"><h3 class="c-t">Test mode</h3><p class="c-s">No Stripe keys are set on this server, so changing plan switches instantly and nothing is charged. Add <code>STRIPE_SECRET_KEY</code> and a price id per plan to turn on real billing.</p></div>'}`;
}

let ADMINUSERS=null;
async function loadAdmin(){state.adminUser=null;state.adminSite=null;try{const r=await fetch('/api/admin/users');ADMINUSERS=r.ok?await r.json():[];}catch(e){ADMINUSERS=[];}render();}
async function openAdminUser(uid){state.adminUser={loading:1};state.adminSite=null;render();try{const r=await fetch('/api/admin/user/'+uid);state.adminUser=r.ok?await r.json():{error:1};}catch(e){state.adminUser={error:1};}render();}
async function openAdminSite(sid,dom){state.adminSite={loading:1,dom:dom};render();try{const r=await fetch('/api/admin/site/'+sid+'/audit');const d=r.ok?await r.json():{error:1};d.dom=dom;state.adminSite=d;}catch(e){state.adminSite={error:1,dom:dom};}render();}
function adminBackUser(){state.adminSite=null;render();}
async function setUserPlan(uid,plan){
 const r=await put('/api/admin/user/'+uid+'/plan',{plan:plan});
 if(!r.ok)return toast(r.data.error||'Could not change the plan','bad');
 if(state.adminUser)state.adminUser.plan=plan;
 if(ADMINUSERS){const row=ADMINUSERS.find(x=>x.id===uid);if(row)row.plan=plan;}
 toast('Moved to '+((PLANMETA[plan]||{}).name||plan),'good');render();
}
function adminBackList(){state.adminUser=null;state.adminSite=null;render();}
function adminHTML(){
 if(state.adminSite) return adminSiteHTML();
 if(state.adminUser) return adminUserHTML();
 if(ADMINUSERS===null) return `<div class="card"><div class="c-s">Loading users…</div></div>`;
 if(!ADMINUSERS.length) return `<div class="card"><div class="c-s">No users yet.</div></div>`;
 const rows=ADMINUSERS.map(u=>`<button class="arow arow-btn" onclick="openAdminUser(${u.id})"><div class="au-e">${u.email}${u.is_admin?' <span class="au-badge admin">admin</span>':''}</div><div><span class="au-badge ${u.plan==='free'?'free':'pro'}">${(PLANMETA[u.plan]||{}).name||u.plan}</span></div><div class="au-s">${u.sites} site${u.sites===1?'':'s'}</div><div class="au-d">${(u.created_at||'').slice(0,10)}</div></button>`).join('');
 return `<div class="card"><h3 class="c-t">All users <span style="color:var(--muted);font-weight:400">(${ADMINUSERS.length})</span></h3><div class="ahead"><span>Email</span><span>Plan</span><span>Sites</span><span>Joined</span></div>${rows}</div>`;
}
function adminUserHTML(){
 const u=state.adminUser;
 const back=`<button class="aback" onclick="adminBackList()"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg> All users</button>`;
 if(u.loading) return back+`<div class="card"><div class="c-s">Loading…</div></div>`;
 if(u.error) return back+`<div class="card"><div class="c-s">Could not load this user.</div></div>`;
 const cards=(u.sites||[]).map(s=>{const sc=s.scan;const badge=sc?`<span class="sc-live"><span class="dot"></span>${sc.combined}/100</span>`:`<span class="sc-live scanning">no scan yet</span>`;const body=sc?`<div class="sc-p">${['seo','aeo','geo','ai'].map(k=>`<div class="sc-pill" style="background:#EEF0EC;color:var(--ink)"><span>${k.toUpperCase()}</span><b>${sc[k]==null?'—':sc[k]}</b></div>`).join('')}</div><div class="admeta">${sc.fails} failed · ${sc.warns} warnings · scanned ${sc.day||''}</div>`:`<div class="admeta">Not scanned yet — it scans when the user opens it.</div>`;return `<button class="scard" onclick="openAdminSite(${s.id},'${s.dom}')"><div class="sc-h"><div class="sc-ic">${s.dom[0].toUpperCase()}</div><div style="flex:1;min-width:0"><div class="sc-dom">${s.dom}</div><div class="sc-loc">${s.loc||'—'}</div></div>${badge}</div>${body}</button>`;}).join('')||'<div class="card"><div class="c-s">This user has no sites yet.</div></div>';
 const picker=u.admin?'<div class="c-s">Admin accounts always have every feature.</div>'
  :`<div class="setrow" style="border:none;padding-top:0"><div class="st-b">
     <div class="st-n">Plan</div><div class="st-d">Move this account by hand — a comp, a refund,
      or support. It takes effect immediately and doesn't touch Stripe.</div></div>
    <div class="seg">${['free','pro','agency','custom'].map(k=>`<button class="${u.plan===k?'on':''}"
      onclick="setUserPlan(${u.id},'${k}')">${(PLANMETA[k]||{}).name||k}</button>`).join('')}</div></div>`;
 return back+`<div class="card"><h3 class="c-t">${escHtml(u.email)}</h3>
  <div class="c-s">${u.admin?'Admin · every feature':((PLANMETA[u.plan]||{}).name||u.plan)+' plan'} ·
   ${(u.sites||[]).length} site(s)</div>${picker}</div><div class="grid">${cards}</div>`;
}
function adminSiteHTML(){
 const a=state.adminSite;
 const back=`<button class="aback" onclick="adminBackUser()"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg> Back</button>`;
 if(a.loading) return back+`<div class="card"><div class="c-s">Running audit for ${a.dom}…</div></div>`;
 if(a.error||!a.pillars) return back+`<div class="card"><div class="c-s">Could not audit ${a.dom}.</div></div>`;
 let out=back+`<div class="card"><h3 class="c-t">${a.dom}</h3><div class="c-s">Combined ${a.combined}/100 · ${a.mode==='live'?'live data':'sample data'}</div></div>`;
 for(const k of PILLARS){const p=a.pillars[k];const iss=[];p.cats.forEach(c=>c.checks.forEach(ch=>{if(ch.s==='fail'||ch.s==='warn')iss.push(ch);}));out+=`<div class="card"><h3 class="c-t" style="color:${PILLARMETA[k].accd}">${p.name} — ${p.overall}/100 <span style="color:var(--muted);font-weight:400;font-size:12px">(${iss.length} issue${iss.length===1?'':'s'})</span></h3>${iss.length?iss.map(ch=>`<div class="aissue"><span class="ci ci-${ch.s}">${SI[ch.s]}</span><div class="cb"><div class="cn">${ch.n} <span class="cbadge b-${ch.s}">${ch.s==='warn'?'Warning':'Fail'}</span></div><div class="cd">${ch.d}</div>${ch.fix?`<div class="cfix">→ <b>Fix:</b> ${ch.fix}</div>`:''}</div></div>`).join(''):'<div class="c-s">No issues here 🎉</div>'}</div>`;}
 return out;
}
/* ===========================================================================
   Rendering
   =========================================================================== */
const TITLES={
 dashboard:['Dashboard','Your visibility across SEO, AEO, GEO and AI search'],
 sites:['My Sites','Websites you’re tracking'],
 settings:['Settings','Account, connections, reports and alerts'],
 admin:['Admin','Everyone who signed up'],
 research:['Research','Keyword volumes, any domain’s traffic and backlinks'],
};
function render(){
 if(state.view!=='app')return;
 document.querySelectorAll('.nav-i').forEach(n=>{const p=n.dataset.p;
  const on=p===state.page||((state.page==='site'||state.page==='audit')&&p==='sites');
  n.classList.toggle('on',on);n.setAttribute('aria-current',on?'page':'false');});
 let t,s2;const s=site()||{dom:'',loc:''};
 if(state.page==='site'){t=siteName(s);s2=s.loc||s.dom;}
 else if(state.page==='audit'){t=PILLARMETA[state.pillar].name+' audit';s2=siteName(s);}
 else {const d=TITLES[state.page]||TITLES.dashboard;t=d[0];s2=d[1];}
 document.getElementById('tt').textContent=t;
 document.getElementById('ts').textContent=s2;
 const H={dashboard:dashboardHTML,sites:sitesHTML,site:siteDetailHTML,audit:auditHTML,
          settings:settingsHTML,admin:adminHTML,research:researchHTML};
 document.getElementById('content').innerHTML=(H[state.page]||dashboardHTML)();
 const up=document.getElementById('tb-up');
 if(up)up.hidden=!canUpgrade();
 paintPlan();
}
function siteName(s){return (s&&(s.label||s.dom))||'';}
function canUpgrade(){return !!(USER&&!USER.admin&&USER.plan!=='agency'&&USER.plan!=='custom');}
const PAIDKEYS=['pro','agency'];
function trialDaysLeft(){
 if(!USER||USER.admin||USER.plan!=='free'||!USER.trial_ends)return null;
 return Math.max(0,Math.ceil((new Date(USER.trial_ends)-Date.now())/864e5));
}
function trialNote(){
 if(USER&&USER.plan==='expired')return 'trial ended';
 const d=trialDaysLeft();return d===null?'':(d<=1?'trial ends today':d+' days left in your trial');
}
function has(f){return !!(USER&&(USER.features||[]).indexOf(f)>=0);}

/* ===========================================================================
   Router — every screen has a URL, so reload and back both work
   =========================================================================== */
function go(path,replace){
 const h='#'+path;
 if(location.hash===h)route();
 else if(replace)location.replace(h);
 else location.hash=h;
}
function route(){
 const raw=(location.hash||'').replace(/^#/,'')||'/';
 const p=raw.split('?')[0].split('/').filter(Boolean);
 closeNav();
 // Public routes work signed out; everything else needs an account.
 if(p[0]==='login'||p[0]==='signup'||p[0]==='forgot'){return showAuth(p[0]);}
 if(p[0]==='reset'){return showAuth('reset',p[1]);}
 if(!USER){return p.length?showLanding(raw):showLanding('');}
 showApp();
 if(!p.length||p[0]==='dashboard'){state.page='dashboard';render();loadAll();return;}
 if(p[0]==='sites'&&!p[1]){state.page='sites';render();loadAll();return;}
 if(p[0]==='settings'){state.page='settings';state.set=p[1]||'account';render();
  loadGoogleStatus();loadHealth();loadBrand();loadAlertPrefs();return;}
 if(p[0]==='admin'){state.page='admin';render();loadAdmin();return;}
 if(p[0]==='research'){state.page='research';state.rtab=p[1]==='domain'?'domain':'keywords';render();loadResearchStatus();return;}
 if(p[0]==='site'&&p[1]){
  const s=SITES.find(x=>x.id===p[1]);
  if(!s){toast('That site is gone');return go('/sites',true);}
  state.siteId=p[1];
  if(p[2]&&PILLARS.indexOf(p[2])>=0){openAuditView(p[2]);return;}
  state.page='site';state.tab=p[2]||'overview';state.cmp=null;
  window.scrollTo(0,0);render();
  loadLive(state.siteId);loadHistory(state.siteId);
  if(state.tab==='traffic')loadTraffic(state.siteId);
  if(state.tab==='rankings'){loadRankings(state.siteId,0,1);loadRankHist(state.siteId);}
  if(state.tab==='visibility')loadVis(state.siteId);
  if(state.tab==='backlinks')loadBacklinks(s.dom);
  if(state.tab==='competitors')loadCompetitors(state.siteId);
  if(state.tab==='report')loadReport(state.siteId);
  return;
 }
 go('/dashboard',true);
}
function openSite(id){go('/site/'+id);}
function setTab(t){go('/site/'+state.siteId+(t==='overview'?'':'/'+t));}
function openAudit(p){go('/site/'+state.siteId+'/'+p);}
function openAuditView(p){
 state.pillar=p;state.filter='all';state.collapsed={};state.fixOpen={};state.sim={};
 state.page='audit';window.scrollTo(0,0);render();loadLive(state.siteId);
}
function nav(p){go('/'+p);}
function setFilter(f){state.filter=f;render();}
function toggleCat(i){state.collapsed[i]=!state.collapsed[i];render();}

/* ===========================================================================
   Screens: landing / auth / app
   =========================================================================== */
function showLanding(anchor){
 state.view='landing';
 swap('landing');
 renderPrices();
 loadChecks();
 initReveal();
 paintTheme();
 if(anchor&&anchor!=='/'&&document.getElementById(anchor.replace(/^\//,''))){
  document.getElementById(anchor.replace(/^\//,'')).scrollIntoView({behavior:'smooth'});
 }
}
function swap(which){
 ['landing','auth','app'].forEach(id=>{document.getElementById(id).hidden=(id!==which);});
 document.body.classList.remove('nav-open');
}
let AUTHMODE='login',RESETTOKEN='';
const AUTHCOPY={
 login:['Sign in','Welcome back.','Sign in'],
 signup:['Start your free trial','7 days, every feature, one site. No card needed.','Start free trial'],
 forgot:['Reset your password','We’ll email you a link that works once and expires in an hour.','Email me a link'],
 reset:['Choose a new password','Pick something you haven’t used elsewhere.','Save and sign in'],
};
function showAuth(mode,token){
 state.view='auth';AUTHMODE=mode;RESETTOKEN=token||'';
 swap('auth');paintTheme();
 const c=AUTHCOPY[mode];
 document.getElementById('a-title').textContent=c[0];
 document.getElementById('a-sub').textContent=c[1];
 document.getElementById('a-btn').textContent=c[2];
 document.getElementById('a-err').textContent='';
 document.getElementById('a-err').className='a-err';
 const emailF=document.getElementById('a-email-f'),passF=document.getElementById('a-pass-f');
 emailF.hidden=(mode==='reset');
 passF.hidden=(mode==='forgot');
 document.getElementById('a-pass-l').textContent=(mode==='login')?'Password':'New password';
 const pw=document.getElementById('a-pass');
 pw.autocomplete=(mode==='login')?'current-password':'new-password';
 pw.placeholder=(mode==='login')?'••••••••':'At least 8 characters';
 document.getElementById('a-alt').innerHTML=
  mode==='login'?'New here? <a onclick="go(\'/signup\')">Create an account</a><br>'
                +'<a onclick="go(\'/forgot\')">Forgot your password?</a>'
  :mode==='signup'?'Already have an account? <a onclick="go(\'/login\')">Sign in</a>'
  :'<a onclick="go(\'/login\')">Back to sign in</a>';
 setTimeout(()=>{const f=mode==='reset'?pw:document.getElementById('a-email');f&&f.focus();},60);
}
function showApp(){
 if(state.view==='app')return;
 state.view='app';swap('app');paintTheme();updateUser();
}
function authErr(msg,ok){
 const el=document.getElementById('a-err');
 el.className=ok?'a-ok':'a-err';el.textContent=msg||'';
}
async function doAuth(ev){
 if(ev)ev.preventDefault();
 const email=(document.getElementById('a-email').value||'').trim();
 const pass=document.getElementById('a-pass').value||'';
 const btn=document.getElementById('a-btn');
 authErr('');
 if(AUTHMODE==='forgot'){
  if(!email)return authErr('Enter your email address');
  btn.disabled=true;
  const r=await post('/api/auth/forgot',{email:email});
  btn.disabled=false;
  return authErr(r.ok?'If that address has an account, the link is on its way. Check your inbox.'
                     :(r.data.error||'Could not send the email'), r.ok);
 }
 if(AUTHMODE==='reset'){
  if(pass.length<8)return authErr('Password must be at least 8 characters');
  btn.disabled=true;
  const r=await post('/api/auth/reset',{token:RESETTOKEN,password:pass});
  btn.disabled=false;
  if(!r.ok)return authErr(r.data.error||'That link is no longer valid');
  USER=r.data;toast('Password changed','good');return enterApp();
 }
 if(!email||!pass)return authErr('Enter your email and password');
 btn.disabled=true;
 const r=await post('/api/auth/'+AUTHMODE,{email:email,password:pass});
 btn.disabled=false;
 if(!r.ok)return authErr(r.data.error||'Something went wrong');
 USER=r.data;
 if(AUTHMODE==='signup'&&PENDING_URL){const u=PENDING_URL;PENDING_URL='';enterApp(u);return;}
 enterApp();
}
let PENDING_URL='';
function landingScan(ev){
 ev.preventDefault();
 PENDING_URL=(ev.target.querySelector('input').value||'').trim();
 go(USER?'/dashboard':'/signup');
 if(!USER&&PENDING_URL)setTimeout(()=>authErr('Create an account and we’ll audit '+PENDING_URL+' straight away.',true),80);
}
async function enterApp(pendingUrl){
 showApp();
 await loadSites();
 if(pendingUrl){
  const r=await post('/api/sites',{url:pendingUrl,location:''});
  if(r.ok){SITES.push(r.data);toast('Scanning '+pendingUrl);go('/site/'+r.data.id);loadLive(r.data.id);return;}
 }
 go('/dashboard',true);
}
function updateUser(){
 if(!USER)return;
 const n=document.querySelector('.uc-n'),e=document.querySelector('.uc-e'),av=document.querySelector('.uc-av');
 if(n)n.textContent=USER.email.split('@')[0];
 if(e)e.textContent=USER.email;
 if(av)av.textContent=USER.email[0].toUpperCase();
 const na=document.getElementById('nav-admin');if(na)na.hidden=!USER.admin;
 paintPlan();
}
function planName(){return USER?(USER.admin?'Admin':(PLANMETA[USER.plan]||{}).name||'Free trial'):'Free trial';}
function paintPlan(){
 const box=document.getElementById('sb-plan');
 if(!box||!USER)return;
 const note=trialNote(),trial=USER.plan==='free'||USER.plan==='expired';
 const used=USER.plan==='expired'?`Read-only · ${SITES.length} site${SITES.length===1?'':'s'}`
  :`${note?note.charAt(0).toUpperCase()+note.slice(1)+' · ':''}${SITES.length} of ${USER.admin?'unlimited':USER.sites_limit} sites used`;
 box.innerHTML=`<div class="pl-t">${planName()}${trial?'':' plan'}</div>
  <div class="pl-d">${used}</div>
  ${canUpgrade()?`<button onclick="upgradeModal()">${trial?'Choose a plan':'Upgrade'}</button>`:''}`;
 // Once the trial lapses, say so above every screen: the data is still there, read-only.
 const bar=document.getElementById('trialbar');
 if(bar){
  bar.hidden=USER.plan!=='expired';
  bar.innerHTML=`<span><b>Your free trial has ended.</b> Your sites and past scans are still here, read-only. Choose a plan to run new scans.</span>
   <button class="btn-p" onclick="upgradeModal()">Choose a plan</button>`;
 }
}
async function loadSites(){
 try{const r=await fetch('/api/sites');
  if(r.status===401){USER=null;return go('/login',true);}
  SITES=await r.json();}catch(e){SITES=[];}
 if(!SITES.find(x=>x.id===state.siteId))state.siteId=(SITES[0]&&SITES[0].id)||null;
 paintPlan();
}
async function doLogout(){
 try{await fetch('/api/auth/logout',{method:'POST'});}catch(e){}
 USER=null;SITES=[];
 Object.keys(SITEDATA).forEach(k=>delete SITEDATA[k]);
 location.hash='#/';location.reload();
}

/* ===========================================================================
   Theme
   =========================================================================== */
const THEMES=['system','light','dark'];
const THEME_ICON={
 system:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
 light:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.5 1.5M17.6 17.6l1.5 1.5M19.1 4.9l-1.5 1.5M6.4 17.6l-1.5 1.5"/>',
 dark:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
};
function themePref(){try{return localStorage.getItem('sageo-theme')||'system';}catch(e){return 'system';}}
function themeCycle(){
 const next=THEMES[(THEMES.indexOf(themePref())+1)%THEMES.length];
 try{localStorage.setItem('sageo-theme',next);}catch(e){}
 paintTheme();
 toast('Theme: '+next);
}
function paintTheme(){
 const pref=themePref();
 const dark=pref==='dark'||(pref==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);
 document.documentElement.dataset.theme=dark?'dark':'light';
 document.documentElement.dataset.themePref=pref;
 const svg=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${THEME_ICON[pref]}</svg>`;
 ['l-theme','t-theme'].forEach(id=>{const el=document.getElementById(id);
  if(el){el.innerHTML=svg;el.title='Theme: '+pref+' — click to change';el.setAttribute('aria-label','Theme: '+pref);}});
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{
 if(themePref()==='system')paintTheme();});

/* ===========================================================================
   Mobile navigation
   =========================================================================== */
function openNav(){document.body.classList.add('nav-open');}
function closeNav(){document.body.classList.remove('nav-open');}

/* ===========================================================================
   Small fetch helpers — every call goes through these so a 401 always logs out
   and an error always has a message the UI can show.
   =========================================================================== */
async function req(url,opts){
 try{
  const r=await fetch(url,opts);
  let d={};try{d=await r.json();}catch(e){}
  if(r.status===401&&state.view==='app'){USER=null;go('/login',true);}
  return {ok:r.ok,status:r.status,data:d};
 }catch(e){return {ok:false,status:0,data:{error:'Cannot reach the server'}};}
}
const post=(u,b)=>req(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b||{})});
const put=(u,b)=>req(u,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(b||{})});
const del=u=>req(u,{method:'DELETE'});

/* ===========================================================================
   Modals, toasts
   =========================================================================== */
function modal(html,opts){
 closeModal();
 document.getElementById('modal-root').innerHTML=
  `<div class="overlay" onclick="if(event.target===this)closeModal()"><div class="modal${(opts&&opts.wide)?' wide':''}" role="dialog" aria-modal="true">${html}</div></div>`;
 const f=document.querySelector('.modal input,.modal select,.modal textarea');
 if(f)setTimeout(()=>f.focus(),50);
}
function closeModal(){
 document.querySelectorAll('.overlay').forEach(e=>e.remove());
 const mr=document.getElementById('modal-root');if(mr)mr.innerHTML='';
}
function toast(m,kind){
 const t=document.createElement('div');
 t.className='toast'+(kind?' '+kind:'');t.textContent=m;
 document.getElementById('toasts').appendChild(t);
 setTimeout(()=>{t.style.opacity='0';t.style.transition='opacity .3s';},2400);
 setTimeout(()=>t.remove(),2800);
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(document.querySelector('.overlay'))closeModal();
  else if(document.body.classList.contains('nav-open'))closeNav();
 }
});

/* ===========================================================================
   Site management
   =========================================================================== */
function addSiteModal(){
 if(USER&&USER.plan==='expired'){toast('Your free trial has ended');return upgradeModal();}
 if(USER&&!USER.admin&&SITES.length>=USER.sites_limit){
  toast('You’re at your plan’s site limit');return upgradeModal();
 }
 modal(`<h3>Add a site</h3>
 <p>A domain is all we need. Keywords and countries are optional — SAGEO can read
  target keywords off the site itself once it has scanned.</p>
 <label class="fld"><span>Website</span><input id="ns-dom" placeholder="yourbusiness.com"></label>
 <label class="fld"><span>Main location <i style="font-weight:400;color:var(--muted-2)">(optional — helps local checks)</i></span>
  <input id="ns-loc" placeholder="Austin, United States"></label>
 <label class="fld"><span>Target keywords <i style="font-weight:400;color:var(--muted-2)">(optional, comma-separated)</i></span>
  <input id="ns-kw" placeholder="emergency plumber, boiler repair"></label>
 <div class="mk-label">Track rankings in these countries (optional):</div>
 <div class="chips">${MARKETS.map(m=>`<label class="chip"><input type="checkbox" value="${m[0]}" class="ns-mk">${m[1]}</label>`).join('')}</div>
 <div class="m-row"><button class="btn-s" onclick="closeModal()">Cancel</button>
  <button class="btn-p" onclick="addSite()">Add &amp; audit</button></div>`);
 const i=document.getElementById('ns-dom');
 i.addEventListener('keydown',e=>{if(e.key==='Enter')addSite();});
}
async function addSite(){
 const d=(document.getElementById('ns-dom').value||'').trim();
 if(!d)return toast('Enter a website');
 const loc=(document.getElementById('ns-loc').value||'').trim();
 const kw=(document.getElementById('ns-kw').value||'').split(',').map(x=>x.trim()).filter(Boolean);
 const mk=[...document.querySelectorAll('.ns-mk:checked')].map(x=>x.value);
 const r=await post('/api/sites',{url:d,location:loc,keywords:kw,markets:mk});
 if(r.status===402){closeModal();toast('Site limit reached for your plan');return upgradeModal();}
 if(!r.ok)return toast(r.data.error||'Could not add site','bad');
 SITES.push(r.data);closeModal();
 toast('Site added — scanning '+d,'good');
 go('/site/'+r.data.id);loadLive(r.data.id);
}
function siteMenu(ev,id){
 ev.stopPropagation();ev.preventDefault();
 const s=SITES.find(x=>x.id===id);if(!s)return;
 modal(`<h3>${escHtml(siteName(s))}</h3>
 <p>${escHtml(s.dom)}${s.loc?' · '+escHtml(s.loc):''}</p>
 <label class="fld"><span>Display name</span>
  <input id="ed-label" value="${escHtml(s.label||'')}" placeholder="${escHtml(s.dom)}"></label>
 <label class="fld"><span>Main location</span>
  <input id="ed-loc" value="${escHtml(s.loc||'')}" placeholder="Austin, United States"></label>
 <div class="m-row" style="justify-content:space-between">
  <button class="btn-d" onclick="removeSite('${id}')">Delete site</button>
  <span><button class="btn-s" onclick="closeModal()">Cancel</button>
   <button class="btn-p" onclick="saveSite('${id}')">Save</button></span></div>`);
}
async function saveSite(id){
 const r=await put('/api/sites/'+id,{
  label:document.getElementById('ed-label').value,
  location:document.getElementById('ed-loc').value});
 if(!r.ok)return toast(r.data.error||'Could not save','bad');
 const i=SITES.findIndex(x=>x.id===id);if(i>=0)SITES[i]=r.data;
 closeModal();toast('Saved','good');render();
}
async function removeSite(id){
 const s=SITES.find(x=>x.id===id)||{};
 modal(`<h3>Delete ${escHtml(siteName(s))}?</h3>
 <p>Its scans, score history and any share links go with it. This can't be undone.</p>
 <div class="m-row"><button class="btn-s" onclick="closeModal()">Keep it</button>
  <button class="btn-d" onclick="reallyRemove('${id}')">Delete permanently</button></div>`);
}
async function reallyRemove(id){
 await del('/api/sites/'+id);
 SITES=SITES.filter(x=>x.id!==id);
 delete SITEDATA[id];delete FULL[id];delete HIST[id];delete REPORT[id];
 closeModal();toast('Site deleted');
 if(state.siteId===id)state.siteId=(SITES[0]&&SITES[0].id)||null;
 go('/sites');paintPlan();
}
function targetsModal(id){
 const s=SITES.find(x=>x.id===id)||site();
 const sel=new Set(s.markets||[]);
 modal(`<h3>Ranking targets</h3>
 <p>Keywords and countries to track for <b>${escHtml(s.dom)}</b>. Each country is checked
  on Google separately, because the results genuinely differ.</p>
 <label class="fld"><span>Target keywords (up to 5, comma-separated)</span>
  <input id="tg-kw" placeholder="emergency plumber, boiler repair" value="${escHtml((s.kw||[]).join(', '))}"></label>
 <div class="mk-label">Countries:</div>
 <div class="chips">${MARKETS.map(m=>`<label class="chip"><input type="checkbox" value="${m[0]}" class="tg-mk" ${sel.has(m[0])?'checked':''}>${m[1]}</label>`).join('')}</div>
 <div class="m-row"><button class="btn-s" onclick="closeModal()">Cancel</button>
  <button class="btn-p" onclick="saveTargets('${id}')">Save</button></div>`);
}
async function saveTargets(id){
 const kw=document.getElementById('tg-kw').value.split(',').map(x=>x.trim()).filter(Boolean);
 const mk=[...document.querySelectorAll('.tg-mk:checked')].map(x=>x.value);
 const r=await put('/api/sites/'+id+'/targets',{keywords:kw,markets:mk});
 if(!r.ok)return toast(r.data.error||'Could not save','bad');
 const i=SITES.findIndex(x=>x.id===id);if(i>=0)SITES[i]=r.data;
 delete RANKINGS[id];forgetComps(id);
 closeModal();toast('Targets saved','good');render();
}

/* ===========================================================================
   Plans and checkout
   =========================================================================== */
let PLANS=null;
const PLANMETA={free:{name:'Free trial'},pro:{name:'Starter'},agency:{name:'Growth'},custom:{name:'Custom'},expired:{name:'Trial ended'}};
async function loadPlans(){
 if(PLANS)return PLANS;
 const r=await req('/api/billing/plans');
 PLANS=r.ok?r.data:{plans:[],live:false};
 (PLANS.plans||[]).forEach(p=>{PLANMETA[p.key]=p;});
 return PLANS;
}
function renderPrices(){
 const box=document.getElementById('l-prices');if(!box)return;
 loadPlans().then(P=>{
  const el=document.getElementById('l-prices');if(!el)return;
  el.innerHTML=(P.plans||[]).map(p=>`
   <div class="pcard-l${p.key==='pro'?' hot':''}">
    ${p.key==='pro'?'<span class="pc-badge">Most chosen</span>':''}
    <h3>${p.name}</h3>
    <div class="pc-price">${priceLabel(p,true)}</div>
    <div class="pc-blurb">${p.blurb}</div>
    <ul class="pc-list">${p.includes.map(i=>`<li>${i}</li>`).join('')}</ul>
    ${p.key==='custom'?`<button class="btn-s" onclick="contactSales()">Contact us</button>`
     :`<button class="${p.key==='pro'?'btn-p':'btn-s'}" onclick="go('/signup')">${p.price?'Try free for 7 days':'Start free trial'}</button>`}
   </div>`).join('');
  const note=document.getElementById('l-billnote');
  if(note)note.textContent=P.live?'No card for the trial. Cancel a paid plan any time from your account.'
   :'This deployment has no payment keys set, so paid plans switch on instantly for testing.';
 });
}
/* Landing: the public check list, straight from /api/checks so it can't drift
   from what a scan actually runs. */
let CHECKCAT=null;
const CX={p:'seo',q:'',all:false};
const CXCOL={seo:['var(--seo)','var(--seo-soft)','var(--seo-ink)'],aeo:['var(--aeo)','var(--aeo-soft)','var(--aeo-ink)'],
 geo:['var(--geo)','var(--geo-soft)','var(--geo-ink)'],ai:['var(--ai)','var(--ai-soft)','var(--ai-ink)']};
function cxStyle(p){const c=CXCOL[p];return `--c:${c[0]};--cs:${c[1]};--ci:${c[2]}`;}
function loadChecks(){
 if(CHECKCAT)return renderChecks();
 req('/api/checks').then(r=>{
  if(!r.ok){const b=document.getElementById('cx-body');if(b)b.innerHTML='<p class="cx-empty">The check list could not be loaded.</p>';return;}
  CHECKCAT=r.data;renderChecks();
 });
}
function cxCount(p){return CHECKCAT[p].cats.reduce((n,c)=>n+c.checks.length,0);}
function cxMark(s,q){
 const e=escHtml(s);if(!q)return e;
 const qe=escHtml(q).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 return e.replace(new RegExp(qe,'gi'),m=>`<mark>${m}</mark>`);
}
function cxCat(p,c,checks,q,tag){
 return `<div class="cx-cat" style="${cxStyle(p)}"><div class="cx-ch"><svg viewBox="0 0 24 24">${ICON[c.icon]||ICON.doc}</svg>
  ${escHtml(c.name)}${tag?` <span class="sc-tag">${PILLARMETA[p].name}</span>`:''}<small>${checks.length}</small></div>
  ${checks.map(ch=>`<div class="cx-i">${cxMark(ch.n,q)}</div>`).join('')}</div>`;
}
function renderChecks(){
 const tabs=document.getElementById('cx-tabs'),body=document.getElementById('cx-body'),foot=document.getElementById('cx-foot');
 if(!tabs||!body||!CHECKCAT)return;
 const q=CX.q.trim().toLowerCase();
 tabs.innerHTML=PILLARS.map(p=>`<button class="cx-tab" role="tab" style="${cxStyle(p)}" aria-selected="${!q&&CX.p===p}"
  onclick="cxPillar('${p}')">${PILLARMETA[p].name}<small>${cxCount(p)}</small></button>`).join('');
 if(q){
  // A search looks across all four pillars, so a check is found wherever it lives.
  let n=0;const out=[];
  PILLARS.forEach(p=>CHECKCAT[p].cats.forEach(c=>{
   const hit=c.checks.filter(ch=>ch.n.toLowerCase().indexOf(q)>=0);
   if(hit.length){n+=hit.length;out.push(cxCat(p,c,hit,CX.q.trim(),true));}
  }));
  body.innerHTML=out.length?out.join(''):`<p class="cx-empty">No check mentions “${escHtml(CX.q)}”.</p>`;
  foot.innerHTML=out.length?`<p class="microcopy">${n} matching check${n===1?'':'s'}</p>`:'';
  return;
 }
 const cats=CHECKCAT[CX.p].cats,show=CX.all?cats:cats.slice(0,innerWidth<700?3:6);
 body.innerHTML=show.map(c=>cxCat(CX.p,c,c.checks,'',false)).join('');
 foot.innerHTML=cats.length>show.length
  ?`<button class="btn-s" onclick="cxMore()">Show all ${cats.length} ${PILLARMETA[CX.p].name} categories</button>`:'';
}
function cxPillar(p){CX.p=p;CX.all=false;CX.q='';const i=document.getElementById('cx-q');if(i)i.value='';renderChecks();}
function cxSearch(v){CX.q=v||'';renderChecks();}
function cxMore(){CX.all=true;renderChecks();}
function showChecks(p){
 cxPillar(p);
 const el=document.getElementById('checks');if(el)el.scrollIntoView({behavior:'smooth'});
}
let REVEAL=null;
function initReveal(){
 if(REVEAL||!('IntersectionObserver' in window))return;
 REVEAL=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');REVEAL.unobserve(e.target);}}),
  {rootMargin:'0px 0px -8% 0px'});
 document.querySelectorAll('#landing .rv').forEach(el=>REVEAL.observe(el));
 document.getElementById('landing').classList.add('js-rv');
}
function priceLabel(p,big){
 if(p.price===null||p.price===undefined)return big?'Let’s talk':'Talk to us';
 if(big)return '$'+p.price+`<small>${p.key==='free'?' for 7 days':'/month'}</small>`;
 return '$'+p.price+`<small style="font-size:12px;color:var(--muted)">${p.key==='free'?' trial':'/mo'}</small>`;
}
function contactSales(){
 loadPlans().then(P=>{
  if(!P.contact)return toast('No contact address is set up yet','bad');
  location.href='mailto:'+P.contact+'?subject='+encodeURIComponent('SAGEO Custom plan');
 });
}
function upgradeModal(){
 loadPlans().then(P=>{
  const cur=USER?USER.plan:'free';
  // The trial can't be bought again, so the choice is the two paid plans and Custom.
  const cards=(P.plans||[]).filter(p=>p.key!=='free').map(p=>`
   <button class="plan-c${p.key===cur?' sel':''}" onclick="pickPlan('${p.key}')" id="pl-${p.key}">
    ${p.key===cur?'<span class="cur-tag">current</span>':''}
    <div class="pn">${p.name}</div>
    <div class="pp">${priceLabel(p,false)}</div>
    <div class="pd">${p.key==='custom'?'10+ sites':p.sites+' sites'}</div>
    <ul>${p.includes.slice(1,4).map(i=>`<li>${i}</li>`).join('')}</ul>
   </button>`).join('');
  const lapsed=cur==='expired'?'<b>Your free trial has ended.</b> ':'';
  modal(`<h3>Choose a plan</h3>
   <p>${lapsed}Every plan runs all 184 checks with every feature; Growth adds white-label
    reports. You're paying for how many sites you track.${P.live?'':' <b>No payment keys are set on this server</b>, so a change applies instantly for testing.'}</p>
   <div class="plans">${cards}</div>
   <div class="m-row"><button class="btn-s" onclick="closeModal()">Not now</button>
    <button class="btn-p" id="up-go" onclick="startCheckout()">Continue</button></div>`,{wide:true});
  state.pickPlan=(cur==='free'||cur==='expired')?'pro':cur;
  pickPlan(state.pickPlan);
 });
}
function pickPlan(k){
 state.pickPlan=k;
 document.querySelectorAll('.plan-c').forEach(el=>el.classList.remove('sel'));
 const el=document.getElementById('pl-'+k);if(el)el.classList.add('sel');
 const go=document.getElementById('up-go');
 if(go){
  const cur=USER?USER.plan:'free';
  go.textContent=k==='custom'?'Contact us':k===cur?'Keep '+(PLANMETA[k]||{}).name:('Switch to '+(PLANMETA[k]||{}).name);
  go.disabled=(k===cur);
 }
}
async function startCheckout(){
 const plan=state.pickPlan||'pro';
 if(plan==='custom')return contactSales();
 if(PAIDKEYS.indexOf(plan)<0)return closeModal();
 const r=await post('/api/billing/checkout',{plan:plan});
 if(r.data.url){window.location.href=r.data.url;return;}
 if(r.data.demo){
  closeModal();toast('You’re on '+(PLANMETA[plan]||{}).name+' (test mode)','good');
  await refreshUser();planChanged();render();return;
 }
 toast(r.data.error||'Checkout unavailable','bad');
}
/* A plan change turns features on and off, and the report/branding/alert screens
   each cached what the old plan allowed. Drop those caches so the UI re-reads the
   gate rather than showing an upgrade prompt to someone who just upgraded. */
function planChanged(){
 Object.keys(REPORT).forEach(k=>delete REPORT[k]);
 BRAND=null;ALERTS=null;
 if(state.page==='site'&&state.tab==='report')loadReport(state.siteId,1);
 if(state.page==='settings'){loadBrand();loadAlertPrefs();}
}
async function refreshUser(){
 const r=await req('/api/auth/me');
 if(r.ok){USER=r.data;updateUser();}
}
async function openPortal(){
 const r=await post('/api/billing/portal');
 if(r.data.url)window.location.href=r.data.url;
 else toast(r.data.error||'Billing portal unavailable','bad');
}

/* ===========================================================================
   Boot
   =========================================================================== */
function flashFromQuery(){
 const q=location.search;
 if(!q)return;
 const msgs=[['billing=success','Subscription active — thank you!','good'],
             ['billing=cancel','Checkout cancelled — nothing was charged',''],
             ['google=connected','Google connected — re-run your audits','good'],
             ['google=error','Google connection failed — try again','bad'],
             ['google=login_required','Sign in first, then connect Google','']];
 msgs.forEach(m=>{if(q.indexOf(m[0])>=0)setTimeout(()=>toast(m[1],m[2]),600);});
 history.replaceState(null,'',location.pathname+location.hash);
}
async function boot(){
 paintTheme();
 const r=await req('/api/auth/me');
 if(r.ok&&r.data.email){USER=r.data;await loadSites();loadGoogleStatus();}
 if(USER)await refreshPlanFlags();
 window.addEventListener('hashchange',route);
 flashFromQuery();
 route();
}
async function refreshPlanFlags(){await loadPlans();}
boot();
