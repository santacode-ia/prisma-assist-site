import {MessageSquare,Workflow,Sparkles,Check,Users} from 'lucide-react';
import type {Message} from './useDemo';
import './demo-process.css';
import {useEffect,useRef,useState,useSyncExternalStore} from 'react';

type Props={messages:Message[];processing:boolean;status:string;handoff:boolean;available:boolean;loading:boolean;exhausted:boolean};
const reducedQuery='(prefers-reduced-motion: reduce)';
function subscribeMotion(change:()=>void){const media=matchMedia(reducedQuery);media.addEventListener('change',change);return ()=>media.removeEventListener('change',change)}

/** Presentation of observed session facts only. No timers or synthetic progress. */
export default function DemoProcess({messages,processing,status,handoff,available,loading,exhausted}:Props){
  const reduced=useSyncExternalStore(subscribeMotion,()=>matchMedia(reducedQuery).matches,()=>true);
  const answerCount=messages.filter(message=>!message.customer).length;
  const seen=useRef({loaded:false,answers:answerCount});
  const [replySignal,setReplySignal]=useState(0);
  useEffect(()=>{const interrupt=()=>setReplySignal(0);window.addEventListener('resize',interrupt);return ()=>window.removeEventListener('resize',interrupt)},[]);
  useEffect(()=>{
    // Session restoration is history, not a newly observed answer event.
    if(!available){seen.current={loaded:false,answers:answerCount};setReplySignal(0);return;}
    if(!seen.current.loaded){seen.current={loaded:true,answers:answerCount};return;}
    if(reduced)setReplySignal(0);
    else if(answerCount>seen.current.answers)setReplySignal(answerCount);
    seen.current.answers=answerCount;
  },[available,answerCount,reduced]);
  const received=messages.some(message=>message.customer);
  const answered=messages.some(message=>!message.customer);
  const unavailable=!available&&!loading;
  const state=processing?'processing':unavailable?'unavailable':exhausted?'limit':handoff?'handoff':answered?'responded':'waiting';
  const nodes=[
    {Icon:MessageSquare,label:'Mensagem recebida',detail:received?'Conversa do visitante':'Aguardando mensagem',state:received?'complete':'waiting'},
    {Icon:Sparkles,label:'Agente de IA',detail:processing?'Preparando uma resposta':answered?'Contexto da conversa':'Em espera',state:processing?'active':answered?'complete':'waiting'},
    {Icon:Check,label:'Resposta',detail:answered?'Histórico nos dois painéis':'Aguardando resposta',state:answered?'complete':'waiting'},
    {Icon:Users,label:'Supervisão',detail:handoff?'Encaminhamento ilustrativo':'Sem atendente conectado',state:'unavailable'},
  ];
  return <section className="demo-process" aria-labelledby="process-title" data-flow-state={state}>
    <div className="process-heading"><Workflow size={15} aria-hidden="true"/><h2 id="process-title">Fluxo em tempo real</h2><span role="status" aria-live="polite">{unavailable?'Demonstração indisponível':loading?'Conectando demonstração':status}</span></div>
    <ol className="process-nodes">{nodes.map(({Icon,label,detail,state:nodeState},index)=><li key={label} data-state={nodeState}><span className="process-node-icon"><Icon size={17} aria-hidden="true"/></span><div><h3>{label}</h3><p>{detail}</p></div>{index===0&&processing&&!reduced&&<span className="process-signal process-signal-receiving" aria-hidden="true"/>}{index===1&&replySignal>0&&!reduced&&<span key={replySignal} className="process-signal process-signal-reply" aria-hidden="true" onAnimationEnd={()=>setReplySignal(0)}/>}</li>)}</ol>
  </section>;
}
