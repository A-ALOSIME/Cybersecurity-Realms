import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {convertCents, formatMoney, priceCents, summarizeBudget, restorePreferences, DEFAULT_SORT, SORT_MODES, sortCredentials, matrixLevels} from '../cert-model.js';
const catalog = JSON.parse(await readFile(new URL('../certifications.json', import.meta.url)));
const c = (id, usd, extra = {}) => ({id, availability:'active', price:{usd,status:'verified',...extra}});
test('USD and SAR conversion uses cents and rejects other currencies', () => {
 assert.equal(convertCents(74900,'SAR'),280875);
 assert.equal(convertCents(125,'USD'),125);
 assert.throws(()=>convertCents(1,'EUR'),RangeError);
 assert.throws(()=>convertCents(-1,'SAR'),RangeError);
});
test('unconfirmed prices, variable subscriptions and inactive credentials never become free', () => {
 assert.equal(priceCents(c('unknown',null)),null);
 assert.equal(priceCents(c('estimate',100,{status:'reference'})),null);
 assert.equal(priceCents(c('estimate',100,{status:'reference'}),true),10000);
 assert.equal(priceCents(c('monthly',49,{billing:'variable'}),true),null);
 assert.equal(priceCents({...c('retired',100),availability:'retired'},true),null);
 assert.equal(priceCents(c('free',0)),0);
 assert.equal(priceCents(c('invalid',NaN)),null);
});
test('all required exams count, duplicate selections do not, and line rounding matches the total',()=>{
 const certs=[c('two',274,{quantity:2}),c('cent',0.01),c('missing',null)];
 const result=summarizeBudget(certs,['two','two','cent','missing'],'SAR');
 assert.equal(result.entries.length,3);
 assert.equal(result.entries[0].cents,205500);
 assert.equal(result.unknown,1);
 assert.equal(result.totalCents,result.entries.reduce((n,e)=>n+(e.cents??0),0));
});
test('preferences survive malformed data and allow only supported currencies',()=>{
 assert.deepEqual(restorePreferences(null),{currency:'SAR',selected:[],includeEstimates:false});
 assert.deepEqual(restorePreferences('oops'),{currency:'SAR',selected:[],includeEstimates:false});
 assert.deepEqual(restorePreferences('{"currency":"EUR","selected":["a","a",7],"includeEstimates":true}'),{currency:'SAR',selected:['a'],includeEstimates:true});
 assert.equal(restorePreferences('{"currency":"USD"}').currency,'USD');
 assert.equal(restorePreferences('{"currency":"SAR"}').currency,'SAR');
});
test('every catalog record has a valid unique position and field provenance',()=>{
 assert.equal(new Set(catalog.roadmap_categories.map(x=>x.id)).size,catalog.roadmap_categories.length);
 assert.equal(catalog.roadmap_categories.reduce((n,c)=>n+c.subcategories.length,0),25);
 const all=catalog.certifications;
 assert.equal(all.length,499);assert.equal(new Set(all.map(c=>c.id)).size,499);
 for(const c of all){
  assert.ok(c.url.startsWith('https://'));
  assert.ok(c.audit.checked_at);assert.ok(c.price.status);
  assert.equal(c.roadmap_categories.length,1,c.id);
  assert.ok(['Beginner','Intermediate','Advanced','Expert'].includes(c.level),c.id);
  for(const id of c.roadmap_categories){
   const cat=catalog.roadmap_categories.find(x=>x.id===id);assert.ok(cat);
   assert.ok(cat.subcategories.some(x=>x.id===c.roadmap_subcategories[id]));
  }
  if(c.price.status==='verified'){assert.ok(c.price.source_url);assert.ok(c.price.checked_at);}
  for(const f of Object.values(c.facts)){assert.ok(f.source_url);assert.ok(f.checked_at);}
 }
});

