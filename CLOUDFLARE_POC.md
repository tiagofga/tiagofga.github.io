# Cloudflare Workers Static Assets — prova de conceito

**Status:** Worker experimental criado e conectado ao GitHub em 2026-12-26; primeiro build do Astro a validar.

URL experimental: https://tiagofga-website-poc.tiagofga.workers.dev/

O Worker foi criado isoladamente antes de vincular o repositório, para selecionar a branch experimental em Settings → Builds. O token automático do Workers Builds foi autorizado; revisar sua necessidade e escopo ao concluir a prova de conceito.

## Escopo e proteção

- Não alterar DNS, domínio personalizado, GitHub Pages, Vercel, workflows existentes ou canonical do Astro.
- Worker separado: `tiagofga-website-poc`, exclusivamente em `workers.dev`.
- Branch de implantação do experimento: `feat/cloudflare-workers-deployment`, não `main`.
- `public/_headers` adiciona `X-Robots-Tag: noindex, nofollow` nas respostas estáticas do experimento. Remover antes de qualquer adoção definitiva para produção.
- Não configurar AdSense, variáveis de produção, R2 ou permissões de DNS nesta prova de conceito.
- Sem adaptador Astro SSR e sem código Worker: publicar somente `dist/`.

## Opção A — Workers Builds

No painel Cloudflare, crie um Worker separado e conecte somente o repositório `tiagofga/tiagofga.github.io`. Confirme estes parâmetros antes de iniciar o deploy:

| Configuração | Valor |
| --- | --- |
| Worker name | `tiagofga-website-poc` |
| Production branch (do Worker experimental) | `feat/cloudflare-workers-deployment` |
| Root directory | `/` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Custom domain | Nenhum |
| Build previews | Desativados inicialmente; testar depois de validar a primeira versão |

A instalação das dependências deve usar o lockfile. Não conceder acesso a repositórios não envolvidos no experimento.

## Opção B — terminal local

```bash
git fetch origin
git switch feat/cloudflare-workers-deployment || git switch --track origin/feat/cloudflare-workers-deployment
npm ci
npm run build
npx wrangler login
npx wrangler deploy --dry-run
npx wrangler deploy
```

O Wrangler é invocado via npx nesta fase para não alterar o lockfile sem uma instalação verificável. Fixar sua versão no package.json/lockfile em uma etapa posterior, antes de uso permanente.

## Analytics experimental (CWA e GA4)

Os cadastros de Cloudflare Web Analytics e Google Analytics 4 foram realizados para o hostname experimental (`tiagofga-website-poc.tiagofga.workers.dev`). O GA4 utiliza uma propriedade separada da produção.

Em Workers → tiagofga-website-poc → Settings → Build → Build variables and secrets, configurar **variáveis de build** (não bindings de runtime):

| Variável | Valor |
| --- | --- |
| `PUBLIC_ANALYTICS_HOSTNAME` | `tiagofga-website-poc.tiagofga.workers.dev` |
| `PUBLIC_ENABLE_CWA` | `true` |
| `PUBLIC_CWA_TOKEN` | Token público do beacon fornecido pelo CWA |
| `PUBLIC_ENABLE_GA4` | `true` |
| `PUBLIC_GA4_MEASUREMENT_ID` | ID público G-... da propriedade Cloudflare POC |

Os identificadores não são segredos de API; não usar credenciais privadas em variáveis PUBLIC. Os valores reais ficam na configuração do ambiente, não no repositório. Em Astro estático, mudanças exigem novo build/deploy. Não configurar em GitHub Pages ou Vercel nesta fase. Desativar a injeção automática do beacon, caso exista, para evitar duplicidade e respeitar o consentimento.

Os dois serviços ficam desativados por padrão, são independentes e só carregam após consentimento no hostname configurado. Recusa não carrega tags; revogação desabilita GA4 e recarrega a página sem as tags. Preferência granular é local, versionada, por hostname e conjunto de identificadores; expira após 180 dias. O v1 não é reaproveitado: será necessário novo consentimento. Novos cookies GA4 ficam limitados a 180 dias, sem renovação a cada visita; cookies legados podem permanecer até limpeza. A retenção de eventos/usuários na propriedade GA4 é uma configuração separada (meta: 2 meses; confirmar no painel). A política PT/EN utiliza constantes compartilhadas. Canal direto de privacidade permanece pendente de validação; por ora, link para a página de contato. Os dados CWA representam apenas visitantes que aceitaram analytics; a primeira navegação pode ter métricas incompletas.

### Validação de analytics

