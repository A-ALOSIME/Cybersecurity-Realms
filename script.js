'use strict';
const $ = (selector) => document.querySelector(selector);
const status = $('#status'), list = $('#list-view'), map = $('#map-view'), drawer = $('#details'), backdrop = $('#backdrop');
let data, previousFocus;
const icons = {
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
 shield:'<path d="M12 2 4 5v6c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V5z"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M19.1 4.9l-1.5 1.5M6.4 17.6l-1.5 1.5"/><circle cx="12" cy="12" r="7.5"/>',
 scale:'<path d="M12 3v17M5 7h14M12 3l-2 4m2-4 2 4M5 7l-3 7h6L5 7Zm14 0-3 7h6l-3-7ZM8 21h8"/>',
 server:'<rect x="3" y="4" width="18" height="7" rx="1"/><rect x="3" y="13" width="18" height="7" rx="1"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h7M11 16.5h7"/>'
};
function el(tag, className, text) { const element = document.createElement(tag); if (className) element.className = className; if (text != null) element.textContent = text; return element; }
function tree(items, color, clickable = false) {
 const ul = el('ul','tree'); ul.style.setProperty('--color',color);
 for (const item of items) { const li = el('li'); if(clickable) { const b=el('button','specialty-button',item.name); b.type='button'; b.addEventListener('click',()=>openDetails(item, color)); li.append(b); } else li.append(document.createTextNode(item.name)); if(item.children?.length) li.append(tree(item.children,color,clickable)); ul.append(li); } return ul;
}
function openDetails(item, color) {
 if (drawer.hidden) previousFocus = document.activeElement;
 const content=$('#detail-content'); content.replaceChildren(); content.style.setProperty('--color',color || '#B7A2E8');
 if (item.parentName) content.append(el('p','domain-detail-context',item.parentName));
 const title=el('h2','',item.name); title.id='detail-title'; content.append(title);
 content.append(el('p','domain-description',item.description));
 const links=el('nav','domain-detail-links'); links.setAttribute('aria-label','Related learning');
 const resources=el('a','','Resources'),certifications=el('a','','Certifications');
 const realm=item.realmId || (item.specialties ? item.id : null);
 resources.href='resources.html'+(realm?'?domain='+encodeURIComponent(realm):'');
 certifications.href='certifications.html'+(item.certification_focus?'?focus='+encodeURIComponent(item.certification_focus):realm?'?domain='+encodeURIComponent(realm):'');
 links.append(resources,certifications);content.append(links);
 if(item.work?.length){
  const section=el('section','domain-detail-section'),heading=el('h3','','Typical work'),items=el('ul','domain-work');
  for(const task of item.work) items.append(el('li','',task));
  section.append(heading,items);content.append(section);
 }
 if(item.tools?.length){
  const section=el('section','domain-detail-section'),heading=el('h3','','Tools in practice'),items=el('ul','domain-tools');
  for(const tool of item.tools){
   const row=el('li'),link=el('a','',tool.name);
   let url;try{url=new URL(tool.url);}catch{continue;}if(!/^https?:$/.test(url.protocol))continue;
   link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',`${tool.name} documentation (opens in a new tab)`);
   row.append(link,el('p','',tool.purpose));items.append(row);
  }
  section.append(heading,items);content.append(section);
 }
 if(item.id==='offensive'||item.id==='defense'){ const note=el('p','drawer-bridge'); note.append('Connected through '); const b=el('button','','Purple Teaming'); b.type='button'; b.addEventListener('click',()=>openDetails(data.bridges[0], '#B7A2E8')); note.append(b); content.append(note); }
 if(item.connects){content.append(el('h3','','CONNECTS')); for(const id of item.connects){const d=data.domains.find(x=>x.id===id); if(d){const p=el('p','drawer-bridge');const b=el('button','',d.name);b.style.color=d.color;b.addEventListener('click',()=>openDetails(d,d.color));p.append(b);content.append(p);}}}
 $('main').inert=true;backdrop.hidden=false;drawer.hidden=false;document.body.style.overflow='hidden';$('#close-details').focus();
}
function closeDetails(){$('main').inert=false;drawer.hidden=true;backdrop.hidden=true;document.body.style.overflow='';if(previousFocus)previousFocus.focus();}
$('#close-details').addEventListener('click',closeDetails);backdrop.addEventListener('click',closeDetails);
document.addEventListener('keydown',event=>{if(drawer.hidden)return;if(event.key==='Escape')closeDetails(); if(event.key==='Tab'){const controls=[...drawer.querySelectorAll('button:not([disabled]),a[href]')];if(!controls.length)return;const first=controls[0],last=controls[controls.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}});
function renderList(){
 list.replaceChildren();
 const pair=el('div','domain-pair');
 data.domains.forEach(domain=>{
   const section=el('section','domain-card'); section.style.setProperty('--color',domain.color);
   const button=el('button','domain-title'); button.type='button';
   button.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[domain.icon] || ''}</svg>`;
   button.append(document.createTextNode(domain.name)); button.addEventListener('click',()=>openDetails(domain,domain.color));
   section.append(button,tree(domain.specialties,domain.color,true));
   if(domain.id==='offensive'||domain.id==='defense')pair.append(section);
   else list.append(section);
 });
 const bridge=el('div','bridge-note'), bridgeButton=el('button','','Purple Teaming');
 bridgeButton.type='button'; bridgeButton.addEventListener('click',()=>openDetails(data.bridges[0],'#B7A2E8'));
 bridge.append(bridgeButton);pair.append(bridge);
 list.prepend(pair);
}
function renderGraph(){
 const svg=$('#graph'), ns='http://www.w3.org/2000/svg';
 const node=(tag,attrs={},text)=>{const n=document.createElementNS(ns,tag);for(const [key,value]of Object.entries(attrs))n.setAttribute(key,value);if(text!=null)n.textContent=text;return n;};
 const wrap=(text,limit=38)=>{const lines=[''];for(const word of text.split(' ')){const last=lines.length-1;if(lines[last]&&lines[last].length+word.length>limit)lines.push(word);else lines[last]+=(lines[last]?' ':'')+word;}return lines;};
 const activate=(group,item,color)=>{group.setAttribute('role','button');group.setAttribute('tabindex','0');group.setAttribute('aria-label',`Explore ${item.name}`);group.addEventListener('click',()=>openDetails(item,color));group.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openDetails(item,color);}});};
 const leftIds=['offensive','defense','systems'];
 const sides=[data.domains.filter(d=>leftIds.includes(d.id)),data.domains.filter(d=>!leftIds.includes(d.id))];
 const groups=sides.map(domains=>domains.map(domain=>{
  let y=0;const entries=[];
  const add=(item,depth)=>{const lines=wrap(item.name),height=Math.max(42,lines.length*24+14);entries.push({item,depth,lines,y:y+height/2,height});y+=height;for(const child of item.children||[])add(child,depth+1);};
  for(const item of domain.specialties)add(item,0);
  return {domain,entries,height:y};
 }));
 const gap=90,height=Math.max(...groups.map(side=>side.reduce((n,g)=>n+g.height,0)+gap*(side.length-1)))+100,width=2460,center=height/2;
 svg.replaceChildren();svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
 const paths=node('g',{'class':'mindmap-links'}),nodes=node('g');svg.append(paths,nodes);
 const path=(x1,y1,x2,y2,color,extra='')=>paths.append(node('path',{d:`M${x1},${y1} C${(x1+x2)/2},${y1} ${(x1+x2)/2},${y2} ${x2},${y2}`,stroke:color,'class':extra}));
 const root=node('g',{'class':'mindmap-root',transform:`translate(1110,${center-38})`});root.append(node('rect',{width:240,height:76,rx:5}),node('text',{x:120,y:32,'text-anchor':'middle'},'Cybersecurity'),node('text',{x:120,y:57,'text-anchor':'middle','class':'mindmap-root-caption'},'Five connected realms'));nodes.append(root);
 const locations=new Map();
 groups.forEach((side,sideIndex)=>{
  const total=side.reduce((n,g)=>n+g.height,0)+gap*(side.length-1);let top=(height-total)/2;
  for(const {domain,entries,height:groupHeight}of side){
   const y=top+groupHeight/2,left=sideIndex===0,domainX=left?650:1520,leafX=left?30:1950,leafEdge=left?530:1930;
   locations.set(domain.id,{x:domainX+150,y});
   if(domain.id==='offensive') paths.append(node('path',{d:`M1110,${center} C1110,${y} 1110,${y} ${domainX+300},${y}`,stroke:domain.color,'class':'mindmap-trunk'}));
   else path(left?1110:1350,center,left?domainX+300:domainX,y,domain.color,'mindmap-trunk');
   const group=node('g',{'class':'map-node mindmap-domain',transform:`translate(${domainX},${y-30})`});activate(group,domain,domain.color);
   group.append(node('rect',{width:300,height:60,rx:4,stroke:domain.color}));
   const titleLines=wrap(domain.name,24);titleLines.forEach((line,i)=>group.append(node('text',{x:150,y:titleLines.length>1?25+i*23:37,'text-anchor':'middle',fill:domain.color},line)));nodes.append(group);
   for(const entry of entries){
    const ey=top+entry.y;path(left?domainX:domainX+300,y,leafEdge,ey,domain.color);
    const leaf=node('g',{'class':`map-node mindmap-leaf${entry.depth?' is-child':''}`,transform:`translate(${leafX},${ey-entry.height/2})`});activate(leaf,entry.item,domain.color);
    leaf.append(node('rect',{width:480,height:entry.height-4,rx:2}));
    entry.lines.forEach((line,i)=>leaf.append(node('text',{x:entry.depth?24:8,y:entry.height/2-(entry.lines.length-1)*12+6+i*24},line)));
    leaf.append(node('circle',{cx:left?500:-20,cy:entry.height/2,r:entry.depth?2:3,fill:domain.color}));nodes.append(leaf);
   }
   top+=groupHeight+gap;
  }
 });
 const a=locations.get('offensive'),b=locations.get('defense');
 if(a&&b){
  const x=985,y=(a.y+b.y)/2;
  paths.append(node('path',{d:`M${a.x+150},${a.y+20} H${x} V${b.y-20} H${b.x+150}`,stroke:'#B7A2E8','class':'mindmap-bridge'}));
  const bridge=node('g',{'class':'map-node mindmap-purple',transform:`translate(${x},${y})`});activate(bridge,data.bridges[0],'#B7A2E8');bridge.append(node('rect',{x:-85,y:-18,width:170,height:36,rx:4}),node('text',{'text-anchor':'middle',y:6},'Purple Teaming'));nodes.append(bridge);
 }
}
function setActive(view){
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
 map.hidden=view!=='map';list.hidden=view!=='list';
 const url=new URL(location.href);url.searchParams.set('view',view);history.replaceState(null,'',url);
}
document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>setActive(button.dataset.view)));
fetch('domains.json?v=20261130-assurance1').then(response=>{if(!response.ok)throw Error('Unable to load domains.json');return response.json();}).then(json=>{data=json;const nodes=new Map();data.domains.forEach(d=>{nodes.set(d.id,{item:d,color:d.color});function mark(items){items.forEach(i=>{i.parentName=d.name;i.realmId=d.id;nodes.set(i.id,{item:i,color:d.color});mark(i.children||[]);});}mark(d.specialties);});data.bridges.forEach(item=>nodes.set(item.id,{item,color:'#B7A2E8'}));status.textContent='';renderList();renderGraph();setActive(new URLSearchParams(location.search).get('view')==='map'?'map':'list');const target=nodes.get(new URLSearchParams(location.search).get('domain'));if(target)openDetails(target.item,target.color);}).catch(()=>{status.textContent='Unable to load domains.json. Refresh the page to try again.';});
