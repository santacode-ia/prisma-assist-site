import {segmentBySlug} from './segments';

type PostModule = {meta:Record<string,string>;html:string;words:number};
const modules = import.meta.glob<PostModule>('./blog/*.md',{eager:true});

export type Post = {
  slug:string;
  title:string;
  description:string;
  date:string;
  updated?:string;
  segment?:string;
  html:string;
  readingMinutes:number;
};

export const posts:Post[] = Object.entries(modules).map(([file,{meta,html,words}])=>{
  const slug = /([^/]+)\.md$/.exec(file)![1];
  for (const field of ['title','description','date'])
    if (!meta[field]) throw new Error(`Post "${slug}": falta o campo "${field}" nos metadados.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`Post "${slug}": a data deve estar no formato AAAA-MM-DD.`);
  if (meta.segment && !segmentBySlug(meta.segment)) throw new Error(`Post "${slug}": o segmento "${meta.segment}" não existe em segments.ts.`);
  return {slug,title:meta.title,description:meta.description,date:meta.date,updated:meta.updated||undefined,segment:meta.segment||undefined,html,readingMinutes:Math.max(1,Math.round(words/200))};
}).sort((a,b)=>b.date.localeCompare(a.date)||a.title.localeCompare(b.title));

export const postsForSegment = (slug:string) => posts.filter(post=>post.segment===slug);

export function formatDate(date:string){
  return new Intl.DateTimeFormat('pt-BR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(`${date}T12:00:00Z`));
}
