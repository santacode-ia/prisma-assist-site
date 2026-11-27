import {useState} from 'react';
import {BarChart3,BookOpen,Check,Home,MessageSquare,MoreHorizontal,Moon,Paperclip,Search,Settings2,ShieldCheck,Sparkles,Sun,Users,Workflow} from 'lucide-react';
import {CinematicText} from './MobileHomepageExperience';

export const heroContacts=[
  {name:'Marina Costa',initials:'MC',text:'Vocês têm horários na sexta-feira?',time:'Agora',queue:'Agendamento',answer:'Olá, Marina! Você prefere o período da manhã ou da tarde?'},
  {name:'Rafael Lima',initials:'RL',text:'Quero entender como funciona o atendimento.',time:'2 min',queue:'Informações',answer:'Olá, Rafael! Qual informação você gostaria de conhecer primeiro?'},
  {name:'Beatriz Alves',initials:'BA',text:'Posso continuar minha conversa por aqui?',time:'5 min',queue:'Atendimento',answer:'Claro, Beatriz. Vamos continuar com o contexto desta conversa.'},
];

/** Compact HTML/SVG excerpts of the supplied product screenshots, with fictional data. */
export function DashboardContents({assignedCount}:{assignedCount:number}){
  const bars=[8,11,9,13,10,12,11];
  const total=bars.reduce((sum,value)=>sum+value,0),team=28;
  return <><div className="panel-top real-panel-top"><span><BarChart3 size={15}/> Dashboard</span><span className="real-panel-caption">Demonstração</span></div><div className="panel-body real-dashboard-body">
    <h2>Indicadores</h2><span className="live">Dados ilustrativos · 7 dias</span>
    <div className="flow real-dashboard-flow"><div className="real-kpis">{[{label:'Conversas novas',value:total},{label:'Com o bot',value:total-team},{label:'Com a equipe',value:team}].map(({label,value})=><div className="node real-kpi" key={label}><span>{label}<strong>{value}</strong><small>Na prévia</small></span><i aria-hidden="true"/></div>)}</div>
      <div className="connector real-chart-rule" aria-hidden="true"/><figure className="real-conversation-chart"><figcaption>Conversas novas por dia</figcaption><div className="real-chart-plot"><i className="mobile-flow-bridge real-chart-tick" aria-hidden="true"/>{bars.map((value,index)=><span className="real-chart-column" key={index}><span className="real-chart-bar" style={{height:`${value/Math.max(...bars)*70}%`}} tabIndex={0} aria-label={`Dia ${index+1}: ${value} conversas ilustrativas`}><span className="real-chart-value" aria-hidden="true">{value}</span><span className="real-chart-tip">Dia {index+1} · {value}</span></span><small>{index+1}</small></span>)}</div></figure>
      <div className="connector branch real-dashboard-context"><span><CinematicText text="Quando precisa de uma pessoa"/></span><Users size={13} aria-hidden="true"/></div>
    </div><div className="panel-note"><ShieldCheck size={13}/> Supervisão em todas as etapas</div>
  </div></>;
}

