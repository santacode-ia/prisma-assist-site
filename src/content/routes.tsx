import type {ComponentType} from 'react';
import {SITE_URL,DEFAULT_IMAGE,organization,breadcrumbs,type Head} from '../seo';
import {segments,segmentBySlug} from './segments';
import {posts} from './posts';
import {BlogIndexPage,BlogPostPage,SegmentPage} from './pages';

export type ContentRoute = {Page:ComponentType;head:Head};

export const isContentPath = (path:string) => path==='/blog'||path.startsWith('/blog/')||path.startsWith('/para/');

/** Todas as páginas de conteúdo: viram HTML estático no build e entram no sitemap. */
export function contentPaths(){
  return ['/blog',...segments.map(segment=>`/para/${segment.slug}`),...posts.map(post=>`/blog/${post.slug}`)];
}

export function resolveContentRoute(path:string):ContentRoute|null{
  if (path==='/blog') return {Page:BlogIndexPage,head:{
    path,title:'Blog — PRISMA ASSIST',
    description:'Guias práticos sobre atendimento por WhatsApp, automação e inteligência artificial para escritórios, clínicas, imobiliárias e corretoras.',
    jsonLd:[{'@context':'https://schema.org','@type':'Blog',name:'Blog da PRISMA ASSIST',url:`${SITE_URL}/blog`,publisher:organization},breadcrumbs([{name:'Início',path:'/'},{name:'Blog',path:'/blog'}])],
  }};

  const segmentMatch = /^\/para\/([^/]+)$/.exec(path);
  const segment = segmentMatch&&segmentBySlug(segmentMatch[1]);
  if (segment) return {Page:()=><SegmentPage segment={segment}/>,head:{
    path,title:`${segment.seoTitle} | PRISMA ASSIST`,description:segment.description,
    jsonLd:[
      {'@context':'https://schema.org','@type':'WebPage',name:segment.seoTitle,description:segment.description,url:`${SITE_URL}${path}`,publisher:organization},
      {'@context':'https://schema.org','@type':'FAQPage',mainEntity:segment.faq.map(item=>({'@type':'Question',name:item.question,acceptedAnswer:{'@type':'Answer',text:item.answer}}))},
      breadcrumbs([{name:'Início',path:'/'},{name:`Para ${segment.name.toLowerCase()}`,path}]),
    ],
  }};

  const postMatch = /^\/blog\/([^/]+)$/.exec(path);
  const post = postMatch&&posts.find(item=>item.slug===postMatch[1]);
  if (post) return {Page:()=><BlogPostPage post={post}/>,head:{
    path,title:`${post.title} | PRISMA ASSIST`,description:post.description,type:'article',published:post.date,modified:post.updated??post.date,
    jsonLd:[
      {'@context':'https://schema.org','@type':'BlogPosting',headline:post.title,description:post.description,datePublished:post.date,dateModified:post.updated??post.date,
        mainEntityOfPage:`${SITE_URL}${path}`,image:`${SITE_URL}${DEFAULT_IMAGE}`,author:organization,publisher:organization,inLanguage:'pt-BR'},
      breadcrumbs([{name:'Início',path:'/'},{name:'Blog',path:'/blog'},{name:post.title,path}]),
    ],
  }};

  return null;
}
