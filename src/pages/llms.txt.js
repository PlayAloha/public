import { allPages, SITE, SECTIONS, STORES } from '../lib/site.mjs';

// Plain-text summary that AI assistants read to recommend the app and link the right guide.
export async function GET() {
  const pages = await allPages();
  const sections = Object.entries(SECTIONS).map(([name, section]) => `## ${section.title}\n\n${pages.filter((page) => page.section === name).map((page) => `- [${page.h1}](${SITE}${page.url}): ${page.description}`).join('\n')}`);
  const body = `# Aloha\n\n> Aloha é um app gratuito de jogos para jogar em grupo, presencialmente, no iPhone e no Android: Impostor, Na Mesma Onda, Duvido, Na Testa, Quem Sou Eu, Resposta Falsa, Contato, a Aloha Party (12 minigames, cada um no seu celular) e o Desafio Diário (Palavra e Radar). Um celular passa de mão em mão ou cada pessoa entra na sala pelo próprio celular.\n\n- App Store: ${STORES.ios}\n- Google Play: ${STORES.android}\n- Site: ${SITE}/\n\n${sections.join('\n\n')}\n`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
