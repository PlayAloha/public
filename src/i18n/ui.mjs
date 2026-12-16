// The site in three languages. Portuguese lives at the root; English and Spanish under /en/ and /es/.
// Game and minigame names, taglines and rules follow the app's own catalogs (app_pt/en/es.arb on aloha-app main).
// Guides, blog and news exist in Portuguese only, so the English and Spanish pages never link to them.

export const LANGS = ['pt', 'en', 'es'];
export const LANG_META = {
  pt: { prefix: '', html: 'pt-BR', og: 'pt_BR', label: 'PT', name: 'Português' },
  en: { prefix: '/en', html: 'en', og: 'en_US', label: 'EN', name: 'English' },
  es: { prefix: '/es', html: 'es', og: 'es_ES', label: 'ES', name: 'Español' },
};
export const home = (lang) => `${LANG_META[lang].prefix}/`;

// Help and legal pages: one address per language (the Portuguese ones are what the stores link to, via redirects).
export const LEGAL = {
  support: { pt: '/suporte/', en: '/en/support/', es: '/es/soporte/' },
  privacy: { pt: '/privacidade/', en: '/en/privacy/', es: '/es/privacidad/' },
  terms: { pt: '/termos/', en: '/en/terms/', es: '/es/terminos/' },
  deletion: { pt: '/exclusao-de-dados/', en: '/en/data-deletion/', es: '/es/eliminacion-de-datos/' },
};
export const legalAlternates = (key) => LEGAL[key];

export const STORE_LINKS = {
  pt: { ios: 'https://apps.apple.com/br/app/aloha/id6793700961', android: 'https://play.google.com/store/apps/details?id=com.dezoapps.aloha' },
  en: { ios: 'https://apps.apple.com/us/app/aloha/id6793700961', android: 'https://play.google.com/store/apps/details?id=com.dezoapps.aloha&hl=en' },
  es: { ios: 'https://apps.apple.com/es/app/aloha/id6793700961', android: 'https://play.google.com/store/apps/details?id=com.dezoapps.aloha&hl=es' },
};
export const BADGES = {
  pt: { ios: ['/assets/landing/app-store.svg', 165, 55, 'Baixar na App Store'], android: ['/assets/landing/google-play.png', 185, 55, 'Disponível no Google Play'] },
  en: { ios: ['/assets/landing/app-store-en.svg', 165, 55, 'Download on the App Store'], android: ['/assets/landing/google-play-en.png', 185, 55, 'Get it on Google Play'] },
  es: { ios: ['/assets/landing/app-store-es.svg', 165, 55, 'Consíguelo en el App Store'], android: ['/assets/landing/google-play-es.png', 185, 55, 'Descargar en Google Play'] },
};

