import React,{type ComponentType} from 'react';
import {createRoot} from 'react-dom/client';
import Institutional from './Institutional';
import Testar from './Testar';
import {SolutionsPage,ContactPage,CompanyPage,NotFoundPage} from './InstitutionalPages';
import {staticHeads} from './seo';
import {currentPath} from './location';
import './site.css';
import './editorial-stack.css';
import './viewport-pages.css';
import './content.css';
const pages:Record<string,ComponentType> = {
  '/':Institutional,
  '/solucoes':SolutionsPage,
  '/contato':ContactPage,
  '/empresa':CompanyPage,
  '/testar':Testar,
};
const path=currentPath();
const mount=(Page:ComponentType,title:string)=>{
  document.title=title;
  createRoot(document.getElementById('root')!).render(<React.StrictMode><Page/></React.StrictMode>);
};
const notFound=()=>mount(NotFoundPage,'Página não encontrada — PRISMA ASSIST');
// Blog and segment pages load in their own chunk, so the homepage bundle does not grow with each post.
if (path==='/blog'||path.startsWith('/blog/')||path.startsWith('/para/')) {
  import('./content/routes').then(({resolveContentRoute})=>{
    const route=resolveContentRoute(path);
    if (route) mount(route.Page,route.head.title); else notFound();
  });
} else if (pages[path]) mount(pages[path],staticHeads[path].title);
else notFound();
