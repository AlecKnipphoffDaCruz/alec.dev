export const languages = { pt: 'Português (Brasil)', en: 'English' } as const;
export type Lang = keyof typeof languages;

export const ui = {
  pt: {
    'meta.title': 'Alec Knipphoff da Cruz · Backend Java em vídeo',
    'meta.description':
      'Portfólio em vídeo: projetos e conceitos de backend explicados por quem constrói, com o código aberto.',
    'nav.home': 'Início',
    'nav.lessons': 'Vídeos',
    'nav.about': 'Sobre',
    'nav.menu': 'Menu',
    'nav.lang': 'Idioma',
    'hero.window': 'apresentacao.mp4',
    'hero.caption': 'backend java · 2 min',
    'hero.scroll': 'role para baixo',
    'hero.hi': 'Oi, eu sou o Alec.',
    'hero.title.a': 'Backend explicado do jeito que ele roda em',
    'hero.title.b': 'produção.',
    'hero.p1':
      'Sou desenvolvedor backend Java. Trabalhei num time de cadastro, autenticação e KYC com Spring Boot, Kafka, Keycloak e PostgreSQL.',
    'hero.p2':
      'Em vez de só listar projetos, aqui eu mostro em vídeo como penso, construo e decido. Cada vídeo registra um projeto ou conceito que eu domino, com o código aberto para conferir.',
    'hero.cta.primary': 'Ver os vídeos',
    'hero.cta.secondary': 'Sobre mim',
    'home.latest': 'Comece por aqui',
    'home.all': 'Ver todos os vídeos',
    'featured.badge': 'Destaque',
    'featured.latest': 'Mais recente',
    'lessons.title': 'Vídeos',
    'lessons.intro':
      'Projetos e conceitos de backend, banco de dados, arquitetura, mensageria e cloud, explicados com código e com as decisões por trás deles.',
    'lessons.all': 'Todos',
    'lessons.empty': 'Nenhum vídeo neste tema ainda.',
    'lesson.soon': 'Em breve',
    'lesson.back': 'Todos os vídeos',
    'lesson.learn': 'Neste vídeo',
    'lesson.timestamps': 'Capítulos',
    'lesson.repo': 'Ver repositório',
    'lesson.youtube': 'Assistir no YouTube',
    'lesson.related': 'Mais sobre este tema',
    'lesson.more': 'Outros vídeos',
    'lesson.published': 'Publicado em',
    'lesson.videoLang': 'Vídeo em inglês',
    'lesson.play': 'Reproduzir vídeo',
    'about.title': 'Sobre',
    'about.lead': 'Desenvolvedor backend Java em Santa Cruz do Sul, RS.',
    'about.p1':
      'Estudo Ciência da Computação na UNISC e trabalho com backend Java. Na KTO, uma plataforma de iGaming, fui Software Developer Apprentice no time de cadastro, autenticação e KYC, e participei ativamente do dia a dia do time: da concepção e do desenvolvimento de novas funcionalidades às discussões de arquitetura e às decisões técnicas, sempre com sistemas rodando em produção. Antes disso, atuei como desenvolvedor full stack autônomo.',
    'about.p2':
      'Gosto de backend porque é onde as decisões têm consequência de verdade: escolhas de arquitetura, de dados e de integração aparecem rápido quando o sistema está no ar. Quase todo problema tem mais de um caminho, e cada um cobra seu preço em desempenho, consistência, complexidade ou prazo. O que me prende é pesar esses trade-offs e entender o porquê de cada escolha, não só o como. É isso que eu registro aqui: menos receita pronta e mais do raciocínio por trás dela.',
    'about.exp': 'Experiência',
    'about.edu': 'Formação e certificações',
    'about.stack': 'Stack',
    'contact.title': 'Bora conversar?',
    'contact.text': 'Quer conversar sobre um projeto, tirar uma dúvida ou fazer uma proposta? Me chama em qualquer um destes canais.',
    'footer.rights': 'Feito com Astro.',
  },
  en: {
    'meta.title': 'Alec Knipphoff da Cruz · Java Backend on video',
    'meta.description':
      'A video portfolio: backend projects and concepts explained by someone who builds them, with open code.',
    'nav.home': 'Home',
    'nav.lessons': 'Videos',
    'nav.about': 'About',
    'nav.menu': 'Menu',
    'nav.lang': 'Language',
    'hero.window': 'intro.mp4',
    'hero.caption': 'java backend · 2 min',
    'hero.scroll': 'scroll down',
    'hero.hi': "Hi, I'm Alec.",
    'hero.title.a': 'Backend explained the way it actually runs in',
    'hero.title.b': 'production.',
    'hero.p1':
      "I'm a Java backend developer. I worked on a sign-up, authentication and KYC team with Spring Boot, Kafka, Keycloak and PostgreSQL.",
    'hero.p2':
      'Instead of just listing projects, here I show on video how I think, build and decide. Each video documents a project or concept I know well, with the code open for you to check.',
    'hero.cta.primary': 'Browse videos',
    'hero.cta.secondary': 'About me',
    'home.latest': 'Start here',
    'home.all': 'See all videos',
    'featured.badge': 'Featured',
    'featured.latest': 'Latest',
    'lessons.title': 'Videos',
    'lessons.intro':
      'Backend, database, architecture, messaging and cloud projects and concepts, explained with code and the decisions behind them.',
    'lessons.all': 'All',
    'lessons.empty': 'No videos on this topic yet.',
    'lesson.soon': 'Coming soon',
    'lesson.back': 'All videos',
    'lesson.learn': 'In this video',
    'lesson.timestamps': 'Chapters',
    'lesson.repo': 'View repository',
    'lesson.youtube': 'Watch on YouTube',
    'lesson.related': 'More on this topic',
    'lesson.more': 'More videos',
    'lesson.published': 'Published on',
    'lesson.videoLang': 'Video in Portuguese',
    'lesson.play': 'Play video',
    'about.title': 'About',
    'about.lead': 'Java backend developer based in Santa Cruz do Sul, Brazil.',
    'about.p1':
      "I study Computer Science at UNISC and work as a Java backend developer. At KTO, an iGaming platform, I was a Software Developer Apprentice on the sign-up, authentication and KYC team, and I took an active part in the team's day-to-day: from designing and building new features to architecture discussions and technical decisions, always with systems running in production. Before that, I worked as a freelance full stack developer.",
    'about.p2':
      "I love backend because it's where decisions really matter: architecture, data and integration choices show up fast once a system is live. Almost every problem has more than one solution, and each one costs something in performance, consistency, complexity or time. What keeps me hooked is weighing those trade-offs and understanding the why behind each choice, not just the how. That's what I document here: fewer ready-made recipes, more of the reasoning behind them.",
    'about.exp': 'Experience',
    'about.edu': 'Education and certifications',
    'about.stack': 'Stack',
    'contact.title': "Let's talk?",
    'contact.text': 'Want to talk about a project, ask a question or make an offer? Reach out on any of these.',
    'footer.rights': 'Built with Astro.',
  },
} as const;