export const UI = {
  pt: {
    skip: 'Pular para o conteúdo', brand: 'Aloha, página inicial', mainNav: 'Navegação principal', langNav: 'Idioma',
    nav: [['/jogos/', 'Como jogar'], ['/blog/', 'Blog'], ['/novidades/', 'Novidades']],
    dock: { label: 'Atalhos', games: 'Jogos', party: 'Party', daily: 'Diário', guides: 'Guias', cta: 'Baixar' },
    footer: {
      tagline: 'Jogos para jogar junto, cara a cara.', social: 'Aloha nas redes', gamesNav: 'Jogos e guias', gamesTitle: 'Jogos',
      games: [['/jogos/', 'Como jogar'], ['/blog/', 'Blog'], ['/novidades/', 'Novidades']],
      helpNav: 'Ajuda e documentos', helpTitle: 'Ajuda', help: ['Suporte', 'Privacidade', 'Termos', 'Exclusão de dados'],
      prefs: 'Preferências de métricas', stores: 'Baixe grátis',
    },
    notice: {
      title: 'Ajuda a gente a conhecer a turma?', text: 'Podemos medir visitas, jogos explorados e cliques nas lojas? Sem nome, e-mail ou identificador pessoal. Você escolhe.',
      how: 'Como usamos essas informações', accept: 'Permitir', decline: 'Agora não',
      dntTitle: 'Sua preferência de privacidade está ativa.', dntText: 'Seu navegador pediu para não ser rastreado. Respeitamos essa escolha e não enviamos métricas de uso do site.', ok: 'Entendi',
    },
    help: 'Ajuda', updatedPrefix: '',
  },
  en: {
    skip: 'Skip to content', brand: 'Aloha, home page', mainNav: 'Main navigation', langNav: 'Language',
    nav: [['/en/#jogos', 'Games'], ['/en/#party', 'Party'], ['/en/support/', 'Help']],
    dock: { label: 'Shortcuts', games: 'Games', party: 'Party', daily: 'Daily', guides: null, cta: 'Download' },
    footer: {
      tagline: 'Games to play together, face to face.', social: 'Aloha on social media', gamesNav: 'Games', gamesTitle: 'Games',
      games: [['/en/#jogos', 'All games'], ['/en/#party', 'Aloha Party'], ['/en/#diario', 'Daily challenge']],
      helpNav: 'Help and documents', helpTitle: 'Help', help: ['Support', 'Privacy', 'Terms', 'Data deletion'],
      prefs: 'Analytics preferences', stores: 'Download free',
    },
    notice: {
      title: 'Help us get to know the crowd?', text: 'May we count visits, games explored and store clicks? No name, email or personal identifier. Your call.',
      how: 'How we use this information', accept: 'Allow', decline: 'Not now',
      dntTitle: 'Your privacy preference is on.', dntText: 'Your browser asked not to be tracked. We respect that and send no site analytics.', ok: 'Got it',
    },
    help: 'Help',
  },
  es: {
    skip: 'Saltar al contenido', brand: 'Aloha, página de inicio', mainNav: 'Navegación principal', langNav: 'Idioma',
    nav: [['/es/#jogos', 'Juegos'], ['/es/#party', 'Party'], ['/es/soporte/', 'Ayuda']],
    dock: { label: 'Atajos', games: 'Juegos', party: 'Party', daily: 'Diario', guides: null, cta: 'Descargar' },
    footer: {
      tagline: 'Juegos para jugar juntos, cara a cara.', social: 'Aloha en redes', gamesNav: 'Juegos', gamesTitle: 'Juegos',
      games: [['/es/#jogos', 'Todos los juegos'], ['/es/#party', 'Aloha Party'], ['/es/#diario', 'Desafío diario']],
      helpNav: 'Ayuda y documentos', helpTitle: 'Ayuda', help: ['Soporte', 'Privacidad', 'Términos', 'Eliminación de datos'],
      prefs: 'Preferencias de métricas', stores: 'Descarga gratis',
    },
    notice: {
      title: '¿Nos ayudas a conocer al grupo?', text: '¿Podemos medir visitas, juegos explorados y clics en las tiendas? Sin nombre, correo ni identificador personal. Tú eliges.',
      how: 'Cómo usamos esta información', accept: 'Permitir', decline: 'Ahora no',
      dntTitle: 'Tu preferencia de privacidad está activa.', dntText: 'Tu navegador pidió no ser rastreado. Respetamos esa elección y no enviamos métricas del sitio.', ok: 'Entendido',
    },
    help: 'Ayuda',
  },
};

// The seven games, in each language.
export const GAME_TEXT = {
  en: {
    impostor: ['Impostor', 'Everyone knows the word. Except one.'],
    'na-mesma-onda': ['On the Same Page', 'One clue, a hidden target and the whole table on the dial.'],
    'na-testa': ['On the Forehead', 'Phone on your forehead. The group describes, you guess.'],
    'quem-sou-eu': ['Who Am I', 'Everyone knows who you are. Except you.'],
    'resposta-falsa': ['Fake Answer', 'Make up an answer and see who falls for it.'],
    duvido: ['I Doubt It', 'Name an item from the secret list. No idea? Bluff.'],
    contato: ['Contact', 'Trade clues and pry the word out letter by letter.'],
  },
  es: {
    impostor: ['Impostor', 'Todos saben la palabra. Menos uno.'],
    'na-mesma-onda': ['En la Misma Onda', 'Una pista, un blanco escondido y la mesa en la aguja.'],
    'na-testa': ['En la Frente', 'Celular en la frente. El grupo describe, tú adivinas.'],
    'quem-sou-eu': ['Quién Soy', 'Todos saben quién eres. Menos tú.'],
    'resposta-falsa': ['Respuesta Falsa', 'Inventa una respuesta y mira quién cae.'],
    duvido: ['Lo Dudo', 'Di un elemento de la lista secreta. ¿Sin idea? Blofea.'],
    contato: ['Contacto', 'Intercambia pistas y saca la palabra letra por letra.'],
  },
};