test('practical examinations are not inferred as multiple choice from a negated sentence',()=>{
 const practical=catalog.certifications.filter(c=>['Hack The Box','TCM Security'].includes(c.provider));
 assert.equal(practical.length,21);
 for(const c of practical){
  assert.match(c.facts.format.value,/Practical/ ,c.id);
  assert.doesNotMatch(c.facts.format.value,/multiple.choice/i,c.id);
  assert.ok(c.facts.duration.source_url,c.id);
 }
 const get=a=>catalog.certifications.find(c=>c.abbreviation===a);
 assert.match(get('CPTS').facts.duration.value,/10-day/);
 assert.doesNotMatch(get('CPTS').summary,/7.day/);
 assert.match(get('PORP').facts.duration.value,/total/);
 assert.match(get('PNPT').facts.duration.value,/15-minute/);
 for(const a of ['CKA','LFCS','ELPT','ODPC','eCTHP']) assert.doesNotMatch(get(a).facts.format.value,/multiple.choice/i,a);
 assert.match(get('CEH').facts.format.value,/125 multiple-choice/);
 assert.match(get('CCT').facts.format.value,/50 multiple-choice.*10 hands-on/);
 assert.equal(get('CCT').facts.duration.value,'Confirm with issuer');
 assert.match(get('CRIA').facts.format.value,/multiple-choice.*150 questions/);
 assert.equal(get('CRIA').facts.duration.value,'Two and a half hours');
});

test('real catalog budgets include every required exam and expose partial qualification costs',()=>{
 const get=a=>catalog.certifications.find(c=>c.abbreviation===a);
 for(const a of ['LPIC-1','LPIC-2','F5-CTS LTM']) assert.equal(get(a).price.quantity,2,a);
 const chosen=['CCNP Security','CCNP Cybersecurity','CCIE Security','LPIC-1','LPIC-2','F5-CTS LTM'].map(get);
 const result=summarizeBudget(chosen,chosen.map(c=>c.id),'USD',true);
 assert.deepEqual(result.entries.map(e=>e.cents),[70000,70000,200000,40000,40000,36000]);
 assert.equal(result.totalCents,456000);
 const sar=summarizeBudget(chosen,chosen.map(c=>c.id),'SAR',true);
 assert.equal(sar.totalCents,1710000);
 for(const a of ['CKS','BSCP','CWSP','CPTS','LPIC-2','SC-100','CRT','CRIA','ITIL4-ISM']) assert.equal(get(a).price.incomplete,true,a);
 const prerequisites=['SC-100','CRT','CRIA'].map(get);
 assert.equal(summarizeBudget(prerequisites,prerequisites.map(c=>c.id),'USD',true).incomplete,3);
 assert.equal(priceCents(get('ITIL4-ISM'),true),null);
 assert.equal(priceCents(get('SecOT+'),true),null);
 assert.equal(priceCents(get('RHCE'),true),null);
});

test('all 499 credential detail bodies render without missing-data exceptions',async()=>{
 // A small DOM adapter tests the production data-to-detail renderer, not browser layout.
 class Element {
  constructor(tag){this.tagName=tag;this.children=[];this.textContent='';this.attributes={};}
  append(...children){this.children.push(...children);}
  replaceChildren(...children){this.children=children;}
  insertBefore(child,before){this.children.splice(this.children.indexOf(before),0,child);}
  setAttribute(name,value){this.attributes[name]=value;}
  addEventListener(){}
  querySelector(tag){for(const child of this.children){if(child.tagName===tag)return child;const found=child.querySelector?.(tag);if(found)return found;}return null;}
 }
 const root=new Element('div');
 const source=await readFile(new URL('../certifications.js',import.meta.url),'utf8');
 const functionSource=name=>source.slice(source.indexOf(`function ${name}(`),source.indexOf('\nfunction ',source.indexOf(`function ${name}(`)+1));
 const context=vm.createContext({URL,location:{href:'https://example.test/certifications.html'},history:{replaceState(){}},
  document:{createElement:tag=>new Element(tag),createTextNode:text=>({textContent:text})},
  make:(tag,className,text)=>Object.assign(new Element(tag),{className,textContent:text??''}),
  $:()=>root,selected:new Set(),comparison:new Set(),categories:catalog.roadmap_categories,currency:'USD',
  byId:id=>catalog.certifications.find(c=>c.id===id),acronym:c=>c.abbreviation||c.name,
  priceCents,convertCents,formatMoney,openPanel:id=>{assert.equal(id,'#cert-detail');}});
 const functions=['safeURL','external','focusNames','availabilityLabel','priceDisplay','priceNote','sourceLink','addFact','makeFacts','fallback','imageElement','credentialHeading','openDetail'];
 vm.runInContext(functions.map(functionSource).join('\n'),context);
 for(const cert of catalog.certifications){
  assert.doesNotThrow(()=>context.openDetail(cert),cert.id);
  assert.equal(root.querySelector('h2').textContent,cert.abbreviation||cert.name,cert.id);
  assert.ok(root.querySelector('dl'),cert.id);
 }
});
test('reported classification and factual regressions remain corrected',()=>{
 const get=id=>catalog.certifications.find(x=>x.id===id);
 assert.equal(get('certmap-cbbh').roadmap_subcategories.offense,'pentesting');
 assert.equal(get('certmap-ewpt').roadmap_subcategories.offense,'pentesting');
 assert.equal(get('certmap-cwee').roadmap_subcategories.offense,'exploitation');
 assert.deepEqual(get('certmap-osai').roadmap_categories,['ai']);
 assert.deepEqual(get('certmap-mase').roadmap_categories,['appsec']);
 assert.equal(get('certmap-mase').availability,'not_listed');
 assert.equal(get('certmap-casp-plus').abbreviation,'SecurityX');
 assert.match(get('certmap-osee').facts.renewal.value,/not expire/);
 assert.match(get('certmap-mdfir').facts.duration.value,/no fixed exam/);
 assert.equal(get('certmap-a-plus').price.quantity,2);
 assert.equal(get('certmap-pcnse').availability,'retired');
 assert.equal(get('certmap-apisec-casa').facts.duration.value,'Two hours; 100 questions');
});

