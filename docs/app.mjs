import {categories,tools,links,filterCatalog} from './catalog.mjs';
const by = id => document.getElementById(id);
const create = (tag,cls,text) => {const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};
const anchor = (label,url,cls) => {const a=create('a',cls,label);a.href=url;return a;};
let category='All';
const allCategories=['All',...categories];
by('tool-count').textContent=String(tools.length);
by('category-count').textContent=String(categories.length);
const buttons=allCategories.map(name=>{
  const button=create('button','filter',name==='All'?'All tools':name);
  button.type='button';
  button.setAttribute('aria-pressed',String(name===category));
  button.addEventListener('click',()=>{category=name;for(const [i,b] of buttons.entries())b.setAttribute('aria-pressed',String(allCategories[i]===category));render();});
  return button;
});
by('filters').replaceChildren(...buttons);
function card(tool) {
  const destinations=links(tool);
  const item=create('article','tool');
  const top=create('div','tool-top');
  const mark=create('span','tool-mark',tool.mark);mark.setAttribute('aria-hidden','true');
  top.append(mark,create('span',tool.mode==='Browser'?'mode browser':'mode local',tool.mode));
  const details=create('div','tool-details');
  details.append(create('p','category',tool.category),create('h3','',tool.name),create('p','description',tool.description));
  const tags=create('div','tags');tags.append(...tool.tags.map(tag=>create('span','tag',tag)));
  const actions=create('div','tool-actions');
  actions.append(anchor(tool.mode==='Browser'?'Open tool ↗':'View demo ↗',destinations.live,'open'),anchor('Source code ↗',destinations.source,'source'));
  item.append(top,details,tags,actions);
  return item;
}
function render(){
  const visible=filterCatalog(by('query').value,category,by('mode').value);
  by('status').textContent=visible.length+' of '+tools.length+' tools';
  if(visible.length){by('grid').replaceChildren(...visible.map(card));}
  else {const empty=create('div','empty','No tools match these filters.');const reset=create('button','filter','Clear filters');reset.type='button';reset.addEventListener('click',()=>{by('query').value='';by('mode').value='All';buttons[0].click();by('query').focus();});empty.append(reset);by('grid').replaceChildren(empty);}
}
by('query').addEventListener('input',render);
by('mode').addEventListener('change',render);
render();
