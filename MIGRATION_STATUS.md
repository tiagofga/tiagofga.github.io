# Migration Status

Estado operacional da renovação de `tiagofga.github.io` / `tiagofga.com.br`.

Última atualização: **2026-12-26**.

## Estado geral

| Área | Estado |
| --- | --- |
| Astro | Build estático; última execução de deploy consultada bem-sucedida |
| CI / Commitlint | Operacional conforme histórico consultado; reforço de checks planejado |
| Vercel Preview | Mantido como preview |
| GitHub Pages | Hospedagem atual de produção |
| Pipeline Jekyll legado | Confirmar nas configurações se foi desativado |
| Domínio principal | `https://tiagofga.com.br`; canonical configurado no Astro |
| Homepage, Sobre, Pesquisa, Contato | Implementados; revisão de conteúdo e visual pendente |
| Publicações, Extensão, Recursos | Estrutura criada; registros individuais pendentes |
| Software | Catálogo inicial |
| Ensino 2026/2 | Conteúdo do semestre ainda exibido; transição para 2027/1 planejada |
| UEMG 2015 | Sete disciplinas estruturadas; arquivos e links não validados integralmente |
| Tema, menu e PT/EN | Implementados; testes de paridade, acessibilidade e manutenção pendentes |
| SEO | Canonical, hreflang, OG, JSON-LD, sitemap e robots implementados |
| AdSense e privacidade | Estrutura preparada; publicidade desativada |
| Cloudflare R2 | Planejado; confirmar criação e acesso do bucket antes de depender dele |
| Cloudflare Workers Static Assets | Prova de conceito planejada, sem mudança de produção |
| Inventário acadêmico | Pendente de acesso às fontes e execução do catálogo |
| PC/LPC e IPC/LIPC | Reconstrução planejada; PC/LPC primeiro |

## Estado do domínio e acervo

O site principal já está em `tiagofga.com.br`. O ajuste canônico está registrado no commit [bcab23a](https://github.com/tiagofga/tiagofga.github.io/commit/bcab23ab474140adf99c18c04f5ef235a4fafb58), de 2026-11-23. GitHub Pages permanece em produção. Não há cutover para Workers aprovado.

A auditoria de dezembro identificou 26 URLs diretas de download legado (13 em IA, 11 em Estrutura de Dados II e 2 em Sistemas Digitais), além de links genéricos e históricos. O catálogo de sete disciplinas não equivale à migração dos arquivos físicos. Os estados HTTP de todos os links não foram verificados individualmente.

Materiais devem ser recuperados de fontes autorizadas, conferidos por SHA-256, classificados por permissão e destinados ao R2 após validação. Não publicar material restrito, dados de alunos, notas ou avaliações automaticamente.

## Publicação atual e experimento

```text
branch → PR → Astro CI + Commitlint + Vercel Preview
                    ↓ revisão
                  main → GitHub Pages → tiagofga.com.br
```

Próxima branch experimental: `feat/cloudflare-workers-deployment`.

A prova de conceito usará `dist/` em endereço separado `workers.dev`, com validação de previews, navegação, SEO, redirects, 404 reais e desempenho. Nenhum DNS ou deploy de produção deve ser alterado até decisão explícita. Verificar dependências dos projetos em `github.io` e preparar rollback.

## Ensino: transição para 2027/1

- EC-IA está disponível em [ia.tiagofga.com.br](https://ia.tiagofga.com.br/); referências antigas no código precisam ser atualizadas.
- Arquivar a oferta de 2026/2 quando a nova oferta for confirmada, preservando os materiais.
- Priorizar PC e LPC; depois IPC e LIPC. Confirmar ementas, cargas horárias e ofertas oficiais.
- Proposta: dois projetos independentes, um por família, com teoria e laboratório integrados e seções próprias.
- Planejar materiais, exemplos, avaliações formativas, BOCA e Docker; soluções e dados acadêmicos restritos ficam privados.

## Inventário e próximas ações

1. Registrar fontes disponíveis: backups Joomla/SQL/Phoca, Moodle se disponível, arquivos locais, GitHub, Drive e produção científica.
2. Gerar relatório local de metadados, hashes, duplicidade, disponibilidade e permissão; não alterar os originais.
3. Estabilizar links EC-IA, CI, `.env`, documentação e estados dos downloads legados.
4. Executar a prova de conceito Cloudflare isoladamente.
5. Preparar PC/LPC em paralelo e definir os projetos IPC/LIPC.
6. Consolidar dados e componentes do portal, identidade visual e conteúdo acadêmico bilíngue.
7. Validar R2 e migrar o acervo curado; concluir mapa de redirects.
8. Decidir sobre eventual mudança de hospedagem somente com resultados do teste.

Detalhes, checklists e critérios de saída: [ROADMAP.md](./ROADMAP.md).

## Limitações da atualização

Esta revisão documental não executou um novo build local, não verificou configurações privadas de hospedagem nem confirmou o conteúdo real dos backups. Não estabelece que R2, Workers, os novos projetos didáticos ou as correções planejadas já estejam implementados.
