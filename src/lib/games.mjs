// Games shown on the site. Player counts and modes follow app/lib/domain/game_catalog.dart on aloha-app main:
// local = one phone passed around (localAvailable), connected = each player on their own phone (available).
export const GAMES = [
  { id: 'impostor', name: 'Impostor', pitch: 'Todo mundo sabe a palavra. Menos um.', min: 4, max: 10, local: true, connected: true },
  { id: 'na-mesma-onda', name: 'Na Mesma Onda', pitch: 'Uma pista, um alvo escondido e a mesa no ponteiro.', min: 2, max: 10, local: true, connected: true },
  { id: 'na-testa', name: 'Na Testa', pitch: 'Celular na testa. A turma descreve, você adivinha.', min: 2, max: 10, local: true, connected: false },
  { id: 'quem-sou-eu', name: 'Quem Sou Eu', pitch: 'Todo mundo sabe quem você é. Só você não.', min: 2, max: 10, local: true, connected: true },
  { id: 'resposta-falsa', name: 'Resposta Falsa', pitch: 'Invente uma resposta e veja quem cai nela.', min: 3, max: 8, local: false, connected: true },
  { id: 'duvido', name: 'Duvido', pitch: 'Diga um item da lista secreta. Sem ideia? Blefe.', min: 4, max: 10, local: true, connected: false },
  { id: 'contato', name: 'Contato', pitch: 'Troque dicas e arranque a palavra letra por letra.', min: 4, max: 8, local: true, connected: false },
];

export const PARTY_MINIGAMES = ['Salada Tropical', 'Totem de Tiki', 'Passos do Hula', 'Rabisco às Cegas', 'Cronômetro', 'Memória', 'Voo do Papagaio', 'Tambores da Floresta', 'Garçom do Luau', 'Às Escuras', 'Na Mira', 'Palavra'];

// Store rating shown near the download button. Keep null until the owner confirms the store and the value.
export const RATING = null; // e.g. { value: '5,0', store: 'App Store' }
