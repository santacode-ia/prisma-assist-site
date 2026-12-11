# PRISMA ASSIST

Site institucional de uma plataforma SaaS B2B para atendimento por WhatsApp com inteligência artificial, automações e gestão de conversas

**Estado:** site institucional com cinco páginas e demonstração com dados fictícios. A demo possui backend próprio (local e em produção) com IA configurável por ambiente (Groq por padrão); exige configuração privada para responder. Não há conexão real com WhatsApp nem reserva de consultas

## Stack

React 19, TypeScript, Vite 6 e Tailwind CSS 4, com ícones Lucide/Hugeicons, fontes locais via Fontsource e componentes React Bits integrados ao site (TiltedCard, Carousel e ScrollStack)

## Executar localmente

Requisitos: Node.js 22 LTS ou superior compatível e npm

```sh
npm ci
npm run dev
```

Abra http://127.0.0.1:5186

```sh
npm run build
npx vite preview --host 127.0.0.1 --port 5188
```

O build verifica TypeScript e gera `dist/`. Para o smoke test, com o preview em execução:

```sh
node scripts/verify-site.mjs http://127.0.0.1:5188
npm run test:demo
```

O smoke test utiliza o Chrome instalado. Opcionalmente defina `BROWSER_CHANNEL` ou `BROWSER_PATH` para outro Chromium/Edge instalado

O backend da demonstração utiliza a porta 5187 e inicia com `npm run dev:api`, após a configuração privada local. Nunca versione arquivos `.env` ou chaves. Sem a API, `/testar` apresenta o erro real de conexão e mantém o envio desabilitado

## Versão consolidada

Rotas: `/`, `/solucoes`, `/contato`, `/empresa`, `/testar`, `/blog`, `/blog/<post>` e `/para/<segmento>`. O selector claro/escuro afeta somente o Inbox ilustrativo do hero; métricas e contatos são fictícios

A única entrada do hero é um fade de opacidade de 450 ms sobre branco, respeitando movimento reduzido. Não existem variantes selecionáveis por URL. Carousel, Scroll Stack e microinterações permanecem independentes. Consulte [a documentação de movimento](docs/motion/README.md)

## Blog e páginas por segmento (SEO)

O blog e as páginas por segmento são gerados como HTML estático no `npm run build` (`scripts/prerender.mjs`), com título, descrição, canonical, Open Graph e dados estruturados próprios. O mesmo passo gera `sitemap.xml` e `robots.txt`, e grava os metadados das páginas institucionais

**Novo post:** crie `src/content/blog/<slug-do-post>.md`. O nome do arquivo vira a URL `/blog/<slug-do-post>`:

```md
---
title: Título do artigo (aparece no Google)
description: Resumo de 1 a 2 frases, até cerca de 155 caracteres
date: 2026-12-11
segment: advogados
---

Texto em Markdown. Use ## para seções e links internos como [texto](/para/advogados).
```

`segment` é opcional e liga o post à página do segmento. `updated: AAAA-MM-DD` registra uma atualização. Campos ausentes ou segmento inexistente interrompem o build com uma mensagem clara

**Novo segmento:** adicione um bloco em `src/content/segments.ts`, com texto próprio. Ele passa a existir em `/para/<slug>` e aparece no blog e no sitemap

O endereço canônico (`https://prismaassist.com`) fica em `src/seo.ts`. O nginx serve `/blog` a partir de `blog.html` (`try_files $uri $uri.html ...`)

## Estrutura

- `src/` — página institucional, estilos, composição dos painéis e seções
- `src/components/` — componentes visuais utilizados pelo aplicativo
- `public/` — favicon e assets originais, com registros de geração em `public/assets/`
- `src/content/` — posts do blog (Markdown), segmentos e páginas de conteúdo
- `scripts/prerender.mjs` — HTML estático, sitemap e robots.txt no build
- `scripts/verify-site.mjs` — verificação portátil do site
- `licenses/` e `THIRD_PARTY_NOTICES.md` — licenças e atribuições

Os painéis do produto e o exemplo de agendamento são ilustrativos. A disponibilidade de integrações depende de compatibilidade técnica, permissões e viabilidade

## Continuar em uma nova sessão de Codex

Clone este repositório, abra a pasta e peça ao Codex para ler este README e inspecionar `src/main.tsx`, `src/Institutional.tsx` e os componentes relacionados à tarefa. Execute `npm ci`, `npm run dev` e `npm run build`. Preserve a direção visual aprovada e limite os ajustes ao escopo solicitado; publicação e conexões externas exigem autorização explícita

## Preservação e licenças

O repositório preserva o código atual e os assets do projeto. Dependências instaladas, builds, evidências locais de QA, ferramentas privadas, planos históricos e prompts completos de terceiros em `REFERENCE/` ficam fora do Git, sem serem apagados da pasta original

Consulte [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Os componentes React Bits são distribuídos somente como parte deste site, sujeitos à licença própria. Nenhuma licença geral adicional é concedida ao código original deste projeto por este README

## Deploy (jv-server)

O site roda em Docker (build do Vite + nginx) atrás do Caddy compartilhado do servidor, em `prismaassist.com` e `www.prismaassist.com`. O sistema fica em `app.prismaassist.com` (repositório `prisma-assist`).

No clone de produção, na `main`:

```sh
./deploy.sh            # git pull, build, sobe e confere o site
./deploy.sh status     # estado do container e checagem pública
./deploy.sh logs       # logs do nginx
```

O container entra na rede `infra_default` com o alias `prismaassist-site`; o bloco correspondente fica no `~/caddy/Caddyfile` do servidor
