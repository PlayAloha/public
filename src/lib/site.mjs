import { getCollection } from 'astro:content';
import { markdown } from './markdown.mjs';

export const SITE = 'https://playaloha.app';
export const STORES = {
  ios: 'https://apps.apple.com/br/app/aloha/id6793700961',
  android: 'https://play.google.com/store/apps/details?id=com.dezoapps.aloha',
};
export const SECTIONS = {
  jogos: { label: 'Jogos', title: 'Como jogar cada jogo do Aloha', intro: 'Regras, dicas e variações de cada jogo do Aloha, explicadas do jeito que a turma entende em um minuto: Impostor, Duvido, Contato e mais.' },
  blog: { label: 'Blog', title: 'Ideias para jogar em grupo', intro: 'Guias para escolher o jogo certo para a turma, a festa, a viagem ou a noite em casa, com um celular só ou cada um no seu.' },
  novidades: { label: 'Novidades', title: 'Novidades do Aloha', intro: 'O que mudou em cada versão do Aloha: jogos novos, minigames da Aloha Party, desafios diários e ajustes para jogar melhor em grupo.' },
};
export const FOUNDER = { name: 'Vinícius Dezotti', linkedin: 'https://www.linkedin.com/in/vin%C3%ADcius-dezotti-4902651b9/' };
export const PERSON = { '@type': 'Person', name: FOUNDER.name, url: FOUNDER.linkedin, sameAs: [FOUNDER.linkedin], jobTitle: 'Founder' };
export const ORG = { '@type': 'Organization', name: 'Aloha', url: SITE, logo: `${SITE}/assets/landing/logo.webp`, founder: PERSON, sameAs: ['https://www.instagram.com/play.aloha/', 'https://www.tiktok.com/@play.aloha', 'https://www.youtube.com/@JogueAloha'] };
export const crumbs = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${SITE}${url}` })) });
export const isoDate = (date) => date.toISOString().slice(0, 10);
export const dateBR = (date) => date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Every guide, blog post and changelog entry, rendered, in display order. */
export async function allPages() {
  const pages = [];
  for (const section of Object.keys(SECTIONS)) {
    for (const entry of await getCollection(section)) {
      const h1 = entry.body.match(/^# (.+)$/m)?.[1] ?? entry.data.title;
      const rendered = markdown(entry.body.replace(/^# .+$/m, '').trim());
      pages.push({ ...entry.data, section, slug: entry.id, url: `/${section}/${entry.id}/`, h1, ...rendered });
    }
  }
  return pages.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || b.date - a.date);
}
