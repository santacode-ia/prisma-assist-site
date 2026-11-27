import React,{useRef,useState} from 'react';
import {ShieldCheck} from 'lucide-react';
import {DashboardContents,InboxContents,AgentsContents,InboxThemeControl,type InboxTheme} from './HeroRealPanels';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import './institutional.css';
import './refinement-v10.css';
import ProductTilt from './ProductTilt';
import InstitutionalSections from './InstitutionalSections';
import './refinement-v11.css';
import BenefitsCarousel from './BenefitsCarousel';
import './refinement-v12.css';
import './refinement-v13.css';
import './refinement-v14.css';
import './refinement-v15.css';
import './refinement-v16.css';
import SiteHeader from './SiteHeader';
import './hero-correction.css';
import './desktop-final.css';
import './mobile-home.css';
import {CinematicText,useMobileIntroduction} from './MobileHomepageExperience';
import './mobile-experience.css';
import './desktop-intro.css';
import './hero-palette.css';
import './real-platform-ui.css';
import './inbox-showcase.css';
export default function Institutional(){const [selected,setSelected]=useState(0);const [assigned,setAssigned]=useState<number[]>([1]);const [focus,setFocus]=useState('');const root=useRef<HTMLElement>(null);const introduction=useMobileIntroduction(root);const [inboxTheme,setInboxTheme]=useState<InboxTheme>(()=>{try{return localStorage.getItem("prisma-hero-inbox-theme")==="dark"?"dark":"light"}catch{return "light"}});function changeInboxTheme(theme:InboxTheme){setInboxTheme(theme);try{localStorage.setItem("prisma-hero-inbox-theme",theme)}catch{/* Storage is optional. */}}const human=assigned.includes(selected);
function transfer(){setAssigned(human?assigned.filter(i=>i!==selected):[...assigned,selected]);setFocus('operation');}
return <main ref={root} className="canvas" id="inicio"><section className="hero" aria-labelledby="headline"><SiteHeader/>
<div className="hero-copy"><h1 id="headline" aria-label="Mais inteligência, menos complexidade"><CinematicText text="Mais inteligência, menos complexidade"/></h1><p><span className="hero-subtitle-original">Centralize conversas, automatize fluxos e integre inteligência artificial<br className="desktop-break"/> com supervisão humana em uma única operação.</span><span className="hero-subtitle-mobile">Centralize conversas, automatize fluxos e integre inteligência artificial com supervisão humana</span></p></div>
<div className="product-hero-block"><div className="product-stage" id="plataforma" aria-label="Demonstração interativa da plataforma">
<article data-ui className={'panel flow-panel '+(focus==='flow'?'highlight':'')}><DashboardContents assignedCount={assigned.length}/></article>
<ProductTilt controls={<InboxThemeControl theme={inboxTheme} onChange={changeInboxTheme}/>}><article data-ui data-inbox-theme={inboxTheme} className={'panel inbox-panel '+(focus==='inbox'?'highlight':'')}><InboxContents theme={inboxTheme} selected={selected} assigned={assigned} onSelect={setSelected} onTransfer={transfer}/></article></ProductTilt>
<div className="mobile-operation-scene"><div className="mobile-operation-column"><article data-ui className={'panel operation-panel '+(focus==='operation'?'highlight':'')}><AgentsContents/></article><article className="panel mobile-attention-state" data-ui role="status" aria-live="polite"><ShieldCheck size={16} aria-hidden="true"/><span>{human?'Atendimento humano':'Atendimento com IA'}</span></article></div></div></div>
<div className="testar-access" id="testar-cta"><a className="primary testar-cta" href="/testar">TESTAR AGORA</a></div><BenefitsCarousel ready={introduction.carouselReady}/></div><InstitutionalSections/>
<footer className="hero-footer"><span>Conversas conectadas. Operação sob controle.</span><span>Prévia interativa · Dados fictícios</span></footer><div className="detail" aria-live="polite">{focus&&<><strong>{focus==='company'?'PRISMA ASSIST':focus==='flow'?'IA com contexto e encaminhamento':focus==='operation'?'Supervisão humana, sempre acessível':'Explore uma conversa'}</strong><p>{focus==='company'?'Tecnologia para centralizar conversas, automatizar fluxos e conectar inteligência artificial à operação humana.':focus==='flow'?'Da mensagem ao encaminhamento, cada etapa mantém o contexto disponível.':focus==='operation'?'Ao assumir, a equipe mantém o histórico e a IA entra em pausa.':'Selecione um contato no Inbox ou use “Assumir conversa” para acompanhar a transferência.'}</p></>}</div></section></main>}
