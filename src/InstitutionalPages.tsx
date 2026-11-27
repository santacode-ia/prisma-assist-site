import {useState,type ReactNode} from 'react';
import {MessageSquare,Workflow,Sparkles,Users,ShieldCheck,Eye,Mail,MessageCircle} from 'lucide-react';
import SiteHeader from './SiteHeader';
import EditorialStack from './EditorialStack';
import {CompactInboxPreview} from './HeroRealPanels';
import './inbox-showcase.css';
import {solutions,company,contact} from './site-content';

function PageShell({children,className=''}:{children:ReactNode;className?:string}){
  return <main className={`site-page ${className}`}><SiteHeader/><div className="page-content">{children}</div><footer className="site-footer"><a href="/">PRISMA ASSIST</a><span>Inteligência, automação e pessoas.</span><a href="/testar">Conhecer a demonstração</a></footer></main>;
}
function PageHeading({title,subtitle}:{title:string;subtitle:string}){
  return <div className="page-heading"><h1>{title}</h1><p>{subtitle}</p></div>;
}
function PageInvitation(){return <div className="page-invitation"><div><h2>Veja a inteligência em ação</h2><p>Explore uma conversa na demonstração da PRISMA ASSIST.</p></div><a className="primary" href="/testar">Testar agora</a></div>}

export function SolutionsPage(){return <PageShell className="solutions-page"><PageHeading title={solutions.title} subtitle={solutions.subtitle}/>
  <EditorialStack>
    <section className="benefit-card" aria-labelledby="central-title"><div className="benefit-copy"><MessageSquare size={26} strokeWidth={1.4} aria-hidden="true"/><h2 id="central-title">{solutions.centralized.title}</h2><p>{solutions.centralized.text}</p><a href="/#plataforma" className="text-link">Explorar a prévia da plataforma</a></div>
      <figure className="conversation-study"><figcaption>Uma conversa. Todo o contexto</figcaption><CompactInboxPreview/></figure>
    </section>
    <section className="benefit-card benefit-automation" aria-labelledby="automation-title"><div className="benefit-copy"><Workflow size={26} strokeWidth={1.4} aria-hidden="true"/><h2 id="automation-title">{solutions.automation.title}</h2><p>{solutions.automation.text}</p></div><ol className="benefit-route" aria-label="Fluxo conceitual de atendimento"><li><MessageSquare/><div><strong>Mensagem recebida</strong><span>O início da conversa</span></div></li><li><Sparkles/><div><strong>Contexto compreendido</strong><span>IA com orientação</span></div></li><li><Users/><div><strong>Próximo passo</strong><span>Resposta ou participação da equipe</span></div></li></ol></section>
    <section className="benefit-card" aria-labelledby="agents-title"><div className="benefit-copy"><Sparkles size={26} strokeWidth={1.4} aria-hidden="true"/><h2 id="agents-title">{solutions.agents.title}</h2><p>{solutions.agents.text}</p><div className="partner-note"><span className="context-dot"/> Orientação e contexto</div></div><figure className="context-study"><figcaption>Inteligência com direção</figcaption><div><Sparkles size={30}/><strong>Agente de IA</strong><span>Exemplo conceitual</span></div><dl><div><dt>Orientações</dt><dd>O que a empresa precisa comunicar</dd></div><div><dt>Contexto</dt><dd>O que já foi conversado</dd></div><div><dt>Continuidade</dt><dd>Qual é o próximo passo</dd></div></dl></figure></section>
    <section className="benefit-card" aria-labelledby="human-title"><div className="benefit-copy"><Users size={26} strokeWidth={1.4} aria-hidden="true"/><h2 id="human-title">{solutions.human.title}</h2><p>{solutions.human.text}</p><div className="partner-note"><span className="context-dot"/> Supervisão e continuidade</div></div><div className="human-bridge" role="img" aria-label="IA e equipe com o contexto da conversa"><div className="human-bridge-node"><Sparkles size={26} aria-hidden="true"/><span>IA</span></div><div className="human-bridge-line" aria-hidden="true"><ShieldCheck size={20}/></div><div className="human-bridge-node"><Users size={26} aria-hidden="true"/><span>Equipe</span></div></div></section>
    <section className="benefit-card benefit-ocean solution-management" aria-labelledby="management-title"><div className="benefit-copy"><Eye size={28} strokeWidth={1.4} aria-hidden="true"/><h2 id="management-title">{solutions.management.title}</h2><p>{solutions.management.text}</p></div><div className="management-lens"><span>Conversas</span><span>Responsáveis</span><span>Continuidade</span></div></section>
  </EditorialStack><p className="scope-note">{solutions.scope}</p><PageInvitation/>
  </PageShell>}

