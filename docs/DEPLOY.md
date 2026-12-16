# Publicar o Aloha na Cloudflare

O site é feito com **[Astro](https://docs.astro.build/)**, que gera HTML estático em `dist/`. A Cloudflare serve essa pasta com **Workers Static Assets**, e um Worker pequeno recebe as métricas. Não há servidor Node em produção. A pasta `../site` é um rascunho antigo e não participa deste build.

## Preparar e revisar

Node **22.23.4 ou superior**, exigência do Astro (a versão principal 22 está em `.node-version`; o Node 24 também serve).

| Pasta | O que tem |
|---|---|
| `src/pages/` | Páginas: `index.astro` é a landing; `[section]/` gera guias, blog e novidades; `sitemap.xml.js` e `llms.txt.js` geram esses arquivos |
| `src/layouts/`, `src/components/` | Partes repetidas, como o cabeçalho e o rodapé dos guias |
| `src/lib/` | Endereços das lojas, seções e o leitor de Markdown dos guias |
| `content/` | Textos dos guias (veja [CONTEUDO.md](CONTEUDO.md)) |
| `static/` | Copiado sem mudança: imagens, CSS, JS, documentos legais, `_headers`, `_redirects` |

```sh
npm ci
npm test
npm run dev       # Astro em http://localhost:4321, atualiza a cada arquivo salvo
npm run preview   # build + Wrangler: igual à produção, com o endpoint de métricas
```

`npm run dev` serve para mexer no visual e nos textos; ele não tem o endpoint `/api/events`. `npm run preview` abre no endereço informado pelo Wrangler. O Analytics Engine descarta eventos em desenvolvimento local. Testes de escrita usam um binding simulado; a coleta real deve ser conferida após publicar uma prévia.

```sh
npx playwright install chromium
npm run test:browser
npm run check:deploy
```

Os testes de navegador esperam a prévia em `http://127.0.0.1:4173`. Para iniciá-la nessa porta: `npm run preview -- --port 4173 --ip 127.0.0.1`. Para usar um Chromium já instalado, defina `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` com seu caminho. Capturas de revisão ficam em `docs/qa/` e não entram no build.

## Prévia Cloudflare

Autentique sua conta com `npx wrangler login`. O Analytics Engine deve estar disponível/habilitado na conta; confirme as condições e limites do seu plano no painel.

```sh
npm run deploy:preview
```

Esse comando usa um Worker separado e o dataset `aloha_site_preview`, sem vincular `playaloha.app`. O dataset é criado na primeira gravação. Abra a prévia, permita métricas, explore um jogo e clique numa loja; confira que `/api/events` responde 204 e consulte o relatório com `npm run report -- --preview`. Um 503 indica binding indisponível ou falha de escrita. Um 204 sozinho confirma recebimento, não substitui a consulta ao dataset.

## Produção em playaloha.app

O domínio deve estar na mesma conta Cloudflare e com a zona ativa. A configuração `env.production.routes` já declara `playaloha.app` como Custom Domain. **O comando seguinte publica e vincula o domínio**:

```sh
npm run deploy
```

Para deploy por Git no painel Workers & Pages, conecte o repositório `PlayAloha/public` após integrar esta branch. Use `npm run build` como build e `npx wrangler deploy --env production` como deploy. Raiz do projeto: a raiz do repositório `public`, não a pasta agregadora `Aloha`.

Depois de publicar, verificar HTTPS, as duas lojas, as quatro páginas oficiais, 404, imagem de compartilhamento e um evento real no dataset. Atualizar os links de site nas lojas e bios quando a nova página estiver pronta para uso. O GitHub Pages antigo continua contendo os documentos: esta alteração não configura redirecionamentos entre domínios nem modifica DNS fora da publicação explícita.

Os aliases `/privacidade`, `/termos`, `/suporte`, `/exclusao-de-dados` e `/public/...` estão no `_redirects`. As rotas oficiais `/privacy-policy/`, `/terms-of-use/`, `/data-deletion/` e `/support/` permanecem disponíveis.

## Entender o público

Coleta **somente após consentimento**, respeitando GPC/DNT. Nenhum cookie de tracking, replay de sessão, pixel de remarketing, IP ou identificador individual no dataset. A hospedagem necessariamente recebe dados técnicos da conexão. Preferência e fechamento do convite são guardados localmente no navegador.

Eventos: `page_view`, `section_view`, `game_select`, `download_intent`, `store_click`, `qr_open`, `install_dismiss`. Dimensões: evento, alvo, posição do botão, origem, meio, campanha, categoria de referência, dispositivo, país aproximado e criativo. Tipo de aparelho é aproximado; iPad em modo desktop pode cair em `desktop-other`.

Origens, meios e o formato dos nomes de campanha e criativo estão em [LINKS.md](LINKS.md), com os links prontos para bio, stories e anúncios e a lista de onde trocá-los. Sem UTM, o site reconhece clique de anúncio (presença de `fbclid`, `gclid`, `ttclid`, sem guardar o valor) e o navegador interno do Instagram, Facebook e TikTok. Campanha e criativo (`utm_content`) são gravados como rótulos curtos validados (minúsculas, números, `-`, `_`, até 40 caracteres); o resto vira `other`. Para incluir uma origem ou meio novo, atualize as listas do cliente (`assets/landing.js`) e do Worker juntas.

As métricas são uma amostra voluntária: não indicam idade/gênero, usuários únicos ou instalações confirmadas; eventos públicos também podem sofrer ruído de automação. O Worker filtra bots conhecidos e valida o tamanho e os campos, mas não pretende provar que cada evento veio de uma pessoa.

Crie um token Cloudflare de leitura com a permissão **Account Analytics: Read**, restrito à conta. Defina `CLOUDFLARE_ACCOUNT_ID` e `CLOUDFLARE_API_TOKEN` somente no seu ambiente de terminal (nunca em arquivos publicados) e rode:

```sh
npm run report
```

O relatório mostra, para cada dia, origem, meio, campanha, criativo, referência, aparelho e país, as visitas, os cliques nas lojas e a taxa visita → loja, além de jogos explorados e botões usados. Opções: `-- --days 30` (até 90), `-- --html` (gera `reports/metricas-AAAA-MM-DD.html` e abre no navegador), `-- --preview` (dataset da prévia) e `-- --demo` (números falsos, só para ver o layout sem token). Não há painel administrativo público. O SQL usa `SUM(_sample_interval)` para respeitar amostragem do Analytics Engine. A retenção é a do serviço; exporte relatórios se precisar de histórico mais longo.

## Compatibilidade e manutenção

- Links das lojas, canonical, sitemap, QR e metadados apontam ao domínio final. Alterar domínio exige regenerar o QR.
- Todo botão "Baixar" (topo, barra fixa, catálogo, Party) leva direto à loja do aparelho: App Store no iPhone, Google Play no Android. No computador ele desce até a seção de download, que tem o QR code.
- A barra fixa fica escondida enquanto o botão do topo está na tela e depois acompanha a leitura, marcando a seção atual.
- Sem JavaScript, conteúdo inicial, lojas, documentos, screenshots e FAQ funcionam. Os filtros de jogos, a barra fixa e as métricas exigem JavaScript; sem ele, a selva já aparece aberta e todos os jogos ficam listados.
- Sem rede no endpoint de métricas, os links das lojas continuam funcionando. Dados não ficam em fila para envio posterior à revogação.
- Só vai para `dist/` o que o Astro gera de `src/` e o que está em `static/`. Worker, testes, documentação, `.git`, configurações e tokens não são publicados como assets.
- Nenhum push, deploy ou alteração da conta Cloudflare foi executado durante a implementação.

Referências: [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/), [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [Analytics Engine](https://developers.cloudflare.com/analytics/analytics-engine/get-started/), [SQL API](https://developers.cloudflare.com/analytics/analytics-engine/sql-api/).

## Busca e respostas de IA (SEO + AEO) depois do deploy

Segue a skill `seo-aeo-best-practices` (Sanity): título até 60 caracteres e descrição de ~150 por página, canonical, hreflang (páginas e sitemap), JSON-LD (Organization com contato, WebSite, MobileApplication, FAQPage, Article, BreadcrumbList), robôs de busca e de IA liberados no `robots.txt` e `llms.txt` em PT/EN/ES. LCP medido ~2,1 s no celular com rede lenta simulada; CLS 0.

1. **Google Search Console:** adicionar a propriedade de domínio `playaloha.app` (verificação por DNS na Cloudflare) e enviar `https://playaloha.app/sitemap.xml`.
2. **Bing Webmaster Tools:** importar do Search Console e enviar o mesmo sitemap. A busca do ChatGPT e o Copilot usam o índice do Bing.
3. Conferir uma página no Rich Results Test (search.google.com/test/rich-results).
4. Pôr `https://playaloha.app` como site do desenvolvedor na App Store e no Google Play, e na bio do Instagram e do TikTok.
5. Acompanhar no Search Console as impressões e, no relatório de métricas, visitas com referência `chatgpt`, `perplexity` e `bing`.
