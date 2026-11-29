'use strict';
const search=document.querySelector('#learning-search'),root=document.querySelector('#learning-content');
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
let roadmaps={},active='cyber',progress={},resizeObserver;
try{const saved=JSON.parse(localStorage.getItem('realms-learning-progress')||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))progress=saved;}catch(_){}
function save(){try{localStorage.setItem('realms-learning-progress',JSON.stringify(progress));}catch(_){}}
const related={cyber:[['Cybersecurity domains','index.html'],['Learning resources','resources.html'],['Certifications','certifications.html']],python:[['Python resources','https://docs.python.org/3/tutorial/'],['Learning resources','resources.html']]};
function updateMatches(){
 const q=search.value.trim().toLowerCase();let count=0;
 root.querySelectorAll('.map-topic').forEach(node=>{const matched=!q||node.dataset.name.includes(q);node.classList.toggle('is-dimmed',!matched);node.classList.toggle('is-match',!!q&&matched);if(matched)count++;});
 const explored=root.querySelectorAll('.map-topic input:checked').length;
 document.querySelector('#learning-count').textContent=q?`${count} matching ${count===1?'topic':'topics'}`:`${count} topics · ${explored} explored`;
 document.querySelector('#learning-empty').hidden=!q||count>0;
}
function drawConnections(){
 const spine=root.querySelector('.map-spine'),svg=root.querySelector('.map-connectors');if(!spine||!svg)return;
 const box=spine.getBoundingClientRect(),wide=window.matchMedia('(min-width: 801px)').matches;
 svg.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);svg.replaceChildren();
 const rect=el=>{const b=el.getBoundingClientRect();return {l:b.left-box.left,r:b.right-box.left,t:b.top-box.top,b:b.bottom-box.top,cx:(b.left+b.right)/2-box.left,cy:(b.top+b.bottom)/2-box.top};};
 const path=(d,cls)=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);p.setAttribute('class',cls);svg.append(p);};
 const start=rect(spine.querySelector('.map-start')),end=rect(spine.querySelector('.map-end-anchor'));
 if(wide)path(`M ${start.cx} ${start.b} V ${end.t}`,'connector-main');
 else{const x=start.l-20;path(`M ${start.l} ${start.cy} H ${x} V ${end.cy} H ${end.l}`,'connector-main');}
 spine.querySelectorAll('.map-stage').forEach(stage=>{
  const heading=rect(stage.querySelector('.stage-heading'));
  if(!wide){const x=start.l-20;path(`M ${x} ${heading.cy} H ${heading.l}`,'connector-main');}
  stage.querySelectorAll('.map-branch').forEach(branch=>{
   const b=rect(branch),side=branch.dataset.side;
   if(wide){const startX=side==='left'?heading.l:heading.r,endX=side==='left'?b.r:b.l;const elbow=(startX+endX)/2;path(`M ${startX} ${heading.cy} H ${elbow} V ${b.cy} H ${endX}`,'connector-branch');}
   else{const x=start.l-20,endX=b.l;path(`M ${x} ${b.cy} H ${endX}`,'connector-branch');}
  });
 });
}
function render(){
 if(resizeObserver)resizeObserver.disconnect();root.replaceChildren();const data=roadmaps[active];if(!data)return;
 root.dataset.active=active;const spine=make('div','map-spine');
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('map-connectors');svg.setAttribute('aria-hidden','true');spine.append(svg);
 const start=make('div','map-start',data.title);spine.append(start);
 data.sections.forEach(section=>{
  const stage=make('section','map-stage'),intro=make('div','stage-intro');intro.append(make('h2','stage-heading',section.title),make('p','stage-description',section.description));stage.append(intro);
  const left=make('div','branch-side branch-left'),right=make('div','branch-side branch-right');
  section.groups.forEach((group,groupIndex)=>{
   const branch=make('div','map-branch');branch.dataset.side=groupIndex%2===0?'left':'right';branch.append(make('h3','branch-heading',group.title));
   const topicList=make('ul','map-topic-list');
   group.topics.forEach(topic=>{
    const key=`${active}:${section.title}:${group.title}:${topic}`,li=make('li','map-topic');li.dataset.name=topic.toLowerCase();
    const label=make('label','topic-label'),input=document.createElement('input');input.type='checkbox';input.checked=!!progress[key];input.addEventListener('change',()=>{if(input.checked)progress[key]=true;else delete progress[key];save();updateMatches();});
    label.append(input,make('span','topic-text',topic));li.append(label);topicList.append(li);
   });
   branch.append(topicList);(groupIndex%2===0?left:right).append(branch);
  });stage.append(left,right);spine.append(stage);
 });
 const end=make('div','map-end'),anchor=make('p','map-end-anchor',active==='cyber'?'Explore your direction':'Continue learning');end.append(anchor);const r=make('div','map-related');related[active].forEach(([label,href])=>{const a=make('a','',label);a.href=href;if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer';}r.append(a);});end.append(r);spine.append(end);root.append(spine);updateMatches();
 if(typeof ResizeObserver!=='undefined'){resizeObserver=new ResizeObserver(drawConnections);resizeObserver.observe(spine);}requestAnimationFrame(drawConnections);if(document.fonts)document.fonts.ready.then(drawConnections);
}
window.addEventListener('resize',drawConnections);
document.querySelectorAll('[data-map]').forEach(button=>button.addEventListener('click',()=>{active=button.dataset.map;document.querySelectorAll('[data-map]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));search.value='';render();}));
search.addEventListener('input',updateMatches);
fetch('learning.json').then(r=>{if(!r.ok)throw Error('Unable to load roadmap');return r.json();}).then(data=>{roadmaps=data.roadmaps;render();}).catch(()=>{document.querySelector('#learning-count').textContent='Unable to load roadmap data. Start the local server and try again.';});

