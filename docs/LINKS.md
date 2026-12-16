# Links do Aloha: onde trocar e qual usar

A partir de 15/12/2026 o **Linktree sai de tudo**. Todo link de divulgação aponta para `https://playaloha.app`, que leva cada aparelho para a loja certa e conta de onde veio a visita (`npm run report -- --html`).

**Só troque depois que o site estiver no ar** (`npm run deploy` e conferir https://playaloha.app no celular). Até lá, `playaloha.app` não serve a página nova.

## Como montar o link

`https://playaloha.app/?utm_source=ORIGEM&utm_medium=MEIO&utm_campaign=CAMPANHA&utm_content=CRIATIVO`

| Parâmetro | Valores aceitos | Exemplo |
|---|---|---|
| `utm_source` | instagram, tiktok, facebook, youtube, kwai, whatsapp, google, linktree, qr, newsletter, email, app | `instagram` |
| `utm_medium` | bio, story, paid_social, cpc, social, organic, referral, qr, email, share | `paid_social` |
| `utm_campaign` | qualquer nome curto: minúsculas, números, `-` ou `_`, até 40 caracteres | `party-dezembro` |
| `utm_content` | o criativo do anúncio, no mesmo formato | `video-tikis-30s` |

Valores fora da lista viram `other`. Nada de nome de pessoa ou e-mail nos rótulos. Sem UTM, o site ainda reconhece clique de anúncio da Meta, Google e TikTok (pela presença de `fbclid`, `gclid` ou `ttclid`) e visitas vindas do navegador interno do Instagram, Facebook e TikTok.

## Onde trocar

| Lugar | Hoje | Trocar para |
|---|---|---|
| TikTok, Editar perfil → Links → Site | `linktr.ee/dezoapps` | `https://playaloha.app/?utm_source=tiktok&utm_medium=bio` |
| Instagram, Editar perfil → Links (primeiro da lista) | App Store e Google Play | `https://playaloha.app/?utm_source=instagram&utm_medium=bio` (as lojas podem ficar como 2º e 3º) |
| Instagram, sticker de link no story do Destaque **Baixe já!** | `linktr.ee/dezoapps` | `https://playaloha.app/?utm_source=instagram&utm_medium=story` |
| YouTube, descrição do canal e dos vídeos | — | `https://playaloha.app/?utm_source=youtube&utm_medium=bio` |
| Anúncios Meta (Instagram/Facebook), URL do site no anúncio | Linktree ou loja | `https://playaloha.app/?utm_source=instagram&utm_medium=paid_social&utm_campaign=NOME&utm_content=CRIATIVO` (use `facebook` quando o posicionamento for Facebook) |
| Anúncios TikTok, URL de destino | Linktree ou loja | `https://playaloha.app/?utm_source=tiktok&utm_medium=paid_social&utm_campaign=NOME&utm_content=CRIATIVO` |
| Google Play Console → Presença na loja → Detalhes do app → Site | — | `https://playaloha.app` |
| App Store Connect → Informações do app → URL de marketing | — | `https://playaloha.app` |
| App Store Connect → URL de suporte e Política (se ainda em github.io) | `playaloha.github.io/public/...` | `https://playaloha.app/support/` e `https://playaloha.app/privacy-policy/` |
| Linktree (`linktr.ee/dezoapps`) | lista de links | deixe um único link para `https://playaloha.app/?utm_source=linktree&utm_medium=referral`, para quem ainda tiver o endereço antigo |
| App Aloha, `AlohaSite.home` em `app/lib/data/services/external_links.dart` (legenda de compartilhar a Party) | `playaloha.github.io/public/` | `https://playaloha.app/?utm_source=app&utm_medium=share` (vai numa versão nova do app) |

Os Termos e a Política dentro do app (`AlohaLegal`) podem continuar em `playaloha.github.io` enquanto o GitHub Pages estiver no ar. Ao trocar, use `https://playaloha.app/terms-of-use/` e `https://playaloha.app/privacy-policy/`.

## Instalações por campanha

O site conta visitas e cliques nas lojas, não instalações. Para fechar o funil:

- **Google Play:** o botão do Google Play já leva a origem e a campanha (`referrer=utm_source…`). Veja em Play Console → Estatísticas → **Aquisição de usuários** → por campanha UTM.
- **App Store:** gere o token em App Store Connect → Analytics → **Campanhas** → Gerar link e copie o valor `pt=`. Coloque em `APP_STORE_PROVIDER_TOKEN` no `assets/landing.js`; o botão passa a levar a campanha (`ct=`) e as instalações aparecem por campanha no App Analytics.
