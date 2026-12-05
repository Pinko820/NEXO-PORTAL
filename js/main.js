import { projects } from './projects.js';

const $ = (selector) => document.querySelector(selector);
const make = (tag, className, text) => { const node=document.createElement(tag); if(className)node.className=className; if(text!==undefined)node.textContent=text; return node; };

function projectCard(project) {
  const article=make('article','project-card');
  const visual=make('div',`project-visual theme-${project.theme}`);
  visual.append(make('span','project-symbol',project.icon),make('span','visual-label',project.category.toUpperCase()));
  const content=make('div','project-content');
  const top=make('div','card-top');top.append(make('span','category',project.category),make('span','status',project.status));
  content.append(top,make('h3','',project.name),make('p','card-description',project.description));
  const tags=make('div','tags');project.tags.forEach(tag=>tags.append(make('span','tag',tag)));content.append(tags);
  const actions=make('div','card-actions');
  if(project.demoUrl){const a=make('a','card-link','Abrir aplicación ↗');a.href=project.demoUrl;a.target='_blank';a.rel='noopener noreferrer';actions.append(a);}else actions.append(make('span','card-unavailable','Enlace próximamente'));
  if(project.repoUrl){const a=make('a','repo-link','Código fuente ↗');a.href=project.repoUrl;a.target='_blank';a.rel='noopener noreferrer';actions.append(a);}
  content.append(actions);article.append(visual,content);return article;
}
function render(container, items){if(!container)return;container.replaceChildren(...items.map(projectCard));}
function initCatalog(){
  const container=$('#all-projects');if(!container)return;
  const filters=$('#project-filters'),search=$('#project-search'),count=$('#project-count'),empty=$('#empty-state');
  const categories=['Todos',...new Set(projects.map(p=>p.category))];let selected='Todos';
  function update(){const term=search.value.trim().toLocaleLowerCase('es');const found=projects.filter(p=>(selected==='Todos'||p.category===selected)&&[p.name,p.description,p.category,...p.tags].some(v=>v.toLocaleLowerCase('es').includes(term)));render(container,found);count.textContent=`${found.length} ${found.length===1?'proyecto encontrado':'proyectos encontrados'}`;empty.hidden=found.length!==0;[...filters.children].forEach(b=>{const active=b.textContent===selected;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});}
  categories.forEach(cat=>{const button=make('button','filter',cat);button.type='button';button.addEventListener('click',()=>{selected=cat;update();});filters.append(button);});
  search.addEventListener('input',update);update();
}
function initMenu(){const button=$('.menu-toggle'),nav=$('#nav');if(!button||!nav)return;button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});}
function init(){document.querySelectorAll('.year').forEach(el=>el.textContent=new Date().getFullYear());initMenu();render($('#featured-projects'),projects.filter(p=>p.featured));initCatalog();}
init();
