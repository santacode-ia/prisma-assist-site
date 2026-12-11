/**
 * Páginas por segmento (/para/<slug>). Cada segmento precisa de texto próprio:
 * páginas iguais com o nome do nicho trocado são tratadas pelo Google como conteúdo duplicado.
 * Para criar um segmento novo, copie o bloco de "advogados" e reescreva cada campo.
 */
export type Segment = {
  slug:string;
  /** Nome curto, usado em chips e breadcrumbs. */
  name:string;
  seoTitle:string;
  description:string;
  eyebrow:string;
  title:string;
  lead:string;
  pains:{title:string;text:string}[];
  flow:{title:string;text:string}[];
  cautions:{title:string;text:string}[];
  cautionsNote?:string;
  faq:{question:string;answer:string}[];
};

export const segments:Segment[] = [
  {
    slug:'advogados',
    name:'Advogados',
    seoTitle:'Atendimento por WhatsApp para escritórios de advocacia',
    description:'Centralize o WhatsApp do escritório, organize a triagem de novos clientes com IA supervisionada e mantenha o advogado no controle de cada conversa.',
    eyebrow:'Para escritórios de advocacia',
    title:'Atendimento organizado para escritórios de advocacia',
    lead:'Reúna as conversas do escritório em um só lugar, faça a triagem inicial com apoio de inteligência artificial e deixe cada caso chegar ao advogado certo com todo o contexto.',
    pains:[
      {title:'Mensagens espalhadas',text:'Contatos chegam no número do escritório, no celular dos sócios e no da recepção. O histórico se divide entre aparelhos e ninguém tem a visão completa.'},
      {title:'Triagem que ocupa o dia',text:'Boa parte das mensagens novas pede as mesmas informações iniciais antes de qualquer análise: assunto, área, cidade, prazos e documentos.'},
      {title:'Contatos fora do horário',text:'Quem procura um advogado à noite ou no fim de semana costuma estar preocupado e espera, no mínimo, saber quando terá retorno.'},
      {title:'Clientes atuais sem dono',text:'Perguntas sobre andamento disputam espaço com novos contatos e ficam sem um responsável claro dentro da equipe.'},
    ],
    flow:[
      {title:'Mensagem recebida',text:'O contato chega pelo WhatsApp do escritório e entra em uma caixa de entrada compartilhada pela equipe.'},
      {title:'Triagem inicial com IA',text:'Seguindo as orientações do escritório, a IA acolhe a pessoa e coleta os dados básicos: assunto, área do direito, cidade e urgência. Sem emitir opinião jurídica.'},
      {title:'Encaminhamento',text:'A conversa segue para a área ou o advogado responsável, acompanhada de um resumo do que já foi dito.'},
      {title:'O advogado assume',text:'Análise, orientação e proposta ficam com a equipe, que entra na conversa com o contexto completo.'},
    ],
    cautions:[
      {title:'Sem orientação jurídica automática',text:'Configure a IA para acolher, coletar informações e encaminhar. A análise do caso e qualquer orientação continuam sendo trabalho do advogado.'},
      {title:'Publicidade e captação',text:'Mensagens automáticas também são comunicação do escritório. Elas devem seguir as regras de publicidade da OAB: informar, sem prometer resultados nem oferecer serviços de forma mercantil.'},
      {title:'Sigilo e proteção de dados',text:'Dados de clientes e detalhes de casos exigem cuidado redobrado. Defina quem acessa cada conversa e colete apenas o necessário, em linha com a LGPD.'},
    ],
    cautionsNote:'Conteúdo informativo. Não substitui a leitura do Código de Ética e Disciplina, do Provimento 205/2021 da OAB e da LGPD.',
    faq:[
      {question:'A IA vai responder dúvidas jurídicas dos clientes?',answer:'Não deve. A recomendação é configurar a IA para acolher, coletar as informações iniciais e encaminhar a conversa. A análise e a orientação jurídica continuam com os advogados.'},
      {question:'Posso separar o atendimento por área de atuação?',answer:'Sim. A ideia é que a triagem identifique o assunto e encaminhe a conversa à área ou ao profissional responsável. Os detalhes dependem da estrutura de cada escritório.'},
      {question:'Como fica o atendimento fora do horário?',answer:'A IA pode fazer o primeiro acolhimento, registrar as informações e deixar claro quando a equipe vai retornar. O caso fica organizado para o próximo expediente.'},
      {question:'Usar IA no atendimento é compatível com as regras da OAB?',answer:'As normas da OAB tratam de publicidade, captação de clientela e sigilo profissional. O cuidado está no conteúdo das mensagens e no tratamento dos dados. Em caso de dúvida, consulte a sua seccional.'},
      {question:'Como começar?',answer:'Experimente a demonstração para ver uma conversa na prática ou fale com a equipe da PRISMA ASSIST para entender como o atendimento do seu escritório pode ser organizado.'},
    ],
  },
];

export const segmentBySlug = (slug:string) => segments.find(segment=>segment.slug===slug);
