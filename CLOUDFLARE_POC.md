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
