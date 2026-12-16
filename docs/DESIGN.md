# Direção da landing

Objetivo: uma pessoa que chega de uma divulgação entende rapidamente o Aloha e encontra sua loja. A página apresenta a versão 2.1.0, confirmada pelo catálogo de `aloha-app` em `origin/main` (eae00139), pelas strings atuais e pelas lojas. O checkout antigo e o rascunho Next.js não são fontes do catálogo.

Identidade: noite tropical, fundo verde petróleo, ouro, creme e menta; Luckiest Guy em títulos, Nunito Sans na leitura. O detalhe central são os tikis oficiais celebrando juntos. Imagens vieram do app e das peças oficiais das lojas; não foi necessário gerar novas artes.

Hierarquia: proposta e lojas → formas de jogar → catálogo de sete jogos disponíveis → Party Premium com 12 minigames → como começar → telas reais → Diário → FAQ → lojas/QR → documentos. Nenhum número de downloads, depoimento ou preço foi inventado.

Alvos de revisão visual: 390x844 e 1440x1000, com verificações adicionais em 320x740 e 768x1024. No celular os seletores e screenshots permitem rolagem horizontal dentro da seção; a página não deve vazar para os lados. Lojas aparecem antes da arte principal na ordem de leitura mobile. Elementos decorativos não entram na árvore acessível.

Estados: conteúdo estático já vem no HTML, com dimensões reservadas nas imagens e fontes locais. Não há tela vazia ou carregamento de dados remotos. Sem JavaScript, ficam disponíveis conteúdo inicial, links, documentos e FAQ. Sem analytics, site e downloads continuam. Consentimento tem aceitar/recusar e revogação no rodapé; sinais do navegador prevalecem. O convite nunca compete com a caixa de consentimento e pode ser dispensado.

Abertura: o papagaio da Party entra pela esquerda carregando a placa "Vem pra Party!", solta-a no lugar e sai pela direita. O voo começa quando a placa aparece na tela (no celular pode estar abaixo da dobra) e o botão ↻ repete. Com movimento reduzido, a placa fica parada e o papagaio não aparece. No desktop os tikis acompanham levemente o ponteiro; vaga-lumes pausam quando o topo sai da tela.

## Site novo: pôster de festa (dezembro de 2026)

- Recusado em 15/12: noite na selva, cortina de folhas e placas de madeira ("cara de template", "pouca emoção").
- Direção aprovada para testar: pôster de festa. Blocos de cor chapada por seção (amarelo, rosa, azul, laranja), título gigante em Luckiest com contorno escuro e leve inclinação, adesivos, faixa de nomes correndo, tikis do app recortados com sombra dura.
- Botões em pílula com borda escura e sombra dura que "afunda" ao tocar. Cada jogo é um cartão da sua cor.
- Uma folha só, `static/assets/site.css`, com cores e medidas no começo (`:root`).
- Barra fixa ("dock"): pílula escura embaixo no celular, no topo no desktop. Jogos · Party · Diário · Guias e "Baixar".
- Dados de jogadores e modos vêm de `src/lib/games.mjs`, conferidos com o catálogo do app. A nota das lojas só aparece quando `RATING` estiver preenchido.

## Versão final: luau Aloha (15/12/2026)

O pôster de festa foi achado legal, mas "fora da temática Aloha". A versão final volta ao mundo do app com a energia do pôster:

- **Topo:** o palco de luau do app (`stage.webp`). No celular ocupa a tela; no computador vira uma janela em arco com moldura de madeira. Os tikis da Party pulam para o palco e as folhas entram pelas bordas.
- **Letreiro:** títulos em Luckiest dourada com contorno marrom e borda 3D, como o logo ALOHA do app (`.title`).
- **Botões:** prancha laranja com borda entalhada que afunda ao tocar (`.btn`).
- **Fonte:** a Luckiest desenha as maiúsculas no alto da linha; o `@font-face` usa `ascent-override`/`descent-override` para centralizar o texto nos botões.
- **Seções:** areia, Party em roxo de luau, Diário em laguna, chamada final em pôr do sol, com bordas onduladas entre elas.
- **Jogos:** o montador "Quantos vocês são? / E os celulares?" filtra as cartas, que se reorganizam com animação (FLIP). Cada jogo é uma carta com a cor dele.
- **Motion:** `src/scripts/home-motion.js` usa motion.dev (versão exata no `package.json`). Tudo para com movimento reduzido; só transform e opacity.

## Versão "tema do app" (15/12/2026) — substitui o luau acima

O luau foi lido como "pop art". Esta versão parte do próprio app (`aloha_theme.dart`):

