/** Usado só no build (scripts/prerender.mjs): gera o HTML de cada página de conteúdo. */
import {StrictMode} from 'react';
import {renderToString} from 'react-dom/server';
import {setServerPath} from './location';
import {staticHeads,SITE_URL,SITE_NAME,DEFAULT_IMAGE} from './seo';
import {contentPaths,resolveContentRoute} from './content/routes';
import {posts} from './content/posts';

export {staticHeads,contentPaths,resolveContentRoute,SITE_URL,SITE_NAME,DEFAULT_IMAGE};
export const postDates = Object.fromEntries(posts.map(post=>[`/blog/${post.slug}`,post.updated??post.date]));

export function render(path:string){
  const route = resolveContentRoute(path);
  if (!route) throw new Error(`Rota de conteúdo inexistente: ${path}`);
  setServerPath(path);
  return {html:renderToString(<StrictMode><route.Page/></StrictMode>),head:route.head};
}