export type UIKey = keyof (typeof ui)['pt'];

export function useT(lang: Lang) {
  return (key: UIKey) => ui[lang][key] ?? ui.pt[key];
}

export function getLang(url: URL): Lang {
  return url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'pt';
}

/** Rotas por idioma */
const paths = {
  home: { pt: '/', en: '/en/' },
  lessons: { pt: '/videos/', en: '/en/videos/' },
  about: { pt: '/sobre/', en: '/en/about/' },
} as const;
export type Page = keyof typeof paths;

export const pagePath = (page: Page, lang: Lang) => paths[page][lang];
export const homePath = (lang: Lang) => paths.home[lang];
export const lessonsPath = (lang: Lang) => paths.lessons[lang];
export const lessonPath = (lang: Lang, slug: string) => `${paths.lessons[lang]}${slug}/`;

/** Qual página do menu está ativa */
export function currentPage(url: URL): Page {
  const p = url.pathname.replace(/^\/en/, '') || '/';
  if (p.startsWith('/videos')) return 'lessons';
  if (p.startsWith('/sobre') || p.startsWith('/about')) return 'about';
  return 'home';
}

/** Rota equivalente no outro idioma (usada pelo seletor de idioma) */
export function alternatePath(url: URL, target: Lang): string {
  const lesson = url.pathname.match(/^\/(?:en\/)?videos\/([^/]+)/);
  if (lesson) return lessonPath(target, lesson[1]);
  return pagePath(currentPage(url), target);
}

export function formatDate(d: Date, lang: Lang) {
  return d.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
