import React from 'react';
import {createRoot} from 'react-dom/client';
import Institutional from './Institutional';
import Testar from './Testar';
import {SolutionsPage,ContactPage,CompanyPage,NotFoundPage} from './InstitutionalPages';
import './site.css';
import './editorial-stack.css';
import './viewport-pages.css';
const routes = {
  '/':{Page:Institutional,title:'PRISMA ASSIST — Inteligência aplicada ao atendimento'},
  '/solucoes':{Page:SolutionsPage,title:'Soluções — PRISMA ASSIST'},
  '/contato':{Page:ContactPage,title:'Contato — PRISMA ASSIST'},
  '/empresa':{Page:CompanyPage,title:'Empresa — PRISMA ASSIST'},
  '/testar':{Page:Testar,title:'Demonstração com IA — PRISMA ASSIST'},
};
const path=window.location.pathname.replace(/\/$/,'')||'/';
const route=routes[path as keyof typeof routes];
const Page=route?.Page??NotFoundPage;
document.title=route?.title??'Página não encontrada — PRISMA ASSIST';
createRoot(document.getElementById('root')!).render(<React.StrictMode><Page/></React.StrictMode>);