- **Base:** fundo `#0E0908`, painéis `#1A120E` com borda 1px `#FFFFFF14`, raio ~20. Sem blocos de cor nem ondas entre seções; cada seção tem só um brilho radial discreto.
- **Títulos (estilo E):** Nunito Black creme + palavra-chave em Luckiest com gradiente ouro → âmbar → laranja e uma sombra escura fina. Nada de contorno grosso nem sombra 3D.
- **Links:** texto âmbar com seta, sem sublinhado nem marca-texto.
- **Topo:** selo oficial da loja do aparelho (`.store-row-device`; `boot.js` marca `platform-ios`/`platform-android` antes de pintar). No computador e sem JavaScript, os dois.
- **Faixa:** a placa de madeira do app (`band-wood.webp`, miolo espelhado sem costura), reta, por cima da emenda entre topo e jogos.
- **Montador:** painel do app; cada pessoa vira um tiki do lobby no aro da cor de jogador, na ordem do app.
- **Party:** três iPhones em leque tocando Totem, Salada e Garçom (`party-*.mp4`, ~490 KB, `preload="none"`, tocam só quando visíveis, parados com movimento reduzido) e o papagaio passando voando. A placa e o entregador saíram.
- **Diário:** Palavra num iPhone 17 Pro (JOGUE e ALOHA já tentadas) e Radar num Pixel 9 Pro, telas reais geradas no app.
- **Rodapé:** marca, ícones de Instagram/TikTok/YouTube, colunas e selos das lojas.

### Ajustes de 15/12/2026 (segunda rodada)

- **Fundo:** a selva noturna da home do app (`jungle-bg.webp`, de `home-jungle-bg`) fixa atrás da página e escurecida; os painéis ficam translúcidos por cima. O marrom chapado saiu.
- **Folhas soltas:** removidas (topo e chamada final). A folhagem vem do fundo e do palco.
- **Topo:** o palco se dissolve com máscara (sem borda dura) e os tikis ficam centralizados na vertical.
- **Montador:** painel compacto; até 10 pessoas (sem "10+"); tikis sobrepostos numa linha só; opções de celular em três botões iguais no celular.
- **Party:** o varal do sorteio do app (vara de bambu, barbante, placas e a moldura com folhas na escolhida, peças de `party_draw.dart`) com os 12 minigames e seus nomes. Tocar numa placa põe o clipe dela no celular do meio e os vizinhos nos laterais; sem toque, o varal anda sozinho a cada 7 s. Os clipes (`landing/mg/*.mp4`, 1,1 MB no total, um por vez) saíram das gravações longas com a faixa DEBUG coberta. O papagaio passa uma vez só.
- **Diário:** telas exportadas a 900 px.
- **Selos:** o do Google Play tinha margem transparente e parecia menor; foi aparado.
- **Rodapé:** ícones nas cores de Instagram, TikTok e YouTube.

### Cenas por seção e varal rápido (15/12/2026, terceira rodada)

- **Divisão de seções:** cada seção tem um lugar do app (jogos: bar tiki quente; Party: o palco noturno `party/stage-bg`; Diário: a selva da home; guias: escuro liso; chamada final: luz de tocha) e uma prancha de madeira (`band-wood`) marca o corte, no papel que os blocos de cor tinham na versão pop art.
- **Varal:** o toque cancela o giro em andamento, emoldura a placa e troca vídeo e regra na hora; o varal desliza em 0,34 s. Sozinho, ele sorteia a cada 6 s.
- **Party:** um celular só (um vídeo por vez) e, ao lado, o cartão do minigame com nome, frase, regra do app e "Minigame N de 12".
- **Fundos largos (15/12):** `party-wide` e `jungle-wide` (1920x1080, gerados pelo Codex a partir das artes do app) entram a partir de 700 px; no celular ficam as artes em pé do app. A Party cabe na largura e se funde no azul embaixo.
- **Chamada final:** o palco do Premium do app — raios dourados girando devagar, brilhos de quatro pontas e o selo "Grátis" entre duas linhas. Só transform e opacity animam; com movimento reduzido, tudo para.

### Páginas internas no tema (15/12/2026)

- Todas as páginas (guias, blog, novidades, suporte, legais e 404) usam o mesmo cabeçalho, rodapé e dock da página principal.
- Topo de toda página interna: selva noturna com luz de tocha atrás do título, sumindo no escuro com máscara suave. Títulos na voz da home (`PageTitle`: parte creme + parte dourada, corta no ":" ou na última palavra).
- Índices e "Leia também" usam os cartões de guia da home; todo guia termina no palco do Premium (raios e brilhos).
- Suporte e páginas legais: o texto aprovado fica em `src/legal/*.html`, sem mudança; `LegalPage` só leva título, data e seções para o layout do site, em painéis.

### Três idiomas e endereços em português (15/12/2026)

- Português na raiz; inglês em `/en/` e espanhol em `/es/`. Textos em `src/i18n/ui.mjs`; nomes, frases e regras dos minigames seguem `app_en.arb` e `app_es.arb`. A principal é `HomePage.astro` com `lang`.
- Guias, blog e novidades só em português: as páginas EN/ES não linkam para eles (cartões de jogo levam a #baixar).
- Ajuda e legais: `/suporte/`, `/privacidade/`, `/termos/`, `/exclusao-de-dados/` (+ `/en/support/`… e `/es/soporte/`…). Os endereços antigos em inglês redirecionam com 301 (as lojas apontam para eles). Traduções em `src/legal/en|es/`.
- Selo de idioma PT · EN · ES no cabeçalho, sempre visível; hreflang em todas as páginas que têm tradução. Selos oficiais das lojas por idioma.