export type InboxTheme='light'|'dark';
export function InboxThemeControl({theme,onChange}:{theme:InboxTheme;onChange:(theme:InboxTheme)=>void}){
  return <div className="inbox-theme-control" role="group" aria-label="Tema da prévia do Inbox"><button type="button" aria-label="Tema claro" aria-pressed={theme==='light'} onClick={()=>onChange('light')}><Sun size={15}/></button><button type="button" aria-label="Tema escuro" aria-pressed={theme==='dark'} onClick={()=>onChange('dark')}><Moon size={15}/></button></div>;
}
export function InboxContents({selected,assigned,onSelect,onTransfer,theme='light',compact=false}:{selected:number;assigned:number[];onSelect:(index:number)=>void;onTransfer:()=>void;theme?:InboxTheme;compact?:boolean}){
  const person=heroContacts[selected],human=assigned.includes(selected);
  return <><div className="panel-top real-panel-top"><span><img src={theme==='dark'?'/prisma-triangle-white.svg':'/prisma-triangle.svg'} alt="" width="16" height="15"/> PRISMA ASSIST</span><span className="workspace">Inbox · Dados fictícios</span></div>
    <div className="inbox-grid real-inbox-grid"><aside className="real-app-rail" aria-label="Módulos ilustrados"><Home size={15}/><span aria-label="Inbox selecionado"><MessageSquare size={15}/></span><Workflow size={15}/><Sparkles size={15}/><BookOpen size={15}/><Users size={15}/><Settings2 size={15}/></aside>
      <aside className="conversation-list"><div className="list-heading"><h2>Inbox</h2><span>3</span><i className="real-online-dot" aria-label="Prévia local"/></div><div className="list-tabs real-inbox-tabs"><span>Minhas</span><span>Fila</span><span className="real-tab-selected">Bot</span><span>Todas</span></div><div className="real-search" aria-hidden="true"><Search size={12}/><span>Buscar conversa</span></div>
        {(compact?heroContacts.slice(0,2):heroContacts).map((p,i)=><button type="button" key={p.name} className={`conversation ${selected===i?'selected':''}`} aria-pressed={selected===i} onClick={()=>onSelect(i)}><span className={`avatar avatar-${i}`}>{p.initials}</span><span className="conversation-copy"><strong>{p.name}<time>{p.time}</time></strong><span>{p.text}</span><small>{assigned.includes(i)?'Equipe':'Bot · IA'}</small></span></button>)}<div className="list-footer"><ShieldCheck size={11}/> Prévia local · sem conexão</div>
      </aside><div className="chat"><div className="chat-heading"><span className={`avatar avatar-${selected}`}>{person.initials}</span><span><strong>{person.name}</strong><small>{person.queue} · Dados fictícios</small></span><span className="real-status-badge">{human?'Equipe':'Bot · IA'}</span><MoreHorizontal size={15}/></div>
        <div className="messages" key={selected}><span className="today">Conversa ilustrativa</span><div className="bubble incoming">{person.text}<time>10:42</time></div><div className="message-author"><Sparkles size={10}/> Bot (IA)</div><div className="bubble outgoing">{person.answer}<time>10:42 · Lida <Check size={10}/></time></div><div className="context"><ShieldCheck size={12}/>{human?'Prévia: equipe com o histórico completo':'Contexto preservado para a equipe'}</div></div>
        <div className="chat-controls"><span><i className="real-online-dot"/>{human?'Equipe no controle':'Com o bot'}</span><button type="button" onClick={onTransfer}>{human?'Retomar com IA':'Assumir conversa'}</button></div><div className="real-composer-preview" aria-hidden="true"><span>Escreva uma mensagem…</span><Paperclip size={12}/><span>Enviar →</span></div>
      </div></div><div className="inbox-bottom"><span><ShieldCheck size={11}/> Representação interativa · Dados fictícios</span><span>IA e equipe com contexto</span></div>
  </>;
}

export function CompactInboxPreview(){
  const [selected,setSelected]=useState(0),[assigned,setAssigned]=useState<number[]>([]);
  return <div className="solution-inbox" data-ui aria-label="Prévia ilustrativa do Inbox PRISMA"><InboxContents compact selected={selected} assigned={assigned} onSelect={setSelected} onTransfer={()=>setAssigned(previous=>previous.includes(selected)?previous.filter(i=>i!==selected):[...previous,selected])}/></div>;
}

export function AgentsContents(){
  return <><div className="panel-top real-panel-top"><span><Sparkles size={15}/> Agentes de IA</span><MoreHorizontal size={16}/></div><div className="panel-body real-agent-body agent-config-illustration"><h2>Agentes de IA</h2><span className="muted">Inteligência aplicada</span>
    <div className="team-member agent-config-identity"><span className="real-agent-symbol"><Sparkles size={25}/></span><span><strong>Agente de atendimento</strong><small>Demonstração · Não ativo</small></span></div>
    <dl className="activity agent-config-fields"><div><dt><Settings2 size={12}/> Orientações</dt><dd>Tom claro e objetivo</dd></div><div><dt><BookOpen size={12}/> Contexto</dt><dd>Informações aprovadas</dd></div><div><dt><Users size={12}/> Transferência humana</dt><dd>Encaminhar com histórico</dd></div><div><dt><MessageSquare size={12}/> Estado do atendimento</dt><dd>Aguardando configuração</dd></div></dl>
    <div className="team-label agent-activity-label"><span>Atividade ilustrativa</span><span>Sem execução real</span></div><div className="operation-stats real-agent-consumption"><div><strong>46</strong><span>Mensagens</span></div><div><strong>18,4 mil</strong><span>Tokens</span></div><div><strong>23</strong><span>Execuções</span></div></div><div className="allocation real-agent-meter" aria-label="Prévia sem consumo real"><i style={{width:'0%'}}/><i/></div>
    <div className="panel-note"><ShieldCheck size={13}/> Prévia · Não há agente ativo</div>
  </div></>;
}