test('credential images fall back safely when absent or invalid', async () => {
 const source = await readFile(new URL('../certifications.js', import.meta.url), 'utf8');
 const functionSource = name => source.slice(source.indexOf(`function ${name}(`), source.indexOf('\nfunction ', source.indexOf(`function ${name}(`) + 1));
 const context = vm.createContext({URL, location:{href:'https://example.test/certifications.html'},
  fallback: cert => ({fallback:cert.id}),
  make: () => ({addEventListener(){}})});
 vm.runInContext(functionSource('safeURL') + '\n' + functionSource('imageElement'), context);
 for (const value of [undefined,null,'','  ',{},7,'javascript:alert(1)']) {
  assert.equal(context.safeURL(value),null);
  assert.equal(context.imageElement({url:value},'icon',{id:'missing'}).fallback,'missing');
 }
 assert.equal(context.imageElement(undefined,'icon',{id:'missing'}).fallback,'missing');
 assert.equal(context.imageElement(null,'icon',{id:'missing'}).fallback,'missing');
 for (const cert of catalog.certifications) {
  const image = cert.image?.kind === 'preview' ? cert.provider_image : cert.image || cert.provider_image;
  assert.doesNotThrow(()=>context.imageElement(image,'icon',cert),cert.id);
 }
 const image=context.imageElement({url:'https://example.test/logo.png'},'icon',{provider:'Issuer'});
 assert.equal(image.src,'https://example.test/logo.png');
});

test('sorting supports six directions and keeps unconfirmed prices last',()=>{
 const input=[
  {...c('z',10),name:'Zulu',level:'Expert'},
  {...c('a',20),name:'Alpha',level:'Beginner'},
  {...c('r',1,{status:'reference'}),name:'Reference',level:'Intermediate'},
  {...c('u',null),name:'Unknown'},
  {...c('f',0),name:'Free',level:'Advanced'}
 ];
 const ids=mode=>sortCredentials(input,mode).map(x=>x.id);
 assert.deepEqual(ids('name-asc'),['a','f','r','u','z']);
 assert.deepEqual(ids('name-desc'),['z','u','r','f','a']);
 assert.deepEqual(ids('level-asc'),['a','r','f','z','u']);
 assert.deepEqual(ids('level-desc'),['z','f','r','a','u']);
 assert.deepEqual(ids('price-asc'),['f','z','a','r','u']);
 assert.deepEqual(ids('price-desc'),['a','z','f','r','u']);
 assert.equal(input[0].id,'z','sorting must not mutate the catalog');
 assert.deepEqual(matrixLevels('level-asc'),['Beginner','Intermediate','Advanced','Expert',null]);
 assert.deepEqual(matrixLevels('level-desc'),['Expert','Advanced','Intermediate','Beginner',null]);
 for(const mode of SORT_MODES) assert.equal(sortCredentials(catalog.certifications,mode).length,499);
});

