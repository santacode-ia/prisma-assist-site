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
  {
    slug:'clinicas',
    name:'Clínicas',
    seoTitle:'Atendimento e agendamento por WhatsApp para clínicas',
    description:'Organize o WhatsApp da recepção, automatize agendamentos e confirmações de consulta com IA supervisionada e mantenha a equipe da clínica no controle.',
    eyebrow:'Para clínicas e consultórios',
    title:'Uma recepção que dá conta de todas as mensagens',
    lead:'Centralize o WhatsApp da clínica, deixe a inteligência artificial cuidar de agendamentos, confirmações e dúvidas frequentes, e libere a recepção para quem está na sua frente.',
    pains:[
      {title:'Recepção sobrecarregada',text:'A mesma pessoa atende o balcão, o telefone e o WhatsApp. Nos horários de pico, as mensagens esperam e o paciente desiste ou liga de novo.'},
      {title:'Faltas e horários vagos',text:'Consultas não confirmadas viram horários ociosos na agenda, e nem sempre há tempo de oferecer a vaga para outro paciente.'},
      {title:'Perguntas que se repetem',text:'Convênios aceitos, preparo para exames, endereço, valores e horários: boa parte das mensagens pede informações que já estão definidas.'},
      {title:'Mensagens fora do expediente',text:'Pacientes escrevem à noite e no fim de semana para marcar ou remarcar. Sem resposta, procuram outra clínica.'},
    ],
    flow:[
      {title:'Paciente escreve',text:'A mensagem chega pelo WhatsApp da clínica e entra em uma caixa de entrada compartilhada pela recepção.'},
      {title:'IA identifica o pedido',text:'Seguindo as orientações da clínica, a IA entende se é agendamento, remarcação, dúvida administrativa ou algo que precisa de uma pessoa.'},
      {title:'Agenda e confirma',text:'Para pedidos administrativos, a IA coleta os dados, informa as opções e registra a solicitação. Antes da consulta, envia a confirmação.'},
      {title:'A equipe assume',text:'Questões clínicas, casos sensíveis e exceções vão para a recepção ou para o profissional, com o histórico da conversa.'},
    ],
    cautions:[
      {title:'Sem orientação clínica automática',text:'A IA deve tratar do administrativo: agenda, preparo informado pela clínica, endereço, convênios. Sintomas, diagnósticos e condutas ficam com os profissionais de saúde.'},
      {title:'Urgências não esperam na fila',text:'Configure a IA para reconhecer sinais de urgência e orientar a procurar atendimento de emergência ou ligar para o SAMU (192), além de alertar a equipe.'},
      {title:'Dados de saúde são sensíveis',text:'A LGPD trata dados de saúde como dados pessoais sensíveis. Colete só o necessário pelo WhatsApp e limite quem acessa cada conversa.'},
    ],
    cautionsNote:'Conteúdo informativo. Não substitui a leitura das normas do conselho profissional da sua área sobre publicidade e atendimento, nem da LGPD.',
    faq:[
      {question:'A IA consegue marcar consultas?',answer:'A proposta é que a IA conduza a parte administrativa do agendamento: entender o pedido, coletar os dados e oferecer as opções definidas pela clínica. A integração com o sistema de agenda depende de validação técnica para cada clínica.'},
      {question:'E se o paciente descrever sintomas?',answer:'A IA não deve avaliar sintomas nem orientar tratamento. Ela encaminha a conversa para a equipe e, diante de sinais de urgência, orienta a buscar atendimento de emergência.'},
      {question:'Dá para confirmar consultas automaticamente?',answer:'Sim, esse é um dos usos mais comuns: enviar a confirmação antes da consulta e tratar a resposta do paciente, incluindo pedidos de remarcação.'},
      {question:'Funciona para clínicas com vários profissionais e especialidades?',answer:'Sim. A triagem identifica a especialidade ou o profissional e direciona a conversa. A forma de organizar depende da estrutura de cada clínica.'},
      {question:'Como começar?',answer:'Experimente a demonstração, que mostra um exemplo de agendamento, ou fale com a equipe da PRISMA ASSIST para entender como organizar a recepção da sua clínica.'},
    ],
  },
  {
    slug:'imobiliarias',
    name:'Imobiliárias',
    seoTitle:'Atendimento de leads por WhatsApp para imobiliárias',
    description:'Responda na hora os interessados que chegam dos portais, qualifique leads com IA supervisionada e entregue ao corretor o contato certo, com todo o contexto.',
    eyebrow:'Para imobiliárias e corretores de imóveis',
    title:'Nenhum interessado esperando por resposta',
    lead:'Reúna os contatos que chegam dos portais, do site e das redes em um só lugar, responda na hora com apoio de inteligência artificial e leve ao corretor apenas leads qualificados.',
    pains:[
      {title:'Leads que esfriam',text:'Quem pergunta sobre um imóvel geralmente pergunta também para outras imobiliárias. Quem responde primeiro sai na frente.'},
      {title:'Contatos espalhados',text:'Mensagens chegam no número da imobiliária e no celular de cada corretor. Quando um corretor sai, os contatos vão junto.'},
      {title:'Tempo gasto com curiosos',text:'Corretores passam o dia respondendo as mesmas perguntas, sem saber quem realmente tem perfil para aquele imóvel.'},
      {title:'Fim de semana e noite',text:'Muita gente procura imóvel fora do horário comercial, justamente quando não há ninguém para responder.'},
    ],
    flow:[
      {title:'Interessado pergunta',text:'O contato chega pelo WhatsApp, vindo de um anúncio, portal ou do site, e entra numa caixa de entrada compartilhada.'},
      {title:'Resposta imediata com IA',text:'A IA responde com as informações cadastradas do imóvel e faz as perguntas de qualificação definidas pela imobiliária.'},
      {title:'Lead qualificado',text:'Finalidade, região, faixa de valor, prazo e forma de pagamento ficam registrados em um resumo da conversa.'},
      {title:'Corretor assume',text:'O lead vai para o corretor responsável, que entra para agendar a visita e conduzir a negociação.'},
    ],
    cautions:[
      {title:'Informação correta sobre o imóvel',text:'A IA só deve informar o que está cadastrado e atualizado. Disponibilidade, valores e condições precisam ser mantidos em dia pela equipe.'},
      {title:'Negociação é do corretor',text:'Propostas, descontos, análise de documentos e aprovação de financiamento ou locação não devem ser prometidos pela IA. Isso fica com o corretor habilitado.'},
      {title:'Dados pessoais e documentos',text:'Na qualificação, pergunte só o necessário. Documentos pessoais podem esperar a etapa de proposta, com acesso restrito, como orienta a LGPD.'},
    ],
    cautionsNote:'Conteúdo informativo. Não substitui as normas do Creci da sua região nem a LGPD.',
    faq:[
      {question:'A IA consegue responder sobre qualquer imóvel?',answer:'Ela responde com base nas informações que a imobiliária disponibiliza. Quanto mais completo e atualizado o cadastro, melhores as respostas. O que ela não souber, encaminha ao corretor.'},
      {question:'Como os leads são distribuídos entre os corretores?',answer:'A ideia é que cada conversa tenha um responsável definido, seguindo a regra da imobiliária, como por região, tipo de imóvel ou rodízio. A configuração depende de cada operação.'},
      {question:'A IA agenda visitas?',answer:'Ela pode coletar a disponibilidade do interessado e registrar o pedido de visita, para que o corretor confirme. A integração com agendas depende de validação técnica.'},
      {question:'Funciona para venda e para locação?',answer:'Sim. As perguntas de qualificação mudam conforme a finalidade, e a imobiliária define o roteiro de cada uma.'},
      {question:'Como começar?',answer:'Experimente a demonstração para ver uma conversa na prática ou fale com a equipe da PRISMA ASSIST para entender como organizar o atendimento da sua imobiliária.'},
    ],
  },
  {
    slug:'corretoras-de-seguros',
    name:'Corretoras de seguros',
    seoTitle:'Atendimento por WhatsApp para corretoras de seguros',
    description:'Organize pedidos de cotação, renovações e dúvidas de segurados no WhatsApp, com IA supervisionada coletando dados e o corretor no controle de cada proposta.',
    eyebrow:'Para corretoras de seguros',
    title:'Cotações, renovações e segurados em um só lugar',
    lead:'Centralize o WhatsApp da corretora, deixe a inteligência artificial coletar os dados de cada cotação e organizar as renovações, e mantenha o corretor à frente de cada proposta.',
    pains:[
      {title:'Cotação que demora',text:'Cada pedido exige uma série de dados. Coletar tudo por mensagem, aos poucos, atrasa a resposta, e o cliente cota em outro lugar.'},
      {title:'Renovações esquecidas',text:'Sem um processo claro, o contato de renovação acontece em cima da hora, ou não acontece, e a apólice vai para a concorrência.'},
      {title:'Segurado sem resposta',text:'Dúvidas sobre cobertura, boletos e sinistros disputam espaço com novas cotações, e o cliente atual fica esperando.'},
      {title:'Carteira na mão de poucos',text:'O histórico de cada cliente fica no celular de quem atendeu. Férias e trocas de equipe interrompem relacionamentos.'},
    ],
    flow:[
      {title:'Cliente pede cotação',text:'A mensagem chega pelo WhatsApp da corretora e entra numa caixa de entrada compartilhada pela equipe.'},
      {title:'IA coleta os dados',text:'Seguindo o roteiro da corretora para cada ramo, como auto, residencial ou vida, a IA pergunta o que é necessário para cotar.'},
      {title:'Resumo para o corretor',text:'Os dados chegam organizados ao corretor responsável, que faz a cotação nas seguradoras.'},
      {title:'Corretor apresenta a proposta',text:'Coberturas, valores e condições são apresentados e explicados por uma pessoa, com o histórico completo da conversa.'},
    ],
    cautions:[
      {title:'Sem promessa de cobertura',text:'A IA não deve afirmar que algo está coberto nem estimar preços. Coberturas dependem da apólice e da seguradora, e quem orienta é o corretor.'},
      {title:'Sinistros pedem atenção humana',text:'Configure a IA para reconhecer avisos de sinistro, passar as orientações iniciais definidas pela corretora e acionar a equipe imediatamente.'},
      {title:'Dados pessoais na cotação',text:'Cotações envolvem dados pessoais e, em alguns ramos, de saúde. Colete só o necessário e limite quem acessa cada conversa, em linha com a LGPD.'},
    ],
    cautionsNote:'Conteúdo informativo. Não substitui as normas da Susep, o Código de Defesa do Consumidor nem a LGPD.',
    faq:[
      {question:'A IA faz a cotação do seguro?',answer:'A proposta é que a IA colete e organize os dados necessários para a cotação. O cálculo nas seguradoras e a apresentação da proposta ficam com o corretor.'},
      {question:'Dá para avisar o cliente sobre a renovação?',answer:'Sim. A ideia é iniciar o contato de renovação com antecedência, confirmar se os dados mudaram e encaminhar ao corretor. A forma de disparar esses contatos depende de validação técnica para cada operação.'},
      {question:'A IA atende sinistros?',answer:'Ela pode acolher o segurado, passar as orientações iniciais definidas pela corretora e acionar a equipe com prioridade. O acompanhamento do sinistro continua com o corretor.'},
      {question:'Funciona para vários ramos de seguro?',answer:'Sim. Cada ramo pode ter o seu próprio roteiro de perguntas, definido pela corretora.'},
      {question:'Como começar?',answer:'Experimente a demonstração para ver uma conversa na prática ou fale com a equipe da PRISMA ASSIST para entender como organizar o atendimento da sua corretora.'},
    ],
  },
];

export const segmentBySlug = (slug:string) => segments.find(segment=>segment.slug===slug);
