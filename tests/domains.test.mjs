import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const data=JSON.parse(await readFile(new URL('../domains.json',import.meta.url)));
const catalog=JSON.parse(await readFile(new URL('../certifications.json',import.meta.url)));
const nodes=[];
for(const realm of data.domains){
 nodes.push(realm);
 const visit=items=>items.forEach(item=>{item.realmId=realm.id;item.parentName=realm.name;nodes.push(item);visit(item.children||[]);});
 visit(realm.specialties);
}
nodes.push(...data.bridges);
test('every domain, specialty, nested specialty and bridge has distinct practical content',()=>{
 assert.equal(nodes.length,53);
 assert.equal(new Set(nodes.map(x=>x.description)).size,nodes.length);
 for(const node of nodes){
  assert.ok(node.description.length>140,node.id);
  assert.ok(node.work.length>=2,node.id);assert.ok(node.tools.length>=1,node.id);
  for(const tool of node.tools){assert.equal(new URL(tool.url).protocol,'https:');assert.ok(tool.name);assert.ok(tool.purpose.length>15);}
  if(node.certification_focus){
   const [cat,sub]=node.certification_focus.split(':');
   assert.ok(catalog.roadmap_categories.find(c=>c.id===cat)?.subcategories.some(s=>s.id===sub),node.id);
  }
 }
});
test('all 53 detail panels render practical content and working navigation without a repeated tree',async()=>{
 class Element{
  constructor(tag,cls,text){this.tagName=tag;this.className=cls;this.textContent=text||'';this.children=[];this.style={setProperty(){}};}
  append(...items){this.children.push(...items);}replaceChildren(){this.children=[];}setAttribute(){}focus(){}addEventListener(){}
 }
 const content=new Element('div'),drawer={hidden:true},main={},close={focus(){}},backdrop={hidden:true};
 const source=await readFile(new URL('../script.js',import.meta.url),'utf8');
 const start=source.indexOf('function openDetails('),end=source.indexOf('\nfunction closeDetails',start);
 const context=vm.createContext({URL,data,drawer,backdrop,previousFocus:null,
 document:{activeElement:close,body:{style:{}}},el:(...args)=>new Element(...args),
 $:s=>s==='#detail-content'?content:s==='main'?main:close});
 vm.runInContext(source.slice(start,end),context);
 const flatten=root=>[root,...(root.children||[]).filter(x=>typeof x==='object').flatMap(flatten)];
 for(const node of nodes){
  assert.doesNotThrow(()=>context.openDetails(node,'#aaa'),node.id);
  const all=flatten(content),text=all.map(x=>x.textContent).join(' ');
  assert.ok(text.includes(node.description),node.id);assert.match(text,/Typical work/);assert.match(text,/Tools in practice/);
  assert.ok(!all.some(x=>x.className==='tree'),node.id);
  const links=all.find(x=>x.className==='domain-detail-links').children;
  assert.deepEqual(links.map(x=>x.textContent),['Resources','Certifications']);
  for(const link of links){
   const url=new URL(link.href,'https://example.test/');
   assert.equal(url.origin,'https://example.test');
   if(url.searchParams.has('domain'))assert.ok(data.domains.some(d=>d.id===url.searchParams.get('domain')));
  }
  if(node.certification_focus)assert.equal(new URL(links[1].href,'https://example.test/').searchParams.get('focus'),node.certification_focus);
 }
});