test('matrix uses the chosen sort within each focus and preserves level bands and empty slots',async()=>{
 class Element{
  constructor(){this.children=[];this.style={setProperty(){}};this.dataset={};this.classList={toggle(){}};}
  append(...children){this.children.push(...children);}replaceChildren(){this.children=[];}
  setAttribute(){}addEventListener(){}
 }
 const source=await readFile(new URL('../certifications.js',import.meta.url),'utf8');
 const start=source.indexOf('function renderMatrix('),end=source.indexOf('\nfunction ',start+1);
 const root=new Element(),sort={value:'price-desc'},inputs={'#cert-results':root,'#cert-sort':sort,'#result-count':{},'#cert-empty':{}};
 const certs=[{...c('cheap',10),name:'Cheap',level:'Expert',roadmap_categories:['test'],roadmap_subcategories:{test:'general'}},
 {...c('expensive',20),name:'Expensive',level:'Expert',roadmap_categories:['test'],roadmap_subcategories:{test:'general'}},
 {...c('unknown',null),name:'Unknown',level:'Expert',roadmap_categories:['test'],roadmap_subcategories:{test:'general'}},
 {...c('starter',5),name:'Starter',level:'Beginner',roadmap_categories:['test'],roadmap_subcategories:{test:'general'}}];
 const context=vm.createContext({$:s=>inputs[s],certs,categories:[{id:'test',name:'Test',color:'#fff',subcategories:[{id:'general',name:''}]}],
 matches:()=>true,sortCredentials,matrixLevels,make:(tag,cls,text)=>Object.assign(new Element(),{className:cls,textContent:text}),
 acronym:c=>c.name,selected:new Set(),updateSelection(){},openDetail(){},availabilityLabel(){return'';}});
 vm.runInContext(source.slice(start,end),context);context.renderMatrix();
 const names=()=>root.children.filter(x=>x.className==='roadmap-slot').flatMap(x=>x.children.filter(y=>y.className==='roadmap-chip').map(y=>y.textContent));
 assert.deepEqual(names(),['Expensive','Cheap','Unknown','Starter']);
 assert.equal(root.children.filter(x=>x.className==='roadmap-band').length,5);
 assert.ok(root.children.some(x=>x.className==='roadmap-slot'&&x.children.length===0));
 sort.value='level-asc';context.renderMatrix();
 assert.equal(root.children.find(x=>x.className==='roadmap-band').textContent,'Beginner');
 assert.equal(names()[0],'Starter');
 sort.value='name-desc';context.renderMatrix();
 assert.deepEqual(names(),['Unknown','Expensive','Cheap','Starter']);
});

test('sort URL round trip preserves search, focus, view and an open credential',async()=>{
 const source=await readFile(new URL('../certifications.js',import.meta.url),'utf8');
 const fields=['search','domain','focus','provider','level','availability'];
 const controls=Object.fromEntries(fields.map(id=>['#'+id,{value:id==='availability'?'all':'',options:[{value:''},{value:'all'},{value:'ai:general'},{value:'Advanced'}]}]));
 controls['#cert-sort']={value:'name-asc'};
 const location={href:'https://example.test/certifications.html?q=AI&focus=ai%3Ageneral&level=Advanced&sort=price-desc&view=matrix&cert=example'};
 Object.defineProperty(location,'search',{get(){return new URL(location.href).search;}});
 const context=vm.createContext({URL,URLSearchParams,SORT_MODES,DEFAULT_SORT,fields,location,$:id=>controls[id],history:{replaceState(a,b,url){location.href=String(url);}}});
 for(const name of ['readFilters','writeFilters']){
  const start=source.indexOf(`function ${name}(`),end=source.indexOf('\nfunction ',start+1);
  vm.runInContext(source.slice(start,end),context);
 }
 context.readFilters();assert.equal(controls['#cert-sort'].value,'price-desc');assert.equal(controls['#focus'].value,'ai:general');
 controls['#cert-sort'].value='level-desc';context.writeFilters();
 const params=new URL(location.href).searchParams;
 assert.equal(params.get('sort'),'level-desc');assert.equal(params.get('q'),'AI');assert.equal(params.get('focus'),'ai:general');
 assert.equal(params.get('view'),'matrix');assert.equal(params.get('cert'),'example');
 location.href='https://example.test/certifications.html?sort=invalid';context.readFilters();assert.equal(controls['#cert-sort'].value,'level-asc');
 context.writeFilters();assert.equal(new URL(location.href).searchParams.has('sort'),false);
});

