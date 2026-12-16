# Plano 01 — Site com a cara do app

Pedido do dono (15/12/2026): a versão "luau" agradou mais, mas ainda está "pop art". O site deve ficar mais perto do app, com cores mais simples, e resolver os 7 pontos dos prints.

## Pedido em poucas linhas

**Quando terminar:** o site usa a paleta e os componentes do app:
- fundo marrom quase preto `#0E0908`;
- painéis `#1A120E` com borda fina;
- âmbar e laranja como destaque;
- creme no texto.

A arte pintada fica onde tem por quê: o palco, os tikis e as folhas.

Mudanças por parte do site:
- **Títulos:** passam ao "estilo E" já aprovado no marketing. O texto fica em Nunito Black creme e só a palavra-chave vai em Luckiest, com degradê laranja → âmbar. Sem contorno 3D e sem 4–5 cores.
- **Topo:** o botão vira o selo oficial da loja do aparelho.
- **Faixa de madeira:** fica reta, por cima das seções, com textura pintada.
- **Montador:** ganha tikis-jogador na moldura do lobby.
- **Party:** é refeita com 3 celulares rodando vídeos reais de minigames.
- **Diário:** mostra a Palavra jogada em molduras de iPhone e Android.
- **Links:** ficam no estilo do app.
- **Rodapé:** ganha ícones das redes.

**Fica de fora:**
- motion novo além do que já existe;
- páginas legais (Privacidade, Termos e Suporte);
- deploy e PR. O PR só abre depois do teste do dono.

## Padrões a seguir

- **Cores e tipografia:** `aloha-app/app/lib/ui/core/aloha_theme.dart:6-41` (origin/main). As cores são `background #0E0908`, `panel #1A120E`, `amber #FFB12E`, `orange #F4771E`, `text #F4E6D2`, `muted #BCA58A`, `borderSubtle #FFFFFF14` e `borderBrand #FFB12E57`.
- **Referência visual:** os goldens `app/test/goldens/lobby_pt.png` (linhas de jogador com avatar em anel colorido, painéis escuros) e `palavra_meio_pt.png` (tabuleiro âmbar).
- **Regras do Cabeção** (`Preferências do dono`, `Padrões de marketing`):
  - um destaque por tela;
  - menos texto;
  - texto de placa centralizado na vertical;
  - telas sempre reais, nunca conceituais;
  - citar sempre **Impostor, Duvido e Contato**;
  - nunca dizer só "cada um no seu celular";
  - moldura de iPhone oficial da Apple.
- **Animação:** `src/scripts/home-motion.js` (motion.dev) e a regra de só mexer em transform e opacity.
- **Testes:** `tests/browser.spec.mjs` (Playwright) e `tests/pages.test.mjs`.

## Arquivos

| Arquivo | Ação | Motivo |
|---|---|---|
| `static/assets/site.css` | alterar (grande) | Paleta do app; título "estilo E"; painéis; links; faixa; Party; Diário; rodapé |
| `src/pages/index.astro` | alterar | Topo com selo de loja; montador com avatares; Party nova; Diário com mockups; texto citando Impostor, Duvido e Contato |
| `src/scripts/home-motion.js` | alterar | Avatares que entram no montador; vídeos que só tocam visíveis; sai a animação do quadro |
| `static/assets/site.js` | alterar | Troca do selo pela loja do aparelho; sai o papagaio-entregador |
| `src/components/SiteFooter.astro` | alterar | Colunas, selos das lojas e ícones de Instagram, TikTok e YouTube |
| `src/components/StoreRow.astro` | alterar | Opção de mostrar só a loja do aparelho |
| `static/assets/landing/avatars/*.webp` | criar | Tikis de jogador do app (`app/assets/images/avatars/`), reduzidos para 128 px |
| `static/assets/landing/leaf.webp`, `frond.webp` | reusar | As folhas de 3x (660 px), mostradas a no máximo 330 px; hoje a de 440 px aparece esticada |
| `static/assets/landing/party-*.mp4/.webm` + pôster | criar | 3 cortes de 6–8 s de `marketing/video7-anuncio/fontes-gameplay/party-longa-*.mp4`, mudos, com cerca de 400 KB cada |
| `static/assets/landing/iphone-17-pro.png`, `android-frame.png` | criar | Moldura da Apple (`marketing/.../apple-bezel/`) e moldura Android (ver decisão 2) |
| `static/assets/landing/palavra-jogue-aloha.png` | criar | Tela da Palavra com JOGUE e ALOHA (ver decisão 1) |
| `tests/browser.spec.mjs` | alterar | Selo de loja no topo; sai o teste do papagaio; vídeos sem erro; sem rolagem lateral |
| `docs/DESIGN.md` | alterar | Registrar a direção "cara do app" |

