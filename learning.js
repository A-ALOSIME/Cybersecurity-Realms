'use strict';
const search=document.querySelector('#learning-search'),root=document.querySelector('#learning-content');
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
let roadmaps={},active='cyber',progress={};
try {const saved=JSON.parse(localStorage.getItem('realms-learning-progress')||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))progress=saved;}catch(_){}
function save(){try{localStorage.setItem('realms-learning-progress',JSON.stringify(progress));}catch(_){}}
const related={cyber:[['Cybersecurity domains','index.html'],['Learning resources','resources.html'],['Certifications','certifications.html']],python:[['Python resources','https://docs.python.org/3/tutorial/'],['Learning resources','resources.html']]};
function updateMatches(){
 const q=search.value.trim().toLowerCase();let count=0;
 root.querySelectorAll('.map-topic').forEach(node=>{const matched=!q||node.dataset.name.includes(q);node.classList.toggle('is-dimmed',!matched);node.classList.toggle('is-match',!!q&&matched);if(matched)count++;});
 document.querySelector('#learning-count').textContent=q?`${count} matching ${count===1?'topic':'topics'}`:`${count} topics`;
 document.querySelector('#learning-empty').hidden=!q||count>0;
}
function render(){
 root.replaceChildren();const data=roadmaps[active];if(!data)return;
 root.dataset.active=active;const spine=make('div','map-spine');const start=make('div','map-start',data.title);spine.append(start);
 data.sections.forEach((section,sectionIndex)=>{
  const stage=make('section','map-stage');const stageHeading=make('h2','stage-heading',section.title);stage.append(stageHeading);
  const desc=make('p','stage-description',section.description);stage.append(desc);
  const branches=make('div','map-branches');branches.dataset.count=String(section.groups.length);
  section.groups.forEach((group,groupIndex)=>{
   const branch=make('div','map-branch');branch.append(make('h3','branch-heading',group.title));
   const topicList=make('ul','map-topic-list');
   group.topics.forEach((topic,topicIndex)=>{
    const key=`${active}:${section.title}:${group.title}:${topic}`,li=make('li','map-topic');li.dataset.name=topic.toLowerCase();
    const label=make('label','topic-label'),input=document.createElement('input');input.type='checkbox';input.checked=!!progress[key];input.addEventListener('change',()=>{if(input.checked)progress[key]=true;else delete progress[key];save();});
    const text=make('span','topic-text',topic);label.append(input,text);li.append(label);topicList.append(li);
   });
   branch.append(topicList);branches.append(branch);
  });stage.append(branches);spine.append(stage);
 });
 const end=make('div','map-end');end.append(make('p','',active==='cyber'?'Explore your direction':'Continue learning'));const r=make('div','map-related');related[active].forEach(([label,href])=>{const a=make('a','',label);a.href=href;if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer';}r.append(a);});end.append(r);spine.append(end);root.append(spine);updateMatches();
}
document.querySelectorAll('[data-map]').forEach(button=>button.addEventListener('click',()=>{active=button.dataset.map;document.querySelectorAll('[data-map]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));search.value='';render();}));
search.addEventListener('input',updateMatches);
fetch('learning.json').then(r=>{if(!r.ok)throw Error('Unable to load roadmap');return r.json();}).then(data=>{roadmaps=data.roadmaps;render();}).catch(()=>{document.querySelector('#learning-count').textContent='Unable to load roadmap data. Start the local server and try again.';});