test('all current cert/map IDs are covered once with source order and clear multi-track labels',async()=>{
 const snapshot=JSON.parse(await readFile(new URL('../docs/certmap-reference-2026-11-30.json',import.meta.url)));
 const reference=catalog.certifications.filter(c=>c.source==='certmap');
 const ids=reference.map(c=>c.source_id);
 assert.equal(ids.length,snapshot.count);assert.equal(new Set(ids).size,snapshot.count);
 assert.deepEqual([...ids].sort(),[...snapshot.ordered_source_ids].sort());
 for(const cert of reference){
  assert.equal(snapshot.ordered_source_ids[cert.source_order],cert.source_id);
  assert.equal(typeof cert.source_weight,'number');assert.ok(Number.isFinite(cert.source_weight));
  assert.ok(cert.source_domain);assert.ok(cert.source_acronym);
 }
 for(const cat of catalog.roadmap_categories.filter(c=>c.subcategories.length>1))
  for(const sub of cat.subcategories)assert.ok(sub.name.trim(),cat.id+':'+sub.id);
 for(const cat of catalog.roadmap_categories)for(const sub of cat.subcategories){
  assert.ok(catalog.certifications.some(c=>c.roadmap_categories.includes(cat.id)&&c.roadmap_subcategories[cat.id]===sub.id),`Empty focus track: ${cat.id}:${sub.id}`);
 }
});

test('new users start at Beginner and level ties retain cert/map matrix priority',()=>{
 const input=[
  {id:'alphabetic',name:'Alpha',level:'Beginner',source_weight:1,source_acronym:'Alpha'},
  {id:'important',name:'Zulu',level:'Beginner',source_weight:9,source_acronym:'Zulu'},
  {id:'senior',name:'Expert',level:'Expert',source_weight:10,source_acronym:'Expert'}
 ];
 assert.equal(DEFAULT_SORT,'level-asc');
 assert.equal(matrixLevels()[0],'Beginner');
 assert.deepEqual(sortCredentials(input).map(c=>c.id),['important','alphabetic','senior']);
 assert.deepEqual(sortCredentials(input,'reference').map(c=>c.id),['senior','important','alphabetic']);
 assert.deepEqual(sortCredentials(input,'name-asc').map(c=>c.id),['alphabetic','senior','important']);
 assert.equal(matrixLevels('reference')[0],'Expert');
});

test('new entries keep presale, beta, missing prices and package requirements explicit',()=>{
 const get=id=>catalog.certifications.find(c=>c.source_id===id);
 for(const id of ['ggrcl','gaipt']){assert.equal(get(id).availability,'presale');assert.equal(priceCents(get(id),true),null);}
 assert.equal(get('caipm').availability,'beta');assert.equal(priceCents(get('caipm'),true),null);
 assert.match(get('caipm').price.note,/application fee is not the exam/);
 assert.equal(get('gpyc').price.status,'reference');assert.equal(priceCents(get('gpyc')),null);
 assert.equal(priceCents(get('pmpa')),24900);assert.match(get('pmpa').facts.format.value,/Practical/);
 assert.equal(get('eais').price.incomplete,true);assert.equal(get('eeda').price.incomplete,true);
 assert.equal(get('gced').price.status,'verified');
});

test('Audit & Assurance is populated with issuer-supported audit qualifications and clear legacy status',()=>{
 const ids=['cisa','certmap-aaia','certmap-pecb-27001-la','certmap-grca','certmap-iia-cia','certmap-ctpra','certmap-gccc','certmap-gsna','certmap-ccak'];
 const actual=catalog.certifications.filter(c=>c.roadmap_categories.includes('assessment')&&c.roadmap_subcategories.assessment==='general');
 assert.deepEqual(actual.map(c=>c.id).sort(),ids.sort());
 assert.equal(actual.filter(c=>c.availability==='active').length,7);
 assert.equal(actual.filter(c=>c.availability==='retired').length,2);
 assert.equal(catalog.certifications.find(c=>c.id==='cism').roadmap_categories[0],'grc');
 for(const cert of actual){assert.ok(cert.classification_review.source_url);assert.ok(cert.domains.includes('grc'));}
});

