// Runs in the active website. No network requests or AI calls.
function findJobLinks(){
 const current=new URL(location.href), results={description:[],application:[]};
 const add=(kind,raw,source)=>{try{const u=new URL(raw,current);if(!/^https?:$/.test(u.protocol)||u.username||u.password)return;if(!results[kind].some(x=>x.url===u.href))results[kind].push({url:u.href,source});}catch{}};
 const labelOf=e=>[e.innerText,e.textContent,e.getAttribute('aria-label'),e.getAttribute('title'),e.getAttribute('value')].filter(Boolean).join(' ').replace(/\s+/g,' ').trim();
 const apply=/\b(apply(?: now| here| online| for| to| today)?|start (?:your |an )?application|application form|submit (?:your )?application|bewerben|postuler|solicitar empleo|candidatar|応募|申请职位)\b/i;
 const desc=/\b(job (?:description|details|posting|overview)|position details|role details|(?:back|return|view) (?:to )?(?:the )?(?:job|position|role|posting|vacancy))\b/i;
 const appPath=/(?:^|[\/#_-])(?:apply|application|apply-now)(?:[\/#?_-]|$)/i;
 const jobPath=/(?:^|[\/#_-])(?:job|jobs|vacancy|vacancies|position|posting|requisition)(?:[\/#?_-]|$)/i;
 const forms=[...document.querySelectorAll('form')];
 const applicationForm=forms.find(f=>f.querySelector('input[type=file]')&&f.querySelector('input[type=email],input[autocomplete=email]')||/\b(resume|curriculum vitae|cover letter)\b/i.test(f.innerText||'')&&f.querySelector('input,textarea'));
 if(applicationForm||appPath.test(current.pathname+current.hash))add('application',current.href,'Current page: application evidence');
 if(!applicationForm&&/\b(job description|responsibilities|qualifications|about the role|what you.ll do)\b/i.test((document.body?.innerText||'').slice(0,50000)))add('description',current.href,'Current page: job description text');
 for(const e of document.querySelectorAll('a[href],area[href],button,[role=button],[data-href],[data-url],iframe[src]')){
  const raw=e.getAttribute('href')||e.getAttribute('data-href')||e.getAttribute('data-url')||e.getAttribute('formaction')||(e.tagName==='IFRAME'?e.getAttribute('src'):null);if(!raw)continue;
  const label=labelOf(e);let u;try{u=new URL(raw,current)}catch{continue}if(/\b(apply filters|apply coupon|apply changes|all jobs|search jobs|job alerts)\b/i.test(label))continue;
  if(apply.test(label)||appPath.test(u.pathname+u.hash)&&! /\b(submit|login|sign in)\b/i.test(label))add('application',raw,'Page destination: '+(label.slice(0,100)||'application URL pattern'));
  if(desc.test(label))add('description',raw,'Page destination: '+label.slice(0,100));
 }
 if(document.referrer&&applicationForm){try{const r=new URL(document.referrer);if(jobPath.test(r.pathname)&&!appPath.test(r.pathname))add('description',r.href,'Previous page (unverified candidate)')}catch{}}
 const h=current.hostname,p=current.pathname.replace(/\/$/,'');
 const ashby=h==='jobs.ashbyhq.com'&&/^\/[^/]+\/[0-9a-f-]{36}(\/application)?$/i.test(p);
 const greenhouse=/(^|\.)greenhouse\.io$/.test(h)&&/\/jobs\/\d+$/.test(p);
 const lever=/^(jobs\.lever\.co|jobs\.eu\.lever\.co)$/.test(h)&&/^\/[^/]+\/[0-9a-f-]{36}(\/apply)?$/i.test(p);
 const workday=/(^|\.)myworkdayjobs\.com$/.test(h)&&/\/job\/.+/.test(p);
 if(ashby||lever||workday){const suffix=ashby?'/application':'/apply';const base=p.endsWith(suffix)?p.slice(0,-suffix.length):p;const d=new URL(current);d.pathname=base;d.hash='';const a=new URL(d);a.pathname=base+suffix;add('description',d.href,'ATS URL pattern (inferred)');add('application',a.href,'ATS URL pattern (inferred)');}
 if(greenhouse){const d=new URL(current);d.hash='';add('description',d.href,'Current job page');const a=new URL(d);a.hash='app';add('application',a.href,'Application section (inferred)');}
 for(const e of document.querySelectorAll('a[href],form[action]')){const raw=e.getAttribute('href')||e.getAttribute('action');const label=[e.innerText,e.getAttribute('aria-label'),e.getAttribute('title')].filter(Boolean).join(' ').trim();if(/^(apply(?: now| for (?:this|the) (?:job|position|role))?|start application|submit application|application form)$/i.test(label)&&e.tagName==='A')add('application',raw,'Page link: '+label);if(/^(back to (?:the )?(?:job|job description|job details|posting|job posting)|view (?:job|job description|job details|posting|job posting)|job description|job details)$/i.test(label))add('description',raw,'Page link: '+label);}
 for(const s of document.querySelectorAll('script[type="application/ld+json"]')){try{const walk=x=>{if(!x||typeof x!=='object')return;if(Array.isArray(x)){x.forEach(walk);return;}if([x['@type']].flat().includes('JobPosting')){if(typeof x.url==='string')add('description',x.url,'JobPosting structured data');if(typeof x.applicationUrl==='string')add('application',x.applicationUrl,'JobPosting structured data');}for(const v of Object.values(x))if(v&&typeof v==='object')walk(v);};walk(JSON.parse(s.textContent));}catch{}}
 return results;
}

// Extract public job identity and explicit destinations without clicking or submitting forms.
function originalJobEvidence(){
 const title=document.querySelector('h1')?.innerText||document.title;
 let company='',jobTitle=title;const links=[];
 const add=(raw,label)=>{if(!raw)return;try{const u=new URL(raw,location.href);if(u.protocol==='https:'&&!u.username&&!u.password&&!links.some(x=>x.url===u.href))links.push({url:u.href,label});}catch{}};
 for(const s of document.querySelectorAll('script[type="application/ld+json"]'))try{const walk=x=>{if(!x||typeof x!=='object')return;if([x['@type']].flat().includes('JobPosting')){jobTitle=x.title||jobTitle;company=x.hiringOrganization?.name||company;add(x.applicationUrl,'Structured application URL');add(x.url,'Structured job URL');}Object.values(x).forEach(walk);};walk(JSON.parse(s.textContent));}catch{}
 company=company||document.querySelector('[itemprop="hiringOrganization"] [itemprop="name"], [itemprop="hiringOrganization"], [class*="company-name"]')?.innerText||'';
 for(const e of document.querySelectorAll('a[href],button[data-url],button[data-href],iframe[src]')){const label=(e.innerText||e.getAttribute('aria-label')||e.title||'').trim();if(/apply|application|original (?:job|posting)|view job|company website|career site/i.test(label)||e.tagName==='IFRAME'&&/apply|application/i.test(e.src))add(e.getAttribute('href')||e.dataset.url||e.dataset.href||e.src,label);}
 return {title:String(jobTitle).slice(0,200),company:String(company).slice(0,150),links:links.slice(0,20)};
}
function externalJobCandidates(items,base){const host=new URL(base).hostname.replace(/^www\./,'');return items.filter(x=>{try{const u=new URL(x.url);const h=u.hostname.replace(/^www\./,'');return u.protocol==='https:'&&h!==host&&!h.endsWith('.'+host)&&!host.endsWith('.'+h)&&!/^(www\.)?(google|facebook|linkedin|twitter|x|instagram)\.com$/.test(h);}catch{return false;}});}

// Host-independent public link discovery. Never executes page scripts or submits forms.
function universalEvidence(){
 const links=[],seen=new Set();let title=document.querySelector('h1')?.innerText||document.title,company='';
 const add=(raw,label)=>{try{const u=new URL(raw,location.href);if(u.protocol!=='https:'||u.username||u.password||seen.has(u.href)||links.length>=160)return;seen.add(u.href);links.push({url:u.href,label:String(label||'').slice(0,160)});for(const [k,v] of u.searchParams)if(/url|redirect|destination|target|continue|link/i.test(k)&&/^https:\/\//i.test(v))add(v,'Embedded destination in '+k);}catch{}};
 for(const s of document.querySelectorAll('script[type="application/ld+json"]'))try{const walk=x=>{if(!x||typeof x!=='object')return;if([x['@type']].flat().includes('JobPosting')){title=x.title||title;company=x.hiringOrganization?.name||company;for(const [k,v] of Object.entries(x))if(typeof v==='string'&&/url|sameAs/i.test(k))add(v,'JobPosting '+k);}Object.values(x).forEach(walk);};walk(JSON.parse(s.textContent));}catch{}
 const nodes=[...document.querySelectorAll('a[href],area[href],iframe[src],button,[role=button],[data-url],[data-href],link[rel=canonical],meta[property="og:url"]')];
 const label=e=>[e.innerText,e.getAttribute('aria-label'),e.title].filter(Boolean).join(' ').trim();
 nodes.sort((a,b)=>Number(/apply|career|job|original|position/i.test(label(b)))-Number(/apply|career|job|original|position/i.test(label(a))));
 for(const e of nodes){for(const a of e.attributes){if(/^(href|src|content|data-.*(?:url|href|link|target|redirect))$/i.test(a.name))add(a.value,label(e)||a.name);}}
 // Without job data: "… at Company" in the page title, then a company element next to the heading (never one from a list of other jobs).
 const h1=document.querySelector('h1'),near=h1?.closest('header,section,article,main,[role=main]')||(h1?null:document),sel='[itemprop="hiringOrganization"], [class*="company-name"]';
 const named=(document.title.match(/\s(?:at|@)\s+([^|–—·]{2,60}?)(?:\s*(?:[|–—·]| - )|$)/)||[])[1]||'';
 return {title:String(title).slice(0,200),company:String(company||named||near?.querySelector(sel)?.innerText||'').trim().slice(0,150),links};
}
function selectedEvidence(raw,links){try{const j=JSON.parse(raw.trim().replace(/^```(?:json)?\s*|\s*```$/gi,''));return Array.isArray(j)?j.filter(x=>Number.isInteger(x.id)&&links[x.id]&&['application','description'].includes(x.kind)).slice(0,12).map(x=>({...links[x.id],kind:x.kind})):[];}catch{return [];}}
