import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {convertCents, priceCents, summarizeBudget, restorePreferences} from '../cert-model.js';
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
 assert.deepEqual(restorePreferences('oops'),{currency:'USD',selected:[],includeEstimates:false});
 assert.deepEqual(restorePreferences('{"currency":"EUR","selected":["a","a",7],"includeEstimates":true}'),{currency:'USD',selected:['a'],includeEstimates:true});
});
test('every catalog record has a valid unique position and field provenance',()=>{
 assert.equal(new Set(catalog.roadmap_categories.map(x=>x.id)).size,catalog.roadmap_categories.length);
 assert.equal(catalog.roadmap_categories.reduce((n,c)=>n+c.subcategories.length,0),20);
 const all=catalog.certifications;
 assert.equal(all.length,478);assert.equal(new Set(all.map(c=>c.id)).size,478);
 for(const c of all){
  assert.ok(c.url.startsWith('https://'));
  assert.ok(c.audit.checked_at);assert.ok(c.price.status);
  for(const id of c.roadmap_categories){
   const cat=catalog.roadmap_categories.find(x=>x.id===id);assert.ok(cat);
   assert.ok(cat.subcategories.some(x=>x.id===c.roadmap_subcategories[id]));
  }
  if(c.price.status==='verified'){assert.ok(c.price.source_url);assert.ok(c.price.checked_at);}
  for(const f of Object.values(c.facts)){assert.ok(f.source_url);assert.ok(f.checked_at);}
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
