import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {convertCents, formatMoney, priceCents, summarizeBudget, restorePreferences} from '../cert-model.js';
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
 assert.equal(catalog.roadmap_categories.reduce((n,c)=>n+c.subcategories.length,0),20);
 const all=catalog.certifications;
 assert.equal(all.length,478);assert.equal(new Set(all.map(c=>c.id)).size,478);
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
 assert.equal(practical.length,20);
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

test('all 478 credential detail bodies render without missing-data exceptions',async()=>{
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