## Fases

1. **Base do app.**
   - Tokens com a paleta do app.
   - Fundo escuro único, sem blocos de cor nem ondas.
   - Painéis como no lobby.
   - Título no "estilo E", em uma cor e um degradê.
   - Links como ação de texto âmbar com ícone, sem sublinhado grosso.
   - Folhas de 3x em tamanho real.
   - Luckiest com `text-box: trim-both cap alphabetic`, além do ajuste de métrica.

   *Prova:* capturas de 390 e 1440 px e um zoom nos botões para conferir a centralização.

2. **Topo e faixa.**
   - O botão vira o selo oficial da loja do aparelho: App Store no iPhone, Google Play no Android, as duas no computador.
   - A faixa de madeira fica reta, inteira por cima das seções e com a textura pintada do app.

   *Prova:* testes de UA iOS, Android e desktop no Playwright e captura da faixa sem corte.

3. **Montador.**
   - Margens e respiro no celular.
   - Cada pessoa a mais entra como um tiki-jogador na moldura do lobby (anel colorido), com pulinho.

   *Prova:* captura de 390 px com 2 e com 10 pessoas e o teste do montador.

4. **Party refeita.**
   - Saem o quadro de madeira e o papagaio.
   - Entram 3 celulares em leque, um por cima do outro, cada um com um minigame real em loop (`autoplay muted playsinline`), que só tocam quando visíveis.
   - Sobram título, uma frase e o selo da loja.

   *Prova:* captura, peso da página e console sem erro.

5. **Diário.**
   - Um iPhone e um Android.
   - A Palavra aparece com JOGUE e ALOHA preenchidas e o Radar ao lado.

   *Prova:* captura e o tamanho das imagens.

6. **Rodapé e revisão.**
   - Rodapé com colunas, selos e ícones das redes.
   - Texto citando Impostor, Duvido e Contato.
   - `npm test`, Playwright e `check:deploy`.
   - Folha de capturas para o dono.

## Decisões do dono

1. **Tela da Palavra com JOGUE e ALOHA:**
   - **(a) Recomendada:** golden real gerado no `aloha-app` com essas duas tentativas.
     - Ganho: é tela verdadeira, como pede a regra de marketing.
     - Custo: um teste de golden a mais no app.
   - **(b)** Tabuleiro refeito em HTML, digitando as letras ao vivo.
     - Ganho: animado.
     - Custo: é uma "tela conceitual", e a regra de marketing recusa isso.
2. **Moldura Android:**
   - **(a) Recomendada:** Pixel 9 Pro do repositório `jamesjingyi/mockup-device-frames` no GitHub.
     - Ganho: bonita e atual.
     - Custo: o repositório não declara licença, então é preciso pedir permissão ao autor ou aceitar o risco.
   - **(b)** Moldura Android simples desenhada em CSS (cantos, câmera furada).
     - Ganho: sem risco de licença.
     - Custo: menos realista.
   - **(c)** Dois iPhones, Apple oficial.
     - Ganho: zero risco.
     - Custo: perde o "iPhone e Android".
3. **Papagaio-entregador:** sai junto com o quadro da Party? A recomendação é sim, porque a seção nova não tem onde ele pousar.

## Outras melhorias (do Cabeção)

- **Texto do topo:** citar **Impostor, Duvido e Contato** (regra aprovada). Hoje cita Na Testa.
- **Dizer as três formas de jogar:** um celular passando de mão em mão, cada um no seu e sozinho, no Desafio diário. É regra aprovada.
- **Um destaque por tela:** só o selo da loja e a palavra-chave do título ganham cor.
- **Menos texto:** cortar a frase de apoio do montador e a nota do Premium da Party, que pode ir para o guia da Party.
- **Avaliação 5.0:** segue esperando qual loja.

## Riscos

- **Peso dos vídeos.** Controle: no máximo 3 × 400 KB, carregados só perto da seção (`preload="none"` e IntersectionObserver), com pôster em webp. Com movimento reduzido, só o pôster.
- **`text-box`:** é novo (Chrome 133+, Safari 18.2+). Sem ele, segue valendo o ajuste de métrica que já existe.
- **Cara de app escuro sem emoção** (a crítica antiga à selva). Compensação: o palco, os tikis, os vídeos e o motion carregam a emoção, enquanto a interface fica sóbria como no app.

## Tamanho

**Grande:** 6 fases. O maior trabalho está na Party (recortes de vídeo) e nas molduras.

Aguardando OK para começar.
