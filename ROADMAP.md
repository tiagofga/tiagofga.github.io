# Roadmap — tiagofga.com.br

Este roadmap organiza a migração do site pessoal legado para um portal acadêmico estático, versionado e de baixa manutenção.

O objetivo não é restaurar o Joomla, mas **preservar seu conteúdo e sua história em uma arquitetura moderna**.

## Auditoria de segurança — 29/12/2026

**Status: etapa de reforço concluída; manutenção contínua.**

- [x] Remediação npm e Astro 7.5.3 (PRs #28 e #39); último Security CI da main registrou zero vulnerabilidades (run 52437014179).
- [x] Dependabot semanal (PR #29), Security CI, Dependency Review e CodeQL (PRs #40–#43).
- [x] Build CI na branch experimental (PR #44), SHA pinning (PRs #45–#46), ajuste Commitlint (PRs #47–#48).
- [x] Atualizações de Actions (PRs #30–#33), correção de SHA transitivo no Pages (PR #49) e sincronização Cloudflare (PR #50).
- [x] Deployment GitHub Pages confirmado com sucesso após a correção (run 52435581047).
- [x] SECURITY.md e documentação dos overrides temporários (PRs #51–#52).
- [x] Rulesets, política de SHA obrigatório e revisão manual dos painéis de alertas confirmados pelo titular; contagens dos painéis não verificadas independentemente.

Riscos residuais: overrides SVGO fora dos intervalos upstream, cobertura não exaustiva do CodeQL e auditoria npm dependente das informações disponíveis no momento da execução. Revisar alertas continuamente e remover overrides quando houver suporte upstream. Esta etapa não constitui certificação de segurança.

**Próxima frente:** v0.2.1 — limpeza editorial PT/EN, preservando acervo e conteúdo factual. A migração de produção para Cloudflare continua condicionada à validação e aprovação explícita.

## Plano de execução revisado — 29/12/2026

Este plano prevalece sobre as prioridades anteriores; as fases detalhadas abaixo permanecem como backlog histórico e técnico. Versões são propostas, não releases confirmadas nem prazos.

| Versão | Frente | Prioridade |
| --- | --- | --- |
| v0.2.1 | Limpeza editorial, estabilização e migração de conteúdo histórico | P0 |
| v0.3.0 | Cloudflare Workers em produção | P0 |
| v0.4.0 | Identidade visual e arquitetura | P1 |
| v0.5.0 | Ensino 2027/1 | P1 |
| v0.6.0 | Acervo Hostinger e R2 | P1 |
| v0.7.0 | Pesquisa e perfil acadêmico | P2 |
| v0.8.0 | Recursos e conteúdo editorial | P2 |
| v0.9.0 | CMS e automação | P3 |
| v1.0.0 | Consolidação | P3 |

### v0.2.1 — Limpeza editorial e migração de conteúdo histórico

- [ ] Inventariar todas as seções de próximos eventos, atividades, cursos e projetos em PT/EN.
- [ ] Remover itens futuros provisórios, datas fictícias e promessas desatualizadas; substituir por texto neutro editável, sem inventar fatos.
- [ ] Exemplo: "Novas atividades acadêmicas serão divulgadas nesta seção."
- [ ] Centralizar textos provisórios em arquivos de conteúdo para atualização pelo titular.
- [ ] Arquivar ofertas 2026/2 sem excluir materiais; corrigir links EC-IA e sinalizar downloads indisponíveis.
- [ ] Revisar linguagem genérica, promocional ou repetitiva; privilegiar voz autoral.
- [ ] Atualizar README e documentação.

#### Migração cronológica do acervo Joomla

Separar a migração editorial da migração física. Nesta versão, recuperar páginas, ementas, bibliografias, cronogramas e metadados públicos por instituição, ano, semestre e disciplina. Preservar IDs Phoca e caminhos originais como dados de catálogo, sem prometer disponibilidade dos arquivos. Não publicar SQL bruto, dados pessoais ou material restrito.

| Entrega | Registros identificados | PR | Estado |
| --- | ---: | --- | --- |
| Migração UEMG 2015 | 84 | #60 | Catálogo e sete páginas integrados; revisão das fontes e registros complementares pendente |
| Migração CEFET-MG 2015 | 51 | #62 | Integrado |
| Migração UEMG 2016 | 93 | #63 | Integrado; revisão das fontes pendente |
| Migração CEFET-MG 2016 | 76 | #64 (proposto) | Seis páginas e catálogo preparados; revisão das fontes e CI pendentes; downloads na v0.6.0 |
| Migração UEMG 2017 | A conferir | A definir | Pendente |
| Migração do acervo 2018 | A conferir | A definir | Pendente |
| Consolidação do catálogo histórico | A conferir | A definir | Pendente |

A sequência é inicial, não exaustiva: incluir outros anos e instituições conforme as fontes. A recuperação dos artigos técnicos pode começar pelo inventário, com revisão e republicação na v0.8.0.

**Critério de conclusão editorial:** páginas e metadados públicos recuperados e revisados, navegação interna funcional e indisponibilidade dos arquivos indicada claramente. Links de download legados, resolução de URLs, recuperação física e redirects de downloads ficam para v0.6.0; não bloqueiam os PRs editoriais. Não criar links de download sem destino verificado.

### v0.3.0 — Cloudflare Workers

- [x] PoC publicada; consentimento granular e otimização de analytics implementados (PRs #25 e #26).
- [x] Lighthouse em laboratório: Performance 91 → 97, TBT 387 → 190,5 ms.
- [x] PageSpeed Insights mobile e desktop com avaliação positiva relatada pelo titular; valores exatos não registrados.
- [ ] Confirmar coleta CWA/GA4 pós-deploy, retenção GA4 e navegações curtas; repetir teste com ambos autorizados.
- [ ] Documentar rollback e preservar GitHub Pages durante estabilização; manter Vercel Preview.
- [ ] Separar configuração de produção e preview, revisar noindex, canonical, robots e sitemap.
- [ ] Preparar PR de produção; após aprovação explícita, associar domínio principal ao Worker e redirecionar www para apex preservando caminho e query.
- [ ] Validar DNS, DNSSEC, TLS, redirects, indexação e analytics no hostname oficial.
- [ ] Desativar pipelines redundantes somente após estabilização.

### v0.4.0 — Identidade visual acadêmica

- [ ] Selecionar referências reais de sites acadêmicos e aprovar direção visual antes de implementar.
- [ ] Adotar minimalismo acadêmico/editorial como conceito inicial: fotografia profissional, tipografia, conteúdo e hierarquia visual.
- [ ] Reduzir aparência de site gerado por IA: excesso de cards, badges, gradientes, ícones decorativos, cantos arredondados, animações e linguagem de startup.
- [ ] Redesenhar homepage, cabeçalho, rodapé e páginas internas; preservar Astro, PT/EN, tema claro/escuro e privacidade.
- [ ] Centralizar dados, tokens, componentes e metadados; avaliar Content Collections e fontes locais.
- [ ] Validar mobile, acessibilidade WCAG, desempenho e consistência visual em ambos os temas.

### v0.5.0 — Ensino 2027/1

- [ ] Priorizar PC/LPC em paralelo às demais frentes; um repositório por família, teoria e laboratório separados internamente.
- [ ] Confirmar ementas e recuperar materiais; preparar planos, aulas, exemplos, exercícios e avaliações.
- [ ] Preparar BOCA/Docker, testes e feedback; manter gabaritos e dados de alunos privados.
- [ ] Publicar EC-PC e integrar ao portal; posteriormente reconstruir EC-IPC (IPC/LIPC).
- [ ] Atualizar links AEDS, MLP e EC-IA; separar ofertas atuais e históricas.

### v0.6.0 — Acervo Hostinger e R2

- [x] Titular informa possuir ZIPs do SQL e dos arquivos da Hostinger; integridade e cobertura ainda não verificadas.
- [ ] Inventariar backups localmente, verificar integridade, preservar originais e não executar código legado.
- [ ] Reutilizar os catálogos editoriais da v0.2.1 e mapear Phoca Download para arquivos físicos; completar lacunas de metadados quando necessário.
- [ ] Identificar duplicados por SHA-256, arquivos ausentes, órfãos e corrompidos; gerar manifesto CSV/JSON.
- [ ] Classificar atual, histórico, atualizável, restrito e candidato a descarte; não publicar backups, credenciais, notas ou dados pessoais.
- [ ] Configurar R2 e domínio de arquivos; migrar piloto UEMG 2015, validar hashes e downloads antes de ampliar.
- [ ] Recuperar acervo UNIFOR-MG, UEMG e CEFET-MG; preservar datas, fontes, licenças e URLs antigas por redirects quando possível.
- [ ] Associar destinos R2 verificados aos catálogos existentes, implementar links definitivos e redirects de downloads, testar integridade e disponibilidade.

**Critério de conclusão física:** arquivos recuperados e conferidos, direitos de redistribuição verificados, downloads publicados e funcionais via R2 e redirects legados validados quando viáveis.

### v0.7.0 — Pesquisa e perfil

- [ ] Atualizar biografia PT/EN, fotografia e identificadores acadêmicos verificados (ORCID, Lattes, Scholar, GitHub).
- [ ] Consolidar linhas de pesquisa, projetos, colaborações, publicações, DOIs, datasets, software e extensão.

### v0.8.0 — Recursos editoriais

- [ ] Recuperar artigos, tutoriais, dicas e minicursos do Joomla; revisar tecnicamente e preservar datas originais e de revisão.
- [ ] Citar fontes e licenças de terceiros; avaliar AdSense e afiliados discretos em etapa separada, sem ativação automática.

### v0.9.0 — CMS e automação

- [ ] Avaliar Pages CMS e Decap CMS; Git como fonte de verdade.
- [ ] Definir schemas e edição pelo navegador com preview; automatizar validação de links e sitemap; documentar fluxo editorial.

### v1.0.0 — Consolidação

- [ ] Auditar acessibilidade, SEO, privacidade, links, downloads e Core Web Vitals de campo.
- [ ] Consolidar documentação, changelog, manutenção e release estável.

### Sequência de PRs proposta

| Branch | Entrega |
| --- | --- |
| `docs/roadmap-2027` | Planejamento revisado |
| `fix/editorial-cleanup` | Limpeza editorial PT/EN |
| `feat/migration-*` | Migração cronológica de páginas e catálogos históricos |
| `feat/cloudflare-production` | Preparação do cutover |
| `feat/academic-design-system` | Renovação visual |
| `refactor/content-architecture` | Conteúdo centralizado |
| `feat/legacy-inventory` | Ferramentas de inventário local |
| `feat/r2-archive` | Acervo público validado |

Inventário e PC/LPC podem começar imediatamente em paralelo. Nenhum PR deve ser mesclado automaticamente; alterações de DNS exigem aprovação específica.

## Prioridades anteriores — 2026-12-26 (registro histórico)

As fases abaixo preservam o planejamento original. A execução passa a seguir frentes independentes e PRs pequenos:

| Prioridade | Frente | Entrega |
| --- | --- | --- |
| P0 | Inventário acadêmico | Catálogo local e relatório das fontes disponíveis |
| P0 | Estabilização pós-cutover (v0.2.1, proposta) | Links EC-IA, documentação, CI, ambiente e tratamento de downloads indisponíveis |
| P0 | Prova de conceito Cloudflare | Deploy experimental sem alteração de DNS |
| P1 | PC/LPC | Preparação para 2027/1, conteúdo e infraestrutura de laboratório |
| P1 | Arquitetura e identidade (v0.3.0 / v0.4.0, propostas) | Dados centralizados, componentes, tema, perfil e produção científica |
| P2 | IPC/LIPC | Reconstrução integrada de teoria e laboratório |
| P2 | Acervo (v0.5.0, proposta) | Migração validada para R2 e preservação de URLs |
| P3 | Expansão editorial (v0.6.0 / v1.0.0, propostas) | CMS, recursos, extensão, validação e consolidação |

As versões são marcos propostos, não releases ou compromissos de prazo. A prova de conceito da infraestrutura não deve bloquear a preparação das disciplinas.

## Visão de destino

```text
Edição
  │
  ├── Git / Markdown / MDX
  └── CMS visual baseado em Git
          ↓
        GitHub
          ↓
     branch + PR
       ↙      ↘
GitHub Actions  Vercel Preview
     CI         revisão visual
       \      /
         merge
           ↓
          main
           ↓
   deploy de produção
           ↓
    tiagofga.com.br

Arquivos históricos e binários
           ↓
     Cloudflare R2
           ↓
arquivos.tiagofga.com.br
```

Projetos educacionais e de software continuam independentes e são integrados pelo portal por metadados e links. A figura mostra o fluxo atual (GitHub Pages e Vercel). Workers Static Assets é candidato para unificar publicação e previews; R2 permanece separado. A adoção definitiva depende da prova de conceito.

---

## Fase 0 — Segurança e governança

**Status: concluída**

- [x] proteger `main` com ruleset;
- [x] exigir Pull Request;
- [x] bloquear force push;
- [x] bloquear exclusão do `main`;
- [x] exigir resolução de conversas;
- [x] exigir status check `build`;
- [x] criar branch `feat/astro-migration-2015`;
- [x] manter o site publicado intacto durante a migração;
- [x] validar o primeiro PR de ponta a ponta;
- [x] consolidar squash/rebase como métodos permitidos pelo ruleset.

**Critério de saída:** nenhum trabalho de migração depende de commits diretos no `main`.

---

## Fase 1 — Fundação Astro e design system

**Status: em andamento**

- [x] inicializar Astro;
- [x] configurar build estático;
- [x] criar layout base;
- [x] criar primeira versão da identidade tecnológica azul + verde;
- [x] criar homepage piloto;
- [x] criar protótipo da área de Ensino com separação entre disciplinas atuais e acervo;
- [x] destacar IA e LIPC como disciplinas atuais de 2026/2 no protótipo;
- [x] criar página Sobre;
- [x] criar página Contato;
- [x] integrar Sobre, Pesquisa e Contato à navegação e homepage;
- [x] consolidar base de tokens de espaçamento, raios e estados visuais;
- [ ] revisar e simplificar CSS legado/duplicado após fechamento visual;
- [ ] centralizar dados de perfil, navegação, projetos, disciplinas e links sociais;
- [ ] definir Content Collections e metadados validados;
- [ ] carregar fontes locais e consolidar tokens semânticos de tema;
- [ ] integrar retrato profissional e identificadores acadêmicos validados;
- [ ] criar componentes reutilizáveis:
  - [x] Header;
  - [x] Footer;
  - [x] Hero interno / PageHero;
  - [ ] Hero da homepage como componente reutilizável;
  - [ ] ProjectCard;
  - [x] SectionHeading;
  - [ ] ArchiveCard;
  - [ ] MaterialList;
  - [ ] Breadcrumb;
  - [ ] Callout;
- [x] implementar tema claro/escuro;
- [x] implementar PT/EN nas páginas institucionais principais;
- [ ] traduzir seletivamente páginas históricas quando houver valor editorial;
- [x] migrar favicon, social card e metatags;
- [x] implementar base de acessibilidade: skip link, foco visível, labels e reduced motion;
- [ ] revisar acessibilidade WCAG de forma completa;
- [x] implementar menu mobile e consolidar responsividade do cabeçalho;
- [ ] revisar responsividade completa de todas as páginas;
- [ ] revisar visualmente todas as páginas em claro/escuro antes do acervo até 2025.

**Critério de saída:** homepage e páginas internas utilizam componentes e tokens comuns, sem CSS ad hoc relevante.

---

## Fase 2 — Piloto de acervo: UEMG 2015

**Status: em andamento**

### UEMG 2015

- [x] migrar Inteligência Artificial;
- [x] migrar Estrutura de Dados II;
- [x] migrar Sistemas Digitais;
- [x] migrar Lógica Digital;
- [x] migrar Introdução à Engenharia da Computação;
- [x] migrar Princípios de Desenvolvimento de Algoritmos;
- [x] migrar Linguagens e Programação de Compiladores;
- [x] manter todas as disciplinas exclusivamente como acervo histórico;
- [x] catalogar 84 registros do SQL principal e preservar IDs e caminhos originais (PR #60);
- [ ] reconciliar ementas e registros complementares com as fontes;
- [ ] tratar links e arquivos exclusivamente na v0.6.0;
- [ ] validar todos os arquivos físicos;
- [ ] decidir localização definitiva dos PDFs;
- [ ] substituir endpoints Phoca por URLs permanentes;
- [ ] registrar redirects da URL Joomla antiga;
- [ ] revisar conteúdo visualmente;
- [ ] validar SEO e canonical;
- [x] usar o piloto como base para as demais disciplinas de 2015.

### Automação

- [ ] criar extrator SQL Joomla → estrutura intermediária;
- [ ] criar mapeamento Phoca → arquivo físico;
- [ ] gerar relatório de:
  - [ ] arquivo encontrado;
  - [ ] arquivo ausente;
  - [ ] duplicado;
  - [ ] órfão;
  - [ ] maior que o limite do host;
- [ ] gerar Markdown inicial automaticamente;
- [ ] manter etapa de curadoria humana antes da publicação.

**Critério de saída editorial:** uma disciplina pode ser catalogada de forma reproduzível, sem depender da disponibilidade dos arquivos físicos. Os itens físicos desta fase pertencem à v0.6.0.

---

## Fase 3 — Migração do acervo docente

### UNIFOR-MG

- [ ] 2014;
- [ ] Laboratório de Programação IV;
- [ ] Sistemas Operacionais;
- [ ] separar avaliações/notas de conteúdo público.

### UEMG

- [x] 2015 — estrutura das 7 disciplinas migrada;
- [ ] 2016;
- [ ] 2017;
- [ ] 2018.

### CEFET-MG

- [ ] 2015 — revisar três páginas e 51 registros catalogados no PR de migração; arquivos físicos na v0.6.0;
- [ ] validar material 2016-2017 já presente no Phoca;
- [ ] importar material pós-2017;
- [x] separar disciplinas atuais de acervo histórico na arquitetura de navegação;
- [ ] excluir documentos administrativos, listas de estudantes, notas e material restrito.

### Política editorial

Para cada material:

- [ ] **atual** — permanece como recurso ativo;
- [ ] **histórico** — preservado com data e contexto;
- [ ] **atualizável** — conteúdo antigo que merece nova versão;
- [ ] **restrito** — não publicar;
- [ ] **descartar** — duplicado, corrompido ou sem valor documental.

**Critério de saída:** o acervo docente está navegável por instituição, ano e disciplina.

---

## Fase 4 — Pesquisa, extensão e software

### Pesquisa

- [x] criar página de Pesquisa;
- [x] estruturar linhas de pesquisa;
- [ ] revisar e consolidar linhas de pesquisa com metadados definitivos;
- [ ] projetos em andamento;
- [ ] projetos concluídos;
- [x] criar rota e menu de Publicações;
- [ ] importar e validar metadados de publicações;
- [ ] publicações;
- [ ] datasets e DOIs;
- [ ] relações entre projeto, artigo, software e dados.

### Extensão

- [x] criar página de Extensão;
- [x] estruturar projetos, cursos e oficinas;
- [ ] importar e validar ações específicas;
- [ ] ações com comunidade externa;
- [ ] materiais públicos.

### Software

- [x] criar página de Software;
- [x] EC-IA;
- [x] Estruturas de Dados e Algoritmos em C;
- [x] MLP;
- [x] Drug-CNN;
- [ ] selecionar outros repositórios representativos;
- [ ] evitar catálogo automático de todos os repositórios.

**Critério de saída:** o portal representa de forma equilibrada pesquisa, ensino, extensão e software.

---

## Fase 5 — Recursos, artigos e dicas

- [ ] inventariar artigos antigos;
- [ ] inventariar dicas técnicas;
- [ ] inventariar minicursos;
- [ ] revisar tecnicamente antes de republicar;
- [x] criar página de Recursos;
- [x] criar categorias:
  - [x] Artigos;
  - [x] Tutoriais;
  - [x] Notas técnicas;
  - [x] Minicursos;
- [ ] preservar data original;
- [ ] registrar data de revisão quando houver atualização;
- [ ] migrar “Pode uma máquina pensar?” com enquadramento histórico/editorial adequado.

**Critério de saída:** conteúdo editorial antigo útil é recuperado sem perpetuar informação técnica obsoleta.

---

## Fase 6 — CMS visual / WYSIWYG

- [ ] avaliar Pages CMS;
- [ ] avaliar Decap CMS;
- [ ] avaliar TinaCMS somente se houver ganho claro;
- [ ] definir schemas para:
  - [ ] projetos;
  - [ ] disciplinas;
  - [ ] artigos;
  - [ ] recursos;
  - [ ] publicações;
- [ ] permitir criação/edição pelo navegador;
- [ ] manter Git como fonte de verdade;
- [ ] validar preview antes de publicar.

**Critério de saída:** conteúdo cotidiano pode ser atualizado sem editar Astro ou HTML manualmente.

---

## Fase 7 — Arquivos e armazenamento

- [ ] medir tamanho total do acervo público;
- [ ] listar arquivos individuais grandes;
- [x] adotar object storage separado do repositório do portal;
- [x] definir Cloudflare R2 como destino preferencial do acervo;
- [x] reservar o padrão de domínio `arquivos.tiagofga.com.br`;
- [ ] criar bucket e política de acesso;
- [ ] definir estrutura estável de caminhos por instituição/ano/disciplina;
- [ ] migrar os arquivos da disciplina piloto;
- [ ] evitar versionar arquivos binários redundantes no repositório principal;
- [ ] definir URLs permanentes;
- [ ] verificar integridade por SHA-256 para arquivos migrados.

**Critério de saída:** estratégia de arquivos suporta todo o acervo sem comprometer o repositório do portal.

---

## Fase 8 — SEO, redirects e domínio

- [ ] construir mapa URL antiga → URL nova;
- [ ] implementar redirects 301 quando tecnicamente possível;
- [ ] preservar páginas antigas com tráfego relevante;
- [x] adicionar canonical;
- [x] sitemap.xml;
- [x] robots.txt;
- [x] Open Graph;
- [x] Twitter/X cards;
- [x] structured data base para WebPage/ProfilePage, WebSite e Person;
- [ ] revisar structured data específico conforme novos tipos de conteúdo forem adicionados;
- [x] configurar domínio canônico `https://tiagofga.com.br` no Astro;
- [x] realizar cutover do domínio principal para GitHub Pages;
- [ ] corrigir links legados do Joomla e links antigos de EC-IA (usar `https://ia.tiagofga.com.br/`);
- [ ] avaliar sitemap automático, social card raster e metadados acadêmicos;
- [ ] validar DNS, TLS e DNSSEC via Cloudflare.

**Critério de saída:** mudança de plataforma não quebra navegação histórica nem indexação relevante.

---

## Fase 9 — Privacidade e observabilidade

- [x] criar/revisar política de privacidade base em PT/EN;
- [x] revisar política PT/EN, inventário de armazenamento, direitos e serviços na branch experimental;
- [ ] validar canal de contato direto do responsável e mecanismos contratuais de tratamento internacional;
- [ ] confirmar retenção efetiva de eventos/usuários no GA4 (meta proposta: 2 meses);
- [x] implementar consentimento granular, versionado e com expiração de 180 dias; limitar novos cookies GA4 a 180 dias;
- [ ] validar consentimento granular em navegador após deploy do PR dedicado;
- [x] cadastrar Cloudflare Web Analytics e GA4 em ambiente experimental separado;
- [x] implementar integração por variáveis de build, desativação padrão e hostname autorizado;
- [x] implementar consentimento básico de analytics PT/EN e atualizar política base;
- [x] configurar variáveis no Workers Builds, publicar e validar consentimento básico no navegador;
- [x] confirmar recebimento de dados CWA no painel (26/12/2026: 2 page views na PoC);
- [x] confirmar recebimento de eventos GA4 no Realtime (26/12/2026: 7 eventos, 1 usuário ativo em 30 min);
- [x] comparar Lighthouse com e sem consentimento (26/12/2026: três medições válidas por cenário); resumo dos resultados em `CLOUDFLARE_POC.md`;
- [x] avaliar carregamento postergado do GA4 (protótipo aguardando `load`: melhora laboratorial, mas latência excessiva de coleta);
- [x] implementar agendamento independente: CWA imediato e GA4 após renderização/ociosidade, prazo de 500 ms sem depender de `load`, com cancelamento e revalidação;
- [x] testar expiração, revogação, abas, BFCache e navegação curta no modelo unitário (20 testes);
- [x] validar seis cenários em Chromium local com requests de analytics simulados; saída passiva antes do prazo pode perder GA4, interação antecipada inicia tag;
- [ ] validar navegações curtas e recebimento real de eventos no navegador após deploy do novo agendamento;
- [x] repetir Lighthouse em laboratório com ambos autorizados (27/12/2026: 91 → 97, TBT 387 → 190,5 ms; 3 medições por versão);
- [ ] repetir Lighthouse diretamente no Worker após deploy, inclusive sem consentimento, e verificar impacto de coleta;
- [ ] monitorar Core Web Vitals de campo (LCP, INP, CLS), volume e viés de opt-in;
- [ ] avaliar métricas RUM e necessidade de manter ambos os serviços;
- [ ] validar dependências externas;
- [ ] minimizar fontes/scripts de terceiros;
- [ ] monitorar links quebrados;
- [ ] adicionar check periódico de URLs internas.

---

## Preview e publicação

- [x] adotar Vercel Preview para revisão visual de branches/PRs;
- [x] criar workflow de deploy Astro para GitHub Pages;
- [x] validar build e deploy do Astro em GitHub Pages;
- [ ] desativar completamente o pipeline Jekyll legado nas configurações do Pages;
- [x] validar preview automático conectado ao repositório;
- [x] adotar GitHub Pages como publicação técnica atual;
- [ ] executar prova de conceito de Workers Static Assets antes de decidir se GitHub Pages permanecerá como produção definitiva;
- [ ] manter preview e produção desacoplados da camada de arquivos.

---

## Fase 10 — Cutover e encerramento do Joomla

- [ ] gerar backup final do Joomla;
- [ ] gerar dump final do banco;
- [ ] arquivar configuração necessária para auditoria histórica;
- [ ] validar novo site em ambiente de preview;
- [ ] validar links e downloads;
- [ ] validar mobile;
- [ ] validar acessibilidade;
- [ ] validar redirects;
- [x] apontar domínio principal para GitHub Pages (cutover realizado; preservação dos downloads ainda pendente);
- [ ] observar erros por período de transição;
- [ ] somente depois decidir sobre renovação da Hostinger;
- [ ] desativar Joomla quando não houver dependência residual.

**Critério de saída:** Joomla e SGBD deixam de ser necessários para operar o site.

---

## Frente transversal A — Prova de conceito Cloudflare Workers

**Status: em validação final; PoC publicada.** Branch: `feat/cloudflare-workers-deployment`. Não alterar DNS, produção ou previews existentes durante o teste.

- [ ] criar branch isolada e configurar Wrangler como dependência de desenvolvimento;
- [ ] publicar somente `dist/`, mantendo Astro SSG e canonical de produção;
- [ ] conectar repositório ao Workers Builds e validar preview de PR sem deploy em produção;
- [ ] verificar PT/EN, trailing slash, 404 real, CSS/JS, tema, robots, sitemap, ads.txt e headers;
- [ ] validar previews sem indexação indevida e variáveis de build públicas;
- [ ] comparar build, desempenho e operação com GitHub Pages e Vercel;
- [ ] avaliar redirects simples e Worker seletivo para URLs Phoca com query string, após mapear os arquivos;
- [ ] verificar limites e custos atuais de Workers e R2, incluindo arquivos grandes;
- [ ] documentar migração/rollback e efeitos sobre URLs dos projetos GitHub Pages;
- [ ] decidir explicitamente se a migração será adotada; só então alterar DNS e desativar deploys redundantes.

**Critério de saída:** deploy experimental funcional, evidências de comparação, plano de rollback e decisão de adoção documentada.

Referência: [migração GitHub Pages → Workers](https://developers.cloudflare.com/workers/static-assets/migration-guides/github-pages-to-workers/).

## Frente transversal B — Inventário acadêmico e tecnológico

**Status: planejada.** Executar quando houver acesso às fontes locais; não publicar inventários privados.

- [ ] inventariar backups Joomla, SQL, Phoca Download e Moodle (quando disponível);
- [ ] inventariar repositórios GitHub, materiais locais, Drive e produção científica;
- [ ] gerar manifesto (CSV/JSON local): instituição, disciplina, ano/semestre, título, tipo, origem, caminho, tamanho, SHA-256, duplicidade, estado, direito de publicação, classificação editorial e destino;
- [ ] identificar arquivos ausentes, órfãos, corrompidos e duplicados por hash, sem excluir originais;
- [ ] classificar: atual, histórico, atualizável, restrito ou candidato a descarte;
- [ ] mapear IDs Phoca, URLs antigas e destinos R2 somente após validar correspondência;
- [ ] separar materiais públicos de notas, dados pessoais, avaliações e conteúdos restritos;
- [ ] preservar backups e registrar lacunas para revisão humana.

**Critério de saída:** relatório reproduzível de cobertura, lacunas, volume e candidatos à migração; nenhum material publicado automaticamente.

## Frente transversal C — Reconstrução de IPC/PC e laboratórios

**Status: planejada.** Priorizar PC e LPC para 2027/1; depois IPC e LIPC. Confirmar ofertas, nomes oficiais, ementas, cargas horárias e linguagem antes de fechar os planos.

- [ ] recuperar acervo existente e comparar com ementas e objetivos oficiais;
- [ ] estruturar um projeto por família, nomes de trabalho `EC-PC` (PC/LPC) e `EC-IPC` (IPC/LIPC);
- [ ] manter teoria e laboratório em áreas próprias, alinhados por tópico e semana;
- [ ] adotar padrão editorial de EC-IA: plano, aulas Beamer, textos, notas visuais, estudos guiados, exemplos e visualizações quando úteis;
- [ ] definir progressão de exercícios, práticas, depuração, projetos e critérios de avaliação;
- [ ] preparar BOCA/Docker, casos de teste, execução reprodutível e feedback;
- [ ] manter soluções, gabaritos, avaliações restritas e dados de estudantes em ambiente privado;
- [ ] validar conteúdos, exemplos e testes antes da publicação;
- [ ] integrar ambos os projetos ao portal via metadados e links, arquivando ofertas 2026/2 sem remover seus materiais.

**Critério de saída:** planos e materiais da próxima oferta validados, laboratórios executáveis e portal apontando para os projetos corretos.

## Depois do lançamento

- [ ] releases semânticas do portal;
- [ ] changelog das principais mudanças;
- [ ] revisão periódica de links;
- [ ] atualização anual de perfil e projetos;
- [ ] revisão semestral de materiais atuais;
- [ ] política clara para arquivamento de disciplinas;
- [ ] documentação de manutenção mínima.

---

## Princípios permanentes

1. **Conteúdo primeiro.** A tecnologia deve facilitar preservação e publicação.
2. **Sem duplicação desnecessária.** Projetos mantêm seus sites; o portal fornece contexto e descoberta.
3. **Histórico não é atual.** Materiais antigos devem ser identificados como históricos.
4. **Git é a fonte de verdade.** CMS visual é uma interface, não um banco paralelo.
5. **Build estático por padrão.** Backend/SGBD só entram se surgir necessidade funcional real.
6. **URLs são patrimônio.** Links antigos relevantes devem ser preservados por redirect ou página equivalente.
7. **Privacidade por padrão.** Evitar coleta de dados sem finalidade concreta.
8. **Migração reproduzível.** Sempre que possível, extrair e transformar por scripts em vez de copiar manualmente.