- `node --test tests/analytics.test.js`: testes de configuração e consentimento sem dependências.
- Build sem variáveis, sem tags externas; build com variáveis válidas, somente hostname autorizado.
- Em janela privada no Workers: abrir PT e EN, confirmar que não há pedidos a `static.cloudflareinsights.com` nem `googletagmanager.com` antes da aceitação ou após recusa.
- Verificar as quatro combinações de consentimento, expiração, nova versão e revogação seletiva. Aceitar, navegar entre páginas e confirmar uma instância de cada tag; conferir CWA (incluindo mudança de visibilidade da página e relatório RUM) e GA4 Realtime.
- Revogar pelo botão no fim da página; verificar reload sem pedidos dos provedores.
- Repetir Lighthouse na mesma URL, viewport, perfil de CPU/rede e versão do navegador; três execuções por condição (preferência recusada persistida vs. ambos aceitos persistidos), comparar mediana de Performance, LCP, CLS, TBT e bytes/requests. Não tratar TBT como INP real. Monitorar p75 de LCP, INP e CLS no CWA com volume e período, sem extrapolar a amostra opt-in.
- Para rollback, alterar ambas as flags para false e reconstruir.

Referências: [Astro — environment variables](https://docs.astro.build/en/guides/environment-variables/), [Workers Builds — configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/), [CWA — get started](https://developers.cloudflare.com/web-analytics/get-started/), [Google — basic consent mode](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic).

## Smoke tests

Substituir a variável pela URL retornada pelo deploy:

```bash
BASE="https://tiagofga-website-poc.<subdominio-da-conta>.workers.dev"

curl -I "$BASE/"
curl -I "$BASE/en/"
curl -I "$BASE/ensino/"
curl -I "$BASE/ensino"
curl -I "$BASE/en/research/"
curl -I "$BASE/robots.txt"
curl -I "$BASE/sitemap.xml"
curl -I "$BASE/ads.txt"
curl -I "$BASE/rota-inexistente-para-teste/"
```

Esperado: páginas existentes 200, URL sem barra redirecionada para a com barra, caminho inexistente 404 (sem fallback SPA), páginas com header noindex, canonical no domínio público. Conferir também recursos CSS/JS, navegação PT/EN, tema, mobile, sitemap e ausência de anúncios. Não publicar a URL experimental em buscas.

## Decisão e reversão

Comparar com GitHub Pages e Vercel; documentar build, funcionamento, diferenças, desempenho e custos. Se o teste falhar, basta interromper/excluir somente o Worker experimental e a branch após revisão. Nenhuma alteração em DNS é necessária.

A migração real, a página 404 personalizada, o mapeamento de URLs do Joomla, R2 e os previews de PR serão avaliados separadamente. Não mesclar esta configuração de noindex sem revisão.

Referências: [migração GitHub Pages para Workers](https://developers.cloudflare.com/workers/static-assets/migration-guides/github-pages-to-workers/), [HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/) e [headers](https://developers.cloudflare.com/workers/static-assets/headers/).


### Evidência inicial de coleta — 26/12/2026 (BRT)

Versão anterior ao consentimento granular: Worker e2cef920, build 6c414f82. Painéis consultados diretamente.

- CWA, últimas 24 h, bots excluídos: 2 visualizações de páginas, 0 visitas; p75 LCP 300 ms, INP 256 ms, CLS 0; page load 381 ms. Dados iniciais, não representam desempenho sustentado.
- GA4 Realtime, últimos 30 min: 1 usuário ativo, 7 eventos (page_view 2, scroll 2, first_visit 1, session_start 1, user_engagement 1), páginas de privacidade PT e EN. A página inicial do GA4 ainda indicava processamento pendente dos relatórios agregados.
- Recebimento em ambos confirmado para a implementação básica; repetir após a publicação do consentimento granular. Comparação Lighthouse e acompanhamento de campo permanecem pendentes.


## Otimização de carregamento de analytics

### Evidência anterior (26/12/2026 BRT)

Lighthouse 13.9.1, Chromium headless 143, perfil mobile simulado (RTT 150 ms,
1.638,4 kbit/s, CPU 4x); três medições válidas por condição, cache HTTP frio
e consentimento v2 persistido antes da navegação.

| Cenário | Performance | LCP (ms) | TBT (ms) | CLS | Bytes transferidos |
| --- | ---: | ---: | ---: | ---: | ---: |
| Recusa total | 100 | 949 | 79 | 0 | 14.069 |
| CWA | 85 | 941 | 564 | 0 | 24.608 |
| GA4 | 86 | 938 | 546 | 0 | 200.722 |
| Ambos | 77 | 944 | 1.125 | 0 | 211.856 |

No experimento subsequente (três medições por condição), a estratégia de esperar
`load`, dois frames e ociosidade elevou a mediana 79 para 89 e reduziu o TBT
907 para 455 ms, mas atrasou a requisição GA4 de 141 para 2.788 ms. Esse protótipo
não foi adotado: pode perder visitas curtas. A amostra é pequena e o TBT varia;
não equivale ao INP de campo.

### Estratégia implementada

- CWA continua imediato após consentimento válido; GA4 tem agendamento separado.
- GA4 aguarda dois frames e ociosidade, com timer independente de 500 ms
  (prazo solicitado ao navegador, não garantia em threads ocupadas ou abas suspensas).
  Em navegador sem API de ociosidade, inicia após os frames; sem frames, pelo timer.
- Interação real antecipada fora dos controles de consentimento pode liberar a tag,
  sem bloquear navegação. A página oculta cancela trabalho pendente; o retorno
  visível ou BFCache revalida consentimento e permite reagendamento.
- Antes de inserir o script, revalidar preferência persistida (ou a escolha em
  memória se o armazenamento estiver indisponível). Revogação e expiração
  cancelam timer/frame/idle antes de qualquer requisição; callbacks antigos são
  invalidados. Depois de carregar, preserva-se a desativação GA4/reload já existente.
- Cookie, prazo, versão de consentimento e flags publicitárias não mudam.
  Não há resource hints, requisições de analytics ou dataLayer GA4 pré-consentimento.
- Uma visita passiva inferior ao prazo pode perder GA4; mesmo início antecipado
  não garante envio antes de sair da página. Não bloquear navegação nem fabricar page views.

### Validação e aceite

- `node --test tests/analytics.test.js`: 20 testes aprovados (inclui execução
  de callbacks obsoletos, revogação pendente, expiração, armazenamento alterado,
  interação confiável, saída curta e BFCache simulados).
- Build Astro completo aprovado em 27/12/2026: `npm ci`, `npm run build`,
  27 páginas, com analytics desabilitado e com variáveis de teste. Commitlint e
  preview Vercel aprovados no commit de código.
- No Worker após merge e deploy: comparar com baseline #25 no mesmo perfil de CPU,
  rede e navegador; pelo menos 3 execuções por cenário e mediana de Performance,
  TBT, LCP, CLS, bytes e início/fim das requisições. Não confundir atraso do início
  com redução de trabalho ou melhora de INP. Registrar tanto recusados quanto aceitos.
- Testar navegação curta por clique, teclado e saída passiva antes de 500 ms;
  confirmar scripts/collect no Network e eventos GA4 Realtime; repetir com
  consentimento recusado e revogado enquanto a tarefa está pendente. Medir
  visitas longas como controle e separar tráfego sintético de audiência real.
- Metas de investigação: Performance >= 95 sem analytics e >= 90 com ambos,
  TBT <= 200 ms com ambos, LCP <= 2.500 ms, CLS <= 0,10 e zero requisições
  não autorizadas. Não considerar a otimização aprovada só pela pontuação;
  comparar perda de eventos e acompanhar CWV (p75) em amostra suficiente.
- Rollback: reverter apenas este commit ou desativar flags de analytics e reconstruir.
  Nenhuma mudança de DNS, domínio, main ou política de consentimento.

### Resultados da implementação — 27/12/2026 BRT

Smoke local em Chromium headless com build real e respostas de terceiros simuladas
(não comprova entrega de eventos). Seis cenários aprovados:

| Cenário | Requisições observadas |
| --- | --- |
| Recusa | Nenhuma |
| Consentimento persistido, execução normal | CWA + GA4 |
| Idle não executado (fallback independente) | CWA + GA4 |
| Saída passiva antes do prazo | CWA; GA4 cancelado |
| Interação real antecipada | CWA + GA4 |
| Revogação de GA4 pendente | CWA; GA4 cancelado |

Lighthouse 13.9.1, Chromium headless 158, mesma URL e perfil mobile simulado
(RTT 150 ms, 1.638,4 kbit/s, CPU 4x), consentimento dos dois provedores persistido.
Três medições válidas por versão. HTML de referência capturado do Worker e
HTML/JS candidato do build Astro foram servidos por interceptação local no
navegador; CSS e scripts dos provedores vieram da rede. Não é o deploy final:
o tempo de entrega dos assets interceptados não representa o CDN.

| Mediana | Referência #25 | Candidato #26 |
| --- | ---: | ---: |
| Performance | 91 | 97 |
| LCP (ms) | 1.149 | 1.107 |
| FCP (ms) | 1.149 | 1.101 |
| TBT (ms) | 387 | 190,5 |
| CLS | 0 | 0 |
| Bytes transferidos | 223.586 | 225.358 |
| Requisições | 7 | 8 |
| Início do request GA4 (ms, captura de rede) | 135 | 131 |
| Fim do request GA4 (ms, captura de rede) | 4.671 | 3.982 |

Performance individual: referência 91/92/86; candidato 97/97/97.
TBT individual: referência 387/330/554 ms; candidato 187/207/190,5 ms.
As três execuções candidatas registraram HTTP 204 em GA4 collect e CWA RUM.
Isso comprova resposta de coleta no laboratório, não a presença de cada evento
nos relatórios. Ainda não medimos taxa de perda de page views em visitas
curtas reais. O build candidato gera módulo JS first-party separado (~4,2 kB
sem compressão), responsável por uma requisição adicional; medir no CDN.
A meta de TBT mediano foi atingida no laboratório, mas não aprovada
definitivamente: amostra pequena, browser diferente da rodada de 26/12 e
interceptação de assets. Repetir no Worker após aprovação e publicação,
incluindo recusa e confirmação de eventos por cenário, antes de migração DNS.
