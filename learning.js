'use strict';
const search=document.querySelector('#learning-search'),root=document.querySelector('#learning-content'),navigation=document.querySelector('#learning-nav');
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
let sections=[];
const links={'Computer & network foundations':[['Browse foundations','resources.html'],['Systems & Infrastructure','index.html?domain=systems']], 'Security principles':[['Explore resources','resources.html']], 'Defense & investigation':[['Defense & Response','index.html?domain=defense'],['Defense resources','resources.html?domain=defense']], 'Build & automate':[['Security Engineering','index.html?domain=engineering'],['Related resources','resources.html?domain=engineering']], 'Explore & practice':[['Explore domains','index.html'],['Explore resources','resources.html'],['Explore certifications','certifications.html']]};
function render(){
 const q=search.value.trim().toLowerCase();let count=0;root.replaceChildren();navigation.replaceChildren();
 sections.forEach((section,index)=>{
  const titleMatch=(section.title+' '+section.description).toLowerCase().includes(q);
  const groups=section.groups.map(group=>({title:group.title,topics:titleMatch||group.title.toLowerCase().includes(q)?group.topics:group.topics.filter(t=>t.toLowerCase().includes(q))})).filter(group=>group.topics.length);
  if(!groups.length)return;count+=groups.reduce((n,g)=>n+g.topics.length,0);
  const nav=make('a','',section.title);nav.href='#section-'+index;navigation.append(nav);
  const block=make('section','learning-section');block.id='section-'+index;
  const head=make('div','learning-section-head');head.append(make('h2','',section.title),make('p','',section.description));block.append(head);
  const grid=make('div','learning-groups');
  groups.forEach(group=>{const details=make('details','learning-group');details.open=true;const summary=make('summary','',group.title);summary.append(make('span','group-count',String(group.topics.length)));details.append(summary);const ul=make('ul','topic-list');group.topics.forEach(topic=>ul.append(make('li','',topic)));details.append(ul);grid.append(details);});
  block.append(grid);const related=make('div','learning-related');(links[section.title]||[]).forEach(([label,href])=>{const a=make('a','',label);a.href=href;related.append(a);});block.append(related);root.append(block);
 });
 document.querySelector('#learning-count').textContent=`${count} ${count===1?'topic':'topics'}`;document.querySelector('#learning-empty').hidden=count!==0;
}
search.addEventListener('input',render);
fetch('learning.json').then(r=>{if(!r.ok)throw Error('Unable to load roadmap');return r.json();}).then(data=>{sections=data.sections;render();}).catch(()=>{document.querySelector('#learning-count').textContent='Unable to load roadmap data. Start the local server and try again.';});

