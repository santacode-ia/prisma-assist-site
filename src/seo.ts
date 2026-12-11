/** Endereço canônico do site. Todas as URLs do sitemap e das tags canonical partem daqui. */
export const SITE_URL = 'https://prismaassist.com';
export const SITE_NAME = 'PRISMA ASSIST';
export const DEFAULT_IMAGE = '/prisma-assist-logo.png';

export type Head = {
  title:string;
  description:string;
  path:string;
  type?:'website'|'article';
  published?:string;
  modified?:string;
  jsonLd?:Record<string,unknown>[];
};

export const organization = {
  '@type':'Organization',
  name:SITE_NAME,
  url:SITE_URL,
  logo:`${SITE_URL}${DEFAULT_IMAGE}`,
};

export function breadcrumbs(items:{name:string;path:string}[]){
  return {
    '@context':'https://schema.org',
    '@type':'BreadcrumbList',
    itemListElement:items.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.name,item:`${SITE_URL}${item.path==='/'?'':item.path}`})),
  };
}

/** Metadados das páginas institucionais (renderizadas no navegador). */
export const staticHeads:Record<string,Head> = {
  '/':{path:'/',title:'PRISMA ASSIST — Inteligência aplicada ao atendimento',description:'PRISMA ASSIST: conversas centralizadas, automação e inteligência artificial com supervisão humana.',jsonLd:[{'@context':'https://schema.org',...organization}]},
  '/solucoes':{path:'/solucoes',title:'Soluções — PRISMA ASSIST',description:'Atendimento centralizado, automação inteligente, agentes de IA e controle humano: conheça as soluções da PRISMA ASSIST para o atendimento da sua empresa.'},
  '/contato':{path:'/contato',title:'Contato — PRISMA ASSIST',description:'Fale com a PRISMA ASSIST e descubra como organizar conversas, estruturar fluxos e usar IA no atendimento da sua empresa.'},
  '/empresa':{path:'/empresa',title:'Empresa — PRISMA ASSIST',description:'Conheça a visão da PRISMA ASSIST: tecnologia aplicada com simplicidade, clareza e supervisão humana no atendimento ao cliente.'},
  '/testar':{path:'/testar',title:'Demonstração com IA — PRISMA ASSIST',description:'Experimente uma conversa de atendimento com inteligência artificial na demonstração da PRISMA ASSIST.'},
};