test('every status filter matches exactly and AI discovery preserves primary placements',async()=>{
 const source=await readFile(new URL('../certifications.js',import.meta.url),'utf8');
 const controls=Object.fromEntries(['search','domain','focus','provider','level','availability'].map(id=>['#'+id,{value:id==='availability'?'all':''}]));
 const context=vm.createContext({$:id=>controls[id]});
 for(const name of ['matches','availabilityLabel']){
  const start=source.indexOf('function '+name+'('),end=source.indexOf('\nfunction ',start+1);
  vm.runInContext(source.slice(start,end),context);
 }
 const statuses=new Set(catalog.certifications.map(c=>c.availability));
 const html=await readFile(new URL('../certifications.html',import.meta.url),'utf8');
 for(const status of statuses){
  assert.ok(html.includes('value="'+status+'"'),status);
  controls['#availability'].value=status;
  assert.deepEqual(catalog.certifications.filter(context.matches).map(c=>c.id),catalog.certifications.filter(c=>c.availability===status).map(c=>c.id));
  if(status!=='active')assert.notEqual(context.availabilityLabel({availability:status}),'Current catalog');
 }
 assert.notEqual(context.availabilityLabel({availability:'unexpected'}),'Current catalog');
 controls['#availability'].value='all';assert.equal(catalog.certifications.filter(context.matches).length,499);
 controls['#focus'].value='ai:general';
 assert.ok(catalog.certifications.filter(context.matches).some(c=>c.id==='certmap-aaia'));
 assert.ok(catalog.certifications.filter(context.matches).some(c=>c.id==='certmap-coasp'));
 assert.deepEqual(catalog.certifications.find(c=>c.id==='certmap-aaia').roadmap_categories,['assessment']);
 assert.ok(catalog.certifications.filter(context.matches).length>catalog.certifications.filter(c=>c.roadmap_categories.includes('ai')).length);
});

test('mixed budgets include available legacy exams and free credentials while excluding unavailable prices',()=>{
 const legacy=catalog.certifications.find(c=>c.id==='certmap-splunk-esa');
 const chosen=[legacy,c('free',0),c('unknown',null),{...c('upcoming',500),availability:'scheduled'},{...c('retired',500),availability:'retired'}];
 const usd=summarizeBudget(chosen,chosen.map(c=>c.id),'USD');
 const sar=summarizeBudget(chosen,chosen.map(c=>c.id),'SAR');
 assert.equal(usd.totalCents,13000);assert.equal(usd.priced,2);assert.equal(usd.unknown,3);
 assert.equal(sar.totalCents,48750);
 assert.equal(priceCents({...legacy,exam_available:false}),null);
 assert.equal(priceCents({...legacy,availability:'retired'}),null);
});

test('audit fixes preserve source evidence and remove broken placeholders and misleading facts',()=>{
 const get=id=>catalog.certifications.find(c=>c.id==='certmap-'+id);
 assert.match(get('cdp-devsecops').facts.duration.value,/6 hours/);
 assert.equal(get('c-adpenx').facts.duration.value,'7 hours');
 assert.match(get('coasp').facts.format.value,/performance-based/);
 assert.equal(get('coasp').facts.duration.value,'6 hours');
 for(const c of catalog.certifications){
  for(const key of ['image','provider_image'])assert.ok(!c[key]?.url?.startsWith('data:'),c.id);
  if(c.price.billing==='variable')assert.equal(c.price.usd,null,c.id);
  for(const f of Object.values(c.facts))if(f.provenance==='catalog_summary')assert.match(f.note,/confirm current details/i,c.id);
 }
 assert.equal(get('arcx-cti').facts.duration,undefined,'video duration is not exam time');
 assert.equal(get('arcx-cti').facts.renewal,undefined,'lifetime course access is not credential validity');
 assert.equal(get('cert-f').facts.duration,undefined,'course duration is not exam time');
 assert.equal(catalog.certifications.filter(c=>c.source==='issuer').length,6);
 const upcoming=catalog.certifications.find(c=>c.id==='pdevsecops-caase');
 assert.equal(upcoming.availability,'scheduled');assert.equal(priceCents(upcoming,true),null);
});