// Party minigames in the app's draw order: [id, name, tagline, rule].
export const MINIGAMES = {
  pt: [
    ['cronometro', 'Cronômetro', 'Pare o relógio no tempo exato', 'Toque para parar o cronômetro o mais perto do alvo, para mais ou para menos. Quem chegar mais perto vence!'],
    ['memoria', 'Memória', 'Repita a sequência que cresce', 'Decore a sequência e repita tocando os símbolos antes de o tempo acabar. A cada acerto vem outra, maior. Quem for mais longe vence!'],
    ['palavra', 'Palavra', 'Ache a palavra antes de todos', 'A mesma palavra para todos, em até 6 chutes: as cores mostram as letras certas. Quem acertar primeiro vence.'],
    ['holofote', 'Às Escuras', 'Fuja da luz no escuro', 'Arraste o polegar para mover o seu tiki e fuja da luz no escuro. Se a luz pegar o seu tiki, você sai. Quem durar mais vence!'],
    ['totem', 'Totem de Tiki', 'Empilhe o totem mais alto', 'Toque para soltar cada tiki e empilhe sem derrubar. No fim, a torre mais alta em pé vence!'],
    ['frutas', 'Salada Tropical', 'Corte frutas, fuja dos ouriços', 'Deslize o dedo para cortar as frutas. Abacaxi dourado vale +5; ouriço tira 3. Mais pontos vence!'],
    ['papagaio', 'Voo do Papagaio', 'Voe entre os bambus', 'Toque para bater as asas e passe pelos vãos dos bambus. Bateu, acabou. Quem passar mais vãos vence!'],
    ['garcom', 'Garçom do Luau', 'Equilibre a torre de copos', 'Celular em pé: gire como um volante para equilibrar a torre de copos. Quem durar mais vence!'],
    ['hula', 'Passos do Hula', 'Aperte a seta da vez a tempo', 'Aperte a seta da vez antes que a fila encha. Errou ou a fila encheu, perde uma vida; são três. Último de pé vence!'],
    ['tambores', 'Tambores da Floresta', 'Toque o ritmo dos tambores', 'Ouça a batida e toque igual nos tambores. A cada acerto vem uma batida a mais. Quem for mais longe vence!'],
    ['mira', 'Na Mira', 'Vote em quem a mesa aponta', 'Três perguntas sobre a mesa. Vote em segredo em quem a mesa vai escolher; acertou o mais votado, +1.'],
    ['rabisco', 'Rabisco às Cegas', 'Decore a forma e redesenhe num traço', 'Uma forma aparece por 3 s e some: redesenhe de memória, num traço só. O celular dá a nota pelo formato.'],
  ],
  en: [
    ['cronometro', 'Stopwatch', 'Stop the clock at the exact time', 'Tap to stop the timer as close to the target as you can, over or under. Closest wins!'],
    ['memoria', 'Memory', 'Repeat the growing sequence', 'Memorize the sequence and tap it back before time runs out. Every hit brings a longer one. Whoever goes furthest wins!'],
    ['palavra', 'Word', 'Find the word before everyone', 'Same word for everyone, up to 6 guesses: the colors show the right letters. First to get it wins.'],
    ['holofote', 'In the Dark', 'Dodge the light in the dark', 'Drag your thumb to move your tiki and escape the light. If the light catches your tiki, you\'re out. Last one caught wins!'],
    ['totem', 'Tiki Totem', 'Stack the tallest tiki tower', 'Tap to drop each tiki and stack without toppling. At the end, the tallest standing tower wins!'],
    ['frutas', 'Tropical Salad', 'Slice fruit, dodge the urchins', 'Swipe to slice the fruit. Golden pineapple is worth +5; an urchin costs 3. Most points wins!'],
    ['papagaio', 'Parrot Flight', 'Fly between the bamboo', 'Tap to flap and fly through the gaps in the bamboo. One hit and you\'re out. Most gaps wins!'],
    ['garcom', 'Luau Waiter', 'Balance the tower of glasses', 'Phone upright: steer it like a wheel to balance the glass tower. Longest survivor wins!'],
    ['hula', 'Hula Steps', 'Hit the arrow in time', 'Press the next arrow before the line fills up. A miss or a full line costs a life; you have three. Last one standing wins!'],
    ['tambores', 'Forest Drums', 'Tap back the drum rhythm', 'Listen to the beat and drum it back. Every hit adds one more beat. Whoever goes furthest wins!'],
    ['mira', 'In the Crosshairs', 'Vote for who the table will pick', 'Three questions about the table. Secretly vote for who the table will pick; pick the most voted, +1.'],
    ['rabisco', 'Blind Doodle', 'Redraw the shape from memory', 'A shape shows for 3 s and disappears: redraw it from memory, in a single stroke. Your phone scores the shape.'],
  ],
  es: [
    ['cronometro', 'Cronómetro', 'Para el reloj en el tiempo exacto', 'Toca para detener el cronómetro lo más cerca del objetivo, por arriba o por abajo. ¡Gana quien quede más cerca!'],
    ['memoria', 'Memoria', 'Repite la secuencia que crece', 'Memoriza la secuencia y repítela antes de que se acabe el tiempo. Cada acierto trae otra, más larga. ¡Gana quien llegue más lejos!'],
    ['palavra', 'Palabra', 'Encuentra la palabra antes que nadie', 'La misma palabra para todos, en hasta 6 intentos: los colores muestran las letras correctas. Gana quien acierte primero.'],
    ['holofote', 'A Oscuras', 'Huye de la luz en la oscuridad', 'Arrastra el pulgar para mover a tu tiki y huye de la luz. Si la luz atrapa a tu tiki, quedas fuera. ¡Gana quien dure más!'],
    ['totem', 'Tótem Tiki', 'Apila el tótem más alto', 'Toca para soltar cada tiki y apila sin derribar. ¡Al final, gana la torre más alta en pie!'],
    ['frutas', 'Ensalada Tropical', 'Corta frutas, esquiva los erizos', 'Desliza el dedo para cortar las frutas. La piña dorada vale +5; el erizo resta 3. ¡Gana quien sume más!'],
    ['papagaio', 'Vuelo del Loro', 'Vuela entre los bambúes', 'Toca para aletear y pasa por los huecos del bambú. Si chocas, se acabó. ¡Gana quien pase más huecos!'],
    ['garcom', 'Mesero del Luau', 'Equilibra la torre de vasos', 'Celular de pie: gíralo como un volante para equilibrar la torre de vasos. ¡Gana quien dure más!'],
    ['hula', 'Pasos del Hula', 'Toca la flecha a tiempo', 'Toca la flecha de turno antes de que se llene la fila. Fallar o fila llena cuesta una vida; tienes tres. ¡Gana el último en pie!'],
    ['tambores', 'Tambores del Bosque', 'Toca el ritmo de los tambores', 'Escucha el ritmo y tócalo igual en los tambores. Cada acierto suma un golpe más. ¡Gana quien llegue más lejos!'],
    ['mira', 'En la Mira', 'Vota por quien elegirá la mesa', 'Tres preguntas sobre la mesa. Vota en secreto por quien elegirá la mesa; si aciertas al más votado, +1.'],
    ['rabisco', 'Garabato a Ciegas', 'Redibuja la forma de memoria', 'Una forma aparece 3 s y desaparece: redibújala de memoria, de un solo trazo. El celular le pone nota a la forma.'],
  ],
};

