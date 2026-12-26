# tiagofga.github.io

Portal pessoal e acadêmico de **Tiago Alves de Oliveira**, reunindo pesquisa, ensino, extensão, software, recursos técnicos e o acervo histórico da trajetória docente.

> **Status atual (2026-12-26):** portal Astro publicado em [tiagofga.com.br](https://tiagofga.com.br), via GitHub Pages. Vercel permanece como preview. A próxima fase combina estabilização, inventário acadêmico, reconstrução das disciplinas de programação e uma prova de conceito isolada de Cloudflare Workers Static Assets.

## Objetivo

O site funciona como ponto central da presença acadêmica e técnica, com estes princípios:

- apresentar pesquisa, ensino, extensão e software em uma arquitetura única;
- destacar disciplinas atuais sem misturá-las ao acervo histórico;
- preservar a trajetória docente sem manter dependência do Joomla;
- manter projetos independentes em seus próprios repositórios/sites;
- editar conteúdo como dados estruturados e Markdown/MDX;
- manter deploy estático, baixo custo e pouca manutenção operacional.

## Arquitetura

```text
tiagofga.com.br / tiagofga.github.io
│
├── Início
├── Sobre
├── Pesquisa
├── Publicações
├── Ensino
│   ├── disciplinas atuais
│   │   ├── Inteligência Artificial · 2026/2
│   │   └── LIPC · 2026/2
│   ├── recursos educacionais
│   └── acervo histórico
│       ├── UNIFOR-MG
│       ├── UEMG
│       │   └── 2015 · 7 disciplinas migradas
│       └── CEFET-MG
├── Extensão
│   ├── projetos
│   ├── cursos
│   └── oficinas
├── Software
│   └── projetos selecionados
├── Recursos
│   ├── artigos
│   ├── tutoriais
│   ├── notas técnicas
│   └── minicursos
└── Contato
```

## Stack

- **Astro** para geração estática;
- **TypeScript** para configuração e componentes;
- **Markdown/MDX** para conteúdo;
- **CSS** próprio com identidade visual tecnológica azul + verde;
- **tema claro/escuro** sem dependência externa, com preferência persistida no navegador;
- **GitHub Actions** para CI e deploy;
- **GitHub Pages** para publicação;
- **Vercel Preview** para revisão visual de branches/PRs;
- **Cloudflare** para DNS e camada de borda;
- **Cloudflare R2** planejado para o acervo binário histórico;
- **Cloudflare Workers Static Assets** em avaliação experimental, sem mudança de produção aprovada.

## Páginas institucionais

O núcleo institucional do portal agora possui páginas próprias para:

- `/sobre/` — trajetória acadêmica, formação e áreas de atuação;
- `/pesquisa/` — linhas de pesquisa, projetos e conexão com software e publicações;
- `/contato/` — canais profissionais e acadêmicos, sem publicar identificadores ainda não validados.

Essas páginas substituem o uso de âncoras genéricas da homepage para funções institucionais principais.

## Publicações

A rota `/publicacoes/` foi criada como área própria de produção acadêmica, inicialmente organizada em:

- periódicos;
- conferências e congressos;
- datasets e artefatos.

Os registros individuais ainda serão importados e validados antes da publicação definitiva.

## Extensão, software e recursos

A segunda etapa do portal adiciona áreas próprias para:

- `/extensao/` — projetos, cursos, oficinas e ações com a comunidade;
- `/software/` — catálogo curado de projetos representativos de ensino e pesquisa;
- `/recursos/` — artigos, tutoriais, notas técnicas e minicursos.

O catálogo de software não replica automaticamente todos os repositórios do GitHub. A área de Recursos segue política editorial própria e só republicará conteúdo legado após revisão técnica.

## Ensino

A área de ensino está sendo organizada em duas camadas claramente separadas.

### Disciplinas e transição semestral

O código publicado ainda apresenta o semestre **2026/2**:

- **Inteligência Artificial** — projeto [EC-IA](https://ia.tiagofga.com.br/); os links antigos no código devem ser atualizados;
- **Laboratório de Introdução à Programação de Computadores (LIPC)** — integração ao portal em definição.

A próxima atualização deve arquivar as ofertas de 2026/2 e preparar 2027/1, sem apagar recursos de acesso permanente. Prioridade de preparação: PC e LPC. As ofertas ativas devem ser exibidas primeiro na homepage e na rota:

```text
/ensino/
```

### Reconstrução das disciplinas de programação

Prioridade de desenvolvimento: Programação de Computadores (PC) e seu laboratório (LPC), seguidos de Introdução à Programação de Computadores (IPC) e LIPC. A oferta efetiva, ementas, cargas horárias e linguagem de programação devem ser confirmadas a partir dos planos oficiais.

- Um projeto/repositório por família de disciplina, integrando teoria e laboratório sem misturar seus planos e atividades; nomes de trabalho: `EC-PC` e `EC-IPC`.
- Reaproveitar o padrão editorial e técnico de EC-IA: documentação, Beamer, exemplos executáveis, estudos guiados, exercícios, notas visuais e avaliações formativas.
- Planejar os laboratórios com BOCA, Docker, casos de teste e feedback reproduzível; manter gabaritos, avaliações restritas e registros de estudantes fora dos repositórios públicos.
- O portal principal cataloga e vincula projetos independentes, sem replicar suas páginas.

### Acervo histórico

O conteúdo legado é apresentado por instituição, ano e disciplina, sempre identificado como histórico.

A migração da **UEMG 2015** está estruturalmente concluída no portal, com sete disciplinas:

- Estrutura de Dados II;
- Lógica Digital;
- Sistemas Digitais;
- Introdução à Engenharia da Computação;
- Princípios de Desenvolvimento de Algoritmos;
- Inteligência Artificial;
- Linguagens e Programação de Compiladores.

Os arquivos físicos continuam temporariamente associados ao legado. A migração definitiva para `arquivos.tiagofga.com.br` será feita somente após a criação da infraestrutura de armazenamento.

## Estrutura principal

```text
.
├── .github/
│   └── workflows/
│       ├── astro-ci.yml
│       ├── commitlint.yml
│       └── deploy-pages.yml
├── src/
│   ├── content/
│   │   └── ensino/
│   ├── layouts/
│   ├── pages/
│   │   └── ensino/
│   │       └── acervo/
│   └── styles/
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── README.md
├── CHANGELOG.md
├── MIGRATION_STATUS.md
└── ROADMAP.md
```

Os arquivos legados da raiz ainda podem permanecer durante a transição. Eles só devem ser removidos após validação final do portal Astro e do fluxo de publicação.

## Interface e acessibilidade

A Etapa 3 inicia a consolidação do design system e da navegação:

- Header e Footer foram extraídos para componentes Astro reutilizáveis;
- títulos de seção começaram a usar um componente comum;
- o menu principal possui navegação mobile expansível;
- o menu informa estado com `aria-expanded` e pode ser fechado com `Escape`;
- foi adicionado link de salto para o conteúdo principal;
- estados de foco visível foram padronizados;
- `prefers-reduced-motion` é respeitado;
- o controle de tema mantém rótulo acessível sincronizado com o estado.

A componentização continuará progressivamente para cards, breadcrumbs, callouts e listas de materiais.

## Internacionalização e metadados

A Etapa 4 implementa a primeira versão funcional do portal bilíngue e da camada de metadados:

- Português permanece na raiz do site;
- Inglês passa a utilizar o prefixo `/en/`;
- o seletor `PT / EN` navega entre páginas equivalentes quando existe tradução;
- páginas históricas sem tradução mantêm o idioma alternativo indisponível;
- cada página recebe `canonical`;
- páginas traduzidas recebem `hreflang` e `x-default`;
- Open Graph e Twitter Card são gerados pelo layout base;
- JSON-LD descreve a página, o site e o perfil acadêmico;
- `favicon.svg` e `social-card.svg` passam a fazer parte dos assets globais.

O domínio canônico acompanha o valor de `site` no Astro: `https://tiagofga.com.br`. O corte de domínio já ocorreu; a preservação das URLs e dos downloads antigos permanece pendente.

## Fechamento visual

O fechamento visual do portal está sendo tratado em uma etapa própria antes da migração ampla do acervo legado até 2025.

Nesta etapa:

- páginas institucionais em Português passam a compartilhar um hero interno comum;
- navegação principal destaca visualmente a seção ativa;
- cards, espaçamentos, títulos e estados de interação passam a seguir um ritmo comum;
- a homepage recebe ajustes de hierarquia visual e consistência entre seções;
- o rodapé deixa de exibir placeholders genéricos de Lattes e ORCID até validação dos links oficiais;
- tema claro e escuro continuam utilizando os mesmos componentes e tokens.

A versão em inglês deve evoluir em paridade com o português para perfil, pesquisa, publicações e colaboração internacional; materiais históricos podem permanecer em português.

## SEO, AdSense e cutover

O portal de produção utiliza `https://tiagofga.com.br`, hospedado no GitHub Pages.

Implementado nesta etapa:

- `site` do Astro configurado como `https://tiagofga.com.br`;
- canonical, Open Graph, Twitter Card e JSON-LD usam o domínio personalizado;
- `robots.txt` e `sitemap.xml`;
- política de privacidade em Português e Inglês;
- suporte opcional a Google Search Console por variável de ambiente;
- integração do script do Google AdSense desativada por padrão;
- `ads.txt` gerado a partir do publisher ID configurado;
- variáveis documentadas em `.env.example`.

### Ativação do AdSense

A publicidade permanece **desativada por padrão**. Para ativar após a conta estar pronta:

```env
PUBLIC_GOOGLE_ADSENSE_CLIENT=ca-pub-0000000000000000
PUBLIC_GOOGLE_ADSENSE_PUBLISHER_ID=pub-0000000000000000
PUBLIC_ENABLE_ADSENSE=true
```

Os identificadores acima são apenas exemplos de formato e nunca devem ser publicados como valores reais.

Antes de habilitar anúncios para tráfego sujeito às regras europeias, deve ser configurada uma CMP certificada pelo Google conforme a região e o tipo de publicidade.

### Domínio e infraestrutura experimental

O cutover para `tiagofga.com.br` já ocorreu. Os links Phoca/Joomla de 2015 ainda precisam ser recuperados ou substituídos: a auditoria de código identificou 26 URLs de download direto em três disciplinas, além de links históricos e genéricos. Não houve verificação HTTP individual de todos os links.

A prova de conceito será executada em `feat/cloudflare-workers-deployment`, com um endereço experimental `workers.dev` e o build estático `dist/`. GitHub Pages e Vercel devem continuar ativos durante os testes. Validar roteamento, PT/EN, tema, SEO, 404, redirects, previews, variáveis públicas, desempenho e rollback antes de qualquer alteração no DNS.

Nenhum adaptador SSR ou alteração de framework é necessária para esse experimento. R2 continua independente da escolha da hospedagem. Avaliar efeitos sobre URLs `tiagofga.github.io/<projeto>/` antes de mover o domínio principal.

Referências oficiais:

- [Workers Static Assets — migração de GitHub Pages](https://developers.cloudflare.com/workers/static-assets/migration-guides/github-pages-to-workers/)
- [Workers Static Assets — migração de Vercel](https://developers.cloudflare.com/workers/static-assets/migration-guides/vercel-to-workers/static-site/)
- [Cloudflare R2](https://developers.cloudflare.com/r2/)

## Desenvolvimento local

Requisitos:

- Node.js 22 ou superior;
- npm.

Instalação:

```bash
npm install
```

Servidor local:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Preview local:

```bash
npm run preview
```

## CI, preview e publicação

O fluxo esperado é:

```text
branch
  ↓
Pull Request
  ↓
Astro CI + Commitlint + Vercel Preview
  ↓
revisão
  ↓
merge em main
  ↓
Deploy Astro to GitHub Pages
  ↓
tiagofga.com.br
```

O `main` é protegido por ruleset com Pull Request obrigatório, resolução de conversas, status check `build`, bloqueio de force push e exclusão.

## Conventional Commits

Formato:

```text
<type>(<scope opcional>): <descrição>
```

Exemplos:

```text
feat(teaching): add current and historical teaching hub
feat(archive): migrate remaining UEMG 2015 disciplines
fix(pages): update artifact upload action
docs(roadmap): update migration status
ci(pages): deploy Astro build to GitHub Pages
```

## Conteúdo legado

SQL, backups Joomla e Phoca Download são fontes de migração, não dependências permanentes do novo portal.

Política:

- preservar metadados e contexto acadêmico relevantes;
- manter conteúdo histórico explicitamente identificado;
- preservar URLs históricas por redirect quando possível;
- não publicar automaticamente provas, notas, dados de alunos ou material restrito;
- revisar tecnicamente artigos e tutoriais antes de republicar;
- não antecipar URLs de armazenamento ainda inexistentes.

## Inventário acadêmico e tecnológico

Antes de uma migração ampla, catalogar backups locais de Joomla/SQL/Phoca e Moodle (se disponíveis), repositórios GitHub, materiais locais, Drive e produção científica. Registrar instituição, disciplina, período, tipo, caminho original, tamanho, SHA-256, duplicidade, disponibilidade, licença/permissão, classificação editorial e destino.

A coleta deve ser inicialmente somente leitura; preservar os originais e manter inventários com caminhos privados, dados de estudantes ou informações restritas localmente. Publicar apenas metadados e arquivos autorizados após curadoria. Não migrar automaticamente avaliações, notas, credenciais ou dados pessoais.

## Arquivos históricos

O armazenamento definitivo dos binários será separado do repositório do portal.

Destino planejado:

```text
Cloudflare R2
      ↓
arquivos.tiagofga.com.br
```

Até essa infraestrutura existir, os metadados permanecem vinculados ao legado; isso não garante que os downloads ainda funcionem. A publicação de cada arquivo depende de recuperação, curadoria e verificação de integridade.

## CMS visual

O objetivo continua sendo oferecer uma experiência de edição próxima a WYSIWYG sem manter Joomla/PHP/MySQL apenas para gerenciamento de conteúdo.

O CMS deverá:

- operar sobre Git;
- editar Markdown/MDX e metadados;
- criar branch/commit;
- permitir preview antes do merge;
- manter o repositório como fonte de verdade.

## Projetos relacionados

- [EC-IA](https://github.com/tiagofga/EC-IA) — recurso educacional aberto de Inteligência Artificial;
- [Estruturas de Dados e Algoritmos em C](https://github.com/tiagofga/Estruturas-de-Dados-e-Algoritmos-em-C);
- [MLP](https://github.com/tiagofga/mlp) — implementação acadêmica de perceptron multicamadas em C++;
- [Drug-CNN](https://github.com/tiagofga/drug-cnn) — deep learning aplicado à descoberta de fármacos.

## Documentação do projeto

- [ROADMAP.md](./ROADMAP.md) — fases e próximos passos;
- [MIGRATION_STATUS.md](./MIGRATION_STATUS.md) — estado operacional da migração;
- [CHANGELOG.md](./CHANGELOG.md) — registro das principais mudanças.

## Licença e conteúdo

Código, materiais acadêmicos e documentos podem possuir condições de uso distintas. A política de licenciamento do portal e do acervo será consolidada antes da migração definitiva dos arquivos históricos.
