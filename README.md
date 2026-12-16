# Aloha — playaloha.app

Landing page oficial do Aloha, preparada para Cloudflare Workers Static Assets.

- Catálogo interativo dos jogos, Aloha Party e Desafio Diário.
- Artes oficiais e telas reais da versão 2.1.0.
- Links das lojas, QR code e convite adaptado ao aparelho.
- Métricas opcionais com consentimento e relatório privado de público.
- Privacidade, exclusão de dados, termos e suporte preservados.

## Rodar

Node 22.19 ou superior. `npm ci`, depois `npm run dev`.

## Testar e publicar

Veja [o guia de Cloudflare, domínio e métricas](docs/DEPLOY.md) e [a direção visual](docs/DESIGN.md).

`npm test` verifica o endpoint. `npm run test:browser` verifica as interações com a prévia local na porta 4173. `npm run check:deploy` valida sem publicar.

`npm run deploy:preview` publica uma prévia isolada. `npm run deploy` publica em **playaloha.app**. Esses comandos modificam a conta Cloudflare; a implementação local não os executou.

## Páginas oficiais

- [Início](https://playaloha.app/)
- [Política de Privacidade](https://playaloha.app/privacidade/)
- [Exclusão de dados](https://playaloha.app/exclusao-de-dados/)
- [Termos de Uso](https://playaloha.app/termos/)
- [Suporte](https://playaloha.app/suporte/)

O Aloha é uma plataforma de jogos sociais e party games para jogar sozinho ou presencialmente com amigos.

As páginas legais em HTML acompanham `docs/legal/` do repositório `PlayAloha/aloha-app`; em caso de divergência entre idiomas, prevalece o texto em português.