export function CompanyPage(){return <PageShell className="company-page"><div className="company-opening"><PageHeading title={company.title} subtitle={company.subtitle}/></div>
  <EditorialStack>{company.sections.map(({title,text},index)=><section className={`benefit-card company-card ${index===2?'benefit-ocean':''}`} key={title} aria-labelledby={`principle-${index}`}><div className="benefit-copy"><span className="principle-mark" aria-hidden="true">{index===0?<Eye/>:index===1?<Users/>:index===2?<ShieldCheck/>:<Sparkles/>}</span><h2 id={`principle-${index}`}>{title}</h2><p>{text}</p></div><div className={`principle-art principle-art-${index}`} aria-hidden="true"><div className="principle-orbit"/><img src={index===2?"/prisma-triangle-white.svg":"/prisma-triangle.svg"} alt="" width="190" height="190"/><span>{['Clareza','Pessoas','Supervisão','Inteligência'][index]}</span></div></section>)}</EditorialStack><PageInvitation/></PageShell>}

type FieldName='name'|'company'|'email'|'whatsapp'|'message';
const fields:{name:FieldName;label:string;type:string;autoComplete?:string;optional?:boolean;helper?:string}[]=[
  {name:'name',label:'Nome',type:'text',autoComplete:'name'},
  {name:'company',label:'Empresa',type:'text',autoComplete:'organization'},
  {name:'email',label:'E-mail',type:'email',autoComplete:'email'},
  {name:'whatsapp',label:'WhatsApp',type:'tel',autoComplete:'tel',optional:true,helper:'Inclua o DDD e o código do país.'},
  {name:'message',label:'Mensagem',type:'textarea',helper:'Descreva sua necessidade de atendimento.'},
];
function validate(name:FieldName,value:string){
  if(name!=='whatsapp'&&!value.trim())return 'Preencha este campo.';
  if(name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))return 'Informe um e-mail válido, como nome@empresa.com.';
  if(name==='whatsapp'&&value&&(!/^[+\d\s().-]+$/.test(value)||value.replace(/\D/g,'').length<10||value.replace(/\D/g,'').length>15))return 'Informe de 10 a 15 dígitos, incluindo DDD.';
  return '';
}
function InterestForm(){
  const [values,setValues]=useState<Record<FieldName,string>>({name:'',company:'',email:'',whatsapp:'',message:''});
  const [touched,setTouched]=useState<Partial<Record<FieldName,boolean>>>({});
  return <form className="interest-form" aria-labelledby="interest-title" aria-describedby="contact-pending" noValidate onSubmit={event=>event.preventDefault()}>
    <div className="interest-heading"><h2 id="interest-title">Conte sobre sua empresa</h2><p id="contact-pending">{contact.pending}</p></div>
    <fieldset><legend>Informações de contato</legend>{fields.map(field=>{const error=touched[field.name]?validate(field.name,values[field.name]):'';const id=`contact-${field.name}`;const props={id,name:field.name,value:values[field.name],required:!field.optional,maxLength:field.name==='message'?2000:field.name==='email'?254:120,'aria-invalid':Boolean(error),'aria-describedby':`${field.helper?id+'-helper ':''}${error?id+'-error':''}`.trim()||undefined,onChange:(event:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>setValues(previous=>({...previous,[field.name]:event.target.value})),onBlur:()=>setTouched(previous=>({...previous,[field.name]:true}))};return <div className={`contact-field ${field.name==='message'?'field-wide':''}`} key={field.name}><label htmlFor={id}>{field.label}{field.optional&&<span>Opcional</span>}</label>{field.type==='textarea'?<textarea {...props} rows={4}/>:<input {...props} type={field.type} autoComplete={field.autoComplete} placeholder={field.name==='email'?'nome@empresa.com':undefined}/>} {field.helper&&<small id={id+'-helper'}>{field.helper}</small>}{error&&<p className="field-error" id={id+'-error'} role="alert">{error}</p>}</div>})}</fieldset>
    <button className="primary" type="submit" disabled aria-describedby="contact-pending">Envio em configuração</button><p className="form-privacy"><ShieldCheck size={14} aria-hidden="true"/> Nenhum dado deste formulário é enviado ou armazenado pelo site.</p>
  </form>;
}
export function ContactPage(){return <PageShell className="contact-page"><PageHeading title={contact.title} subtitle={contact.subtitle}/><div className="contact-layout"><section className="contact-introduction" aria-labelledby="contact-context"><h2 id="contact-context">Tudo começa<br/>com uma conversa</h2><p>{contact.introduction}</p><dl className="contact-channels">{contact.channels.map((channel,index)=><div key={channel.label}><dt>{index===0?<Mail size={19}/>:<MessageCircle size={19}/>} {channel.label}</dt><dd>{channel.value??'Canal em configuração'}</dd></div>)}</dl><a className="text-link" href="/testar">Enquanto isso, conheça a demonstração</a></section><InterestForm/></div></PageShell>}

export function NotFoundPage(){return <PageShell><PageHeading title="Página não encontrada" subtitle="Escolha uma das páginas no menu para continuar explorando a PRISMA ASSIST."/><div className="not-found-action"><a href="/" className="primary">Ir para Plataforma</a></div></PageShell>}
