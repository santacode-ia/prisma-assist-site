import type {ReactNode} from 'react';
import SiteHeader from './SiteHeader';

/** Shared layout of the inner pages: header, content and footer. */
export function PageShell({children,className='',footerExtra}:{children:ReactNode;className?:string;footerExtra?:ReactNode}){
  return <main className={`site-page ${className}`}><SiteHeader/><div className="page-content">{children}</div>{footerExtra}<footer className="site-footer"><a href="/">PRISMA ASSIST</a><span>Inteligência, automação e pessoas.</span><a href="/testar">Conhecer a demonstração</a></footer></main>;
}
export function PageHeading({title,subtitle}:{title:string;subtitle:string}){
  return <div className="page-heading"><h1>{title}</h1><p>{subtitle}</p></div>;
}
export function PageInvitation({title='Veja a inteligência em ação',text='Explore uma conversa na demonstração da PRISMA ASSIST.',href='/testar',label='Testar agora'}:{title?:string;text?:string;href?:string;label?:string}){
  return <div className="page-invitation"><div><h2>{title}</h2><p>{text}</p></div><a className="primary" href={href}>{label}</a></div>;
}
