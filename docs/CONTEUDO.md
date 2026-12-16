# Guias, blog e novidades

As páginas de texto do site saem de arquivos Markdown em `content/`. O Astro lê essas pastas como coleções (`src/content.config.mjs`), confere o cabeçalho de cada arquivo e gera o HTML em `dist/`, junto com o `sitemap.xml` e o `llms.txt` (o resumo que assistentes de IA leem). Com `npm run dev`, cada arquivo salvo aparece na hora em http://localhost:4321.

| Pasta | Vira | Para quê |
|---|---|---|
| `content/jogos/` | `/jogos/<nome>/` | Como jogar cada jogo, a Party e o Desafio Diário |
| `content/blog/` | `/blog/<nome>/` | Guias amplos ("jogos para jogar em grupo", "jogos de festa") |
| `content/novidades/` | `/novidades/<nome>/` | Nota de cada versão do app |

## Publicar um post novo

1. Copie um arquivo da mesma pasta. O nome do arquivo vira o endereço; números ou data no começo (`03-` ou `2026-12-07-`) só ordenam e saem do link.
2. Preencha o cabeçalho, com textos entre aspas: `title` (aba do navegador e Google), `description` (de 120 a 160 caracteres), `date` (AAAA-MM-DD). Opcionais: `updated`, `art` (imagem de `assets/landing/`), `players`, `mode`, `game`, `order`.
3. Escreva com `#` para o título, `##` para seções, listas, tabelas com `|` e links `[texto](/jogos/impostor/)`.
4. Uma seção `## Perguntas frequentes` com perguntas em `###` vira FAQ no Google automaticamente.
5. Rode `npm test`: ele falha se faltar campo no cabeçalho, se a descrição for curta, se houver link quebrado entre guias ou JSON-LD inválido.

## Regras do texto

- Só fatos do app: regras, número de jogadores e nomes vêm do `app_pt.arb` e do catálogo na `main` do aloha-app. Nada de preço, avaliação ou número de downloads.
- Cada versão nova do app ganha uma nota em `content/novidades/` com o texto do "O que há de novo".
- Cada jogo novo ganha um guia em `content/jogos/` e entra na tabela de `content/blog/jogos-para-jogar-em-grupo.md`.
