import {ArrowRight} from 'lucide-react';
import {PageShell,PageHeading,PageInvitation} from '../PageShell';
import {segments,segmentBySlug,type Segment} from './segments';
import {posts,postsForSegment,formatDate,type Post} from './posts';

function Breadcrumbs({items}:{items:{name:string;href?:string}[]}){
  return <nav className="content-breadcrumbs" aria-label="Você está em"><ol>{items.map(item=><li key={item.name}>{item.href?<a href={item.href}>{item.name}</a>:<span aria-current="page">{item.name}</span>}</li>)}</ol></nav>;
}

/** Links internos para os segmentos: ajudam visitantes e o Google a encontrar as páginas de nicho. */
function SegmentsFooter(){
  return <nav className="content-segments-footer" aria-label="PRISMA ASSIST por segmento"><span>PRISMA ASSIST para</span>{segments.map(segment=><a key={segment.slug} href={`/para/${segment.slug}`}>{segment.name}</a>)}<a href="/blog">Blog</a></nav>;
}

function PostCard({post,headingLevel=2}:{post:Post;headingLevel?:2|3}){
  const Heading = headingLevel===2?'h2':'h3';
  const segment = post.segment?segmentBySlug(post.segment):undefined;
  return <article className="post-card">
    <p className="post-meta"><time dateTime={post.date}>{formatDate(post.date)}</time>{segment&&<> · <span>{segment.name}</span></>}</p>
    <Heading><a href={`/blog/${post.slug}`}>{post.title}</a></Heading>
    <p>{post.description}</p>
    <span className="post-card-more" aria-hidden="true">Ler artigo <ArrowRight size={14}/></span>
  </article>;
}

export function BlogIndexPage(){
  return <PageShell className="content-page blog-index-page" footerExtra={<SegmentsFooter/>}>
    <PageHeading title="Blog" subtitle="Guias práticos sobre atendimento, automação e inteligência artificial para empresas que conversam com clientes todos os dias."/>
    <nav className="segment-chips" aria-label="Conteúdos por segmento"><span>Por segmento:</span>{segments.map(segment=><a key={segment.slug} href={`/para/${segment.slug}`}>{segment.name}</a>)}</nav>
    <div className="post-list">{posts.map(post=><PostCard key={post.slug} post={post}/>)}</div>
    <PageInvitation/>
  </PageShell>;
}

export function BlogPostPage({post}:{post:Post}){
  const segment = post.segment?segmentBySlug(post.segment):undefined;
  const related = posts.filter(other=>other.slug!==post.slug&&(!segment||other.segment===segment.slug)).slice(0,3);
  return <PageShell className="content-page blog-post-page" footerExtra={<SegmentsFooter/>}>
    <Breadcrumbs items={[{name:'Início',href:'/'},{name:'Blog',href:'/blog'},{name:post.title}]}/>
    <article className="post">
      <header className="post-header">
        {segment&&<a className="content-eyebrow" href={`/para/${segment.slug}`}>{segment.eyebrow}</a>}
        <h1>{post.title}</h1>
        <p className="post-lead">{post.description}</p>
        <p className="post-meta"><time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min de leitura{post.updated&&<> · atualizado em <time dateTime={post.updated}>{formatDate(post.updated)}</time></>}</p>
      </header>
      <div className="prose" dangerouslySetInnerHTML={{__html:post.html}}/>
    </article>
    {segment&&<aside className="post-segment-cta" aria-label={`PRISMA ASSIST para ${segment.name}`}>
      <div><p className="content-eyebrow">{segment.eyebrow}</p><h2>{segment.title}</h2><p>{segment.lead}</p></div>
      <a className="primary" href={`/para/${segment.slug}`}>Conhecer a solução</a>
    </aside>}
    {related.length>0&&<section className="related-posts" aria-labelledby="related-title"><h2 id="related-title">Leia também</h2><div className="post-list">{related.map(item=><PostCard key={item.slug} post={item} headingLevel={3}/>)}</div></section>}
  </PageShell>;
}

export function SegmentPage({segment}:{segment:Segment}){
  const related = postsForSegment(segment.slug);
  return <PageShell className="content-page segment-page" footerExtra={<SegmentsFooter/>}>
    <Breadcrumbs items={[{name:'Início',href:'/'},{name:`Para ${segment.name.toLowerCase()}`}]}/>
    <header className="segment-hero">
      <p className="content-eyebrow">{segment.eyebrow}</p>
      <h1>{segment.title}</h1>
      <p className="segment-lead">{segment.lead}</p>
      <div className="segment-actions"><a className="primary" href="/testar">Testar a demonstração</a><a className="text-link" href="/contato">Falar com a equipe</a></div>
    </header>

    <section className="segment-section" aria-labelledby="pains-title">
      <h2 id="pains-title">Desafios comuns no atendimento</h2>
      <div className="segment-cards">{segment.pains.map(item=><div className="segment-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>)}</div>
    </section>

    <section className="segment-section" aria-labelledby="flow-title">
      <h2 id="flow-title">Como o atendimento pode funcionar</h2>
      <ol className="segment-flow">{segment.flow.map((step,index)=><li key={step.title}><span className="segment-step" aria-hidden="true">{index+1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>
      <p className="scope-note">Fluxo ilustrativo. A configuração de cada etapa depende da operação e de validação técnica.</p>
    </section>

    <section className="segment-section segment-cautions" aria-labelledby="cautions-title">
      <h2 id="cautions-title">Pontos de atenção</h2>
      <div className="segment-cards">{segment.cautions.map(item=><div className="segment-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>)}</div>
      {segment.cautionsNote&&<p className="scope-note">{segment.cautionsNote}</p>}
    </section>

    <section className="segment-section" aria-labelledby="faq-title">
      <h2 id="faq-title">Perguntas frequentes</h2>
      <div className="segment-faq">{segment.faq.map(item=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
    </section>

    {related.length>0&&<section className="segment-section related-posts" aria-labelledby="segment-posts-title"><h2 id="segment-posts-title">Conteúdos para {segment.name.toLowerCase()}</h2><div className="post-list">{related.map(post=><PostCard key={post.slug} post={post} headingLevel={3}/>)}</div></section>}

    <PageInvitation/>
  </PageShell>;
}