// Home page copy.
export const HOME = {
  pt: {
    title: 'Aloha: jogos para jogar em grupo no celular | Impostor, Party e mais',
    description: 'Jogos para jogar em grupo com os amigos, cara a cara: Impostor, Duvido, Contato, Na Mesma Onda, Na Testa, Quem Sou Eu, Resposta Falsa, a Aloha Party com 12 minigames e o Desafio Diário. Grátis para iPhone e Android.',
    appDescription: 'Jogos para jogar em grupo, cara a cara',
    hero: ['Tem gente reunida?', 'Tem jogo!'], lead: 'Impostor, Duvido, Contato e muito mais para jogar junto, cara a cara. Num celular só ou cada um no seu.',
    free: 'Grátis', seeGames: 'Ver os jogos', partyArtAlt: 'Três tikis do Aloha comemoram com um troféu de abacaxi dourado',
    gamesTitle: ['Qual é o', 'jogo da noite?'],
    people: 'Quantos vocês são?', less: 'Menos uma pessoa', more: 'Mais uma pessoa', phones: 'E os celulares?',
    phoneOpts: ['Tanto faz', 'Um só, passando', 'Cada um no seu'], fitOne: 'jogo combina com vocês', fitMany: 'jogos combinam com vocês',
    players: (game) => `${game.min} a ${game.max} pessoas`, modes: ['1 ou vários celulares', 'Um celular', 'Cada um no seu'],
    partyPitch: '12 minigames ao mesmo tempo e um campeão.', rules: 'Regras de todos os jogos',
    partyTitle: ['Amigos, amigos.', 'Troféus à parte.'], partyLead: 'Todo mundo joga ao mesmo tempo, cada um no seu celular. São 12 minigames: escolha um no varal para ver como é.',
    varal: 'Os 12 minigames da Party', count: ['Minigame', 'de 12'], playing: 'sendo jogado no Aloha',
    facts: ['Todos ao mesmo tempo', 'Cada um no seu celular', 'Placar no fim de cada um'], partyHow: 'Como funciona a Party',
    dailyChip: 'Desafio diário', dailyTitle: ['Sem a turma?', 'Todo dia tem jogo.'], dailyLead: 'Um desafio novo por dia, igual para todo mundo. Dá para jogar sozinho.', dailyHow: 'Como funcionam Palavra e Radar',
    daily: [['Palavra', 'Cinco letras, cinco tentativas.', 'Palavra no iPhone, com JOGUE e ALOHA já tentadas'], ['Radar', 'Chegue à palavra pelo significado.', 'Radar num Android, com palpites ordenados pela proximidade de significado']],
    guidesTitle: ['Ideias para', 'a turma'], guidesAll: 'Ver todos os guias',
    faqTitle: ['Perguntas', 'rápidas'], faqMiss: 'Não achou a sua?', faqSupport: 'Fale com o suporte',
    faq: [
      ['Todo mundo precisa baixar o app?', 'Depende do jogo. Nos jogos de um celular só, basta um aparelho com o Aloha. Nas salas e na Aloha Party, cada pessoa usa o app no próprio celular.'],
      ['Dá para jogar de graça?', 'Sim. O Aloha é grátis para baixar e tem jogos e desafios para começar de graça. Há anúncios e compras no app. O Premium oferece recursos extras, incluindo a Aloha Party; as condições e os preços aparecem no app antes da compra.'],
      ['Precisa de internet?', 'Os jogos de um celular só funcionam passando o aparelho de mão em mão. As salas, em que cada um joga no seu celular, e a Aloha Party precisam de internet.'],
      ['É um jogo online à distância?', 'O Aloha foi feito para encontros presenciais: ouvir as pistas, ver as reações e rir junto fazem parte da brincadeira. Nas salas, a internet só conecta os celulares de quem está reunido.'],
    ],
    faqHelp: ['Como consigo ajuda com compras ou dados?', 'Veja o', 'Suporte', 'a', 'Política de Privacidade', 'ou como pedir a', 'exclusão de dados'],
    downloadTag: 'Grátis', downloadTitle: ['Bora', 'jogar?'], downloadLead: 'No iPhone e no Android.',
    qr: 'Está no computador? Abra no celular', qrAlt: 'QR code para abrir playaloha.app no celular', qrText: 'Aponte a câmera do celular e escolha sua loja.',
    marquee: ['Impostor', 'Na Mesma Onda', 'Na Testa', 'Quem Sou Eu', 'Resposta Falsa', 'Duvido', 'Contato', 'Aloha Party'],
    currency: 'BRL',
  },
  en: {
    title: 'Aloha: party games to play together on your phone | Impostor, Party and more',
    description: 'Party games to play with friends, face to face: Impostor, I Doubt It, Contact, On the Same Page, On the Forehead, Who Am I, Fake Answer, the Aloha Party with 12 minigames and the Daily Challenge. Free on iPhone and Android.',
    appDescription: 'Party games to play together, face to face',
    hero: ['Got people over?', 'Got games!'], lead: 'Impostor, I Doubt It, Contact and much more to play together, face to face. On one phone or each on their own.',
    free: 'Free', seeGames: 'See the games', partyArtAlt: 'Three Aloha tikis celebrate with a golden pineapple trophy',
    gamesTitle: ['What\'s the', 'game tonight?'],
    people: 'How many of you?', less: 'One person less', more: 'One person more', phones: 'And the phones?',
    phoneOpts: ['Either way', 'One, passed around', 'Each on their own'], fitOne: 'game fits your group', fitMany: 'games fit your group',
    players: (game) => `${game.min}–${game.max} players`, modes: ['1 or more phones', 'One phone', 'Each on their own'],
    partyPitch: '12 minigames at once and one champion.', rules: null,
    partyTitle: ['Friends are friends.', 'The trophy is mine.'], partyLead: 'Everyone plays at once, each on their own phone. There are 12 minigames: pick one on the line to see how it plays.',
    varal: 'The 12 Party minigames', count: ['Minigame', 'of 12'], playing: 'being played in Aloha',
    facts: ['Everyone at once', 'Each on their own phone', 'Scores after each one'], partyHow: null,
    dailyChip: 'Daily challenge', dailyTitle: ['No crowd?', 'A game every day.'], dailyLead: 'A new challenge every day, the same for everyone. You can play solo.', dailyHow: null,
    daily: [['Word', 'Five letters, five tries.', 'Word on an iPhone'], ['Radar', 'Reach the word by its meaning.', 'Radar on an Android phone, with guesses ranked by closeness in meaning']],
    guidesTitle: null,
    faqTitle: ['Quick', 'questions'], faqMiss: 'Didn\'t find yours?', faqSupport: 'Talk to support',
    faq: [
      ['Does everyone need to download the app?', 'It depends on the game. In one-phone games, a single device with Aloha is enough. In rooms and in the Aloha Party, each person uses the app on their own phone.'],
      ['Can I play for free?', 'Yes. Aloha is free to download and has games and challenges to start for free. There are ads and in-app purchases. Premium offers extra features, including the Aloha Party; terms and prices are shown in the app before purchase.'],
      ['Do I need internet?', 'One-phone games work by passing the phone from hand to hand. Rooms, where everyone plays on their own phone, and the Aloha Party need internet.'],
      ['Is it an online game to play remotely?', 'Aloha is made for getting together in person: hearing the clues, seeing the reactions and laughing together are part of the fun. In rooms, the internet only connects the phones of the people in the same place.'],
    ],
    faqHelp: ['How do I get help with purchases or data?', 'See', 'Support', 'the', 'Privacy Policy', 'or how to request', 'data deletion'],
    downloadTag: 'Free', downloadTitle: ['Ready to', 'play?'], downloadLead: 'On iPhone and Android.',
    qr: 'On a computer? Open it on your phone', qrAlt: 'QR code to open playaloha.app on your phone', qrText: 'Point your phone\'s camera and pick your store.',
    marquee: ['Impostor', 'On the Same Page', 'On the Forehead', 'Who Am I', 'Fake Answer', 'I Doubt It', 'Contact', 'Aloha Party'],
    currency: 'USD',
  },
  es: {
    title: 'Aloha: juegos para jugar en grupo con el celular | Impostor, Party y más',
    description: 'Juegos para jugar en grupo con amigos, cara a cara: Impostor, Lo Dudo, Contacto, En la Misma Onda, En la Frente, Quién Soy, Respuesta Falsa, la Aloha Party con 12 minijuegos y el Desafío Diario. Gratis en iPhone y Android.',
    appDescription: 'Juegos para jugar en grupo, cara a cara',
    hero: ['¿Hay gente reunida?', '¡Hay juego!'], lead: 'Impostor, Lo Dudo, Contacto y mucho más para jugar juntos, cara a cara. En un solo celular o cada uno en el suyo.',
    free: 'Gratis', seeGames: 'Ver los juegos', partyArtAlt: 'Tres tikis de Aloha celebran con un trofeo de piña dorada',
    gamesTitle: ['¿Cuál es el', 'juego de la noche?'],
    people: '¿Cuántos son?', less: 'Una persona menos', more: 'Una persona más', phones: '¿Y los celulares?',
    phoneOpts: ['Da igual', 'Uno solo, pasándolo', 'Cada uno el suyo'], fitOne: 'juego encaja con ustedes', fitMany: 'juegos encajan con ustedes',
    players: (game) => `${game.min} a ${game.max} personas`, modes: ['1 o varios celulares', 'Un celular', 'Cada uno el suyo'],
    partyPitch: '12 minijuegos a la vez y un campeón.', rules: null,
    partyTitle: ['Amigos son amigos.', 'El trofeo es mío.'], partyLead: 'Todos juegan a la vez, cada uno en su celular. Son 12 minijuegos: elige uno en el tendedero para ver cómo es.',
    varal: 'Los 12 minijuegos de la Party', count: ['Minijuego', 'de 12'], playing: 'jugándose en Aloha',
    facts: ['Todos a la vez', 'Cada uno en su celular', 'Marcador al final de cada uno'], partyHow: null,
    dailyChip: 'Desafío diario', dailyTitle: ['¿Sin el grupo?', 'Todos los días hay juego.'], dailyLead: 'Un reto nuevo cada día, igual para todos. Se puede jugar solo.', dailyHow: null,
    daily: [['Palabra', 'Cinco letras, cinco intentos.', 'Palabra en un iPhone'], ['Radar', 'Llega a la palabra por su significado.', 'Radar en un Android, con intentos ordenados por cercanía de significado']],
    guidesTitle: null,
    faqTitle: ['Preguntas', 'rápidas'], faqMiss: '¿No encontraste la tuya?', faqSupport: 'Habla con soporte',
    faq: [
      ['¿Todos tienen que descargar la app?', 'Depende del juego. En los juegos de un solo celular, basta un aparato con Aloha. En las salas y en la Aloha Party, cada persona usa la app en su propio celular.'],
      ['¿Se puede jugar gratis?', 'Sí. Aloha es gratis para descargar y tiene juegos y retos para empezar gratis. Hay anuncios y compras en la app. Premium ofrece funciones extra, incluida la Aloha Party; las condiciones y los precios aparecen en la app antes de comprar.'],
      ['¿Necesita internet?', 'Los juegos de un solo celular funcionan pasando el aparato de mano en mano. Las salas, donde cada uno juega en su celular, y la Aloha Party necesitan internet.'],
      ['¿Es un juego en línea a distancia?', 'Aloha está hecho para encuentros en persona: oír las pistas, ver las reacciones y reír juntos son parte del juego. En las salas, internet solo conecta los celulares de quienes están reunidos.'],
    ],
    faqHelp: ['¿Cómo consigo ayuda con compras o datos?', 'Mira', 'Soporte', 'la', 'Política de Privacidad', 'o cómo pedir la', 'eliminación de datos'],
    downloadTag: 'Gratis', downloadTitle: ['¿Vamos a', 'jugar?'], downloadLead: 'En iPhone y Android.',
    qr: '¿En la computadora? Ábrelo en el celular', qrAlt: 'Código QR para abrir playaloha.app en el celular', qrText: 'Apunta la cámara del celular y elige tu tienda.',
    marquee: ['Impostor', 'En la Misma Onda', 'En la Frente', 'Quién Soy', 'Respuesta Falsa', 'Lo Dudo', 'Contacto', 'Aloha Party'],
    currency: 'USD',
  },
};
