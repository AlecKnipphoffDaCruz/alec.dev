export const languages = { pt: 'Português (Brasil)', en: 'English' } as const;
export type Lang = keyof typeof languages;

export const ui = {
  pt: {
    'meta.title': 'Alec Knipphoff da Cruz · Backend Java em vídeo',
    'meta.description':
      'Vídeo-aulas de backend, banco de dados, arquitetura, mensageria e cloud, explicadas a partir de experiência real em produção.',
    'nav.home': 'Início',
    'nav.lessons': 'Aulas',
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
      'Aqui eu transformo isso em aulas: o conceito, o código e os problemas do mundo real. Cada aula vem com um repositório aberto.',
    'hero.cta.primary': 'Ver as aulas',
    'hero.cta.secondary': 'Sobre mim',
    'home.latest': 'Comece por aqui',
    'home.all': 'Ver todas as aulas',
    'featured.badge': 'Destaque',
    'featured.latest': 'Mais recente',
    'lessons.title': 'Aulas',
    'lessons.intro':
      'Backend, banco de dados, arquitetura, mensageria e cloud. Cada aula tem vídeo, explicação escrita e código.',
    'lessons.all': 'Todas',
    'lessons.empty': 'Nenhuma aula nesta trilha ainda.',
    'lesson.soon': 'Em breve',
    'lesson.back': 'Todas as aulas',
    'lesson.learn': 'O que você vai aprender',
    'lesson.timestamps': 'Capítulos',
    'lesson.repo': 'Ver repositório',
    'lesson.youtube': 'Assistir no YouTube',
    'lesson.related': 'Continue na trilha',
    'lesson.more': 'Outras aulas',
    'lesson.published': 'Publicado em',
    'lesson.videoLang': 'Vídeo em inglês',
    'lesson.play': 'Reproduzir vídeo',
    'about.title': 'Sobre',
    'about.lead': 'Desenvolvedor backend Java em Santa Cruz do Sul, RS.',
    'about.p1':
      'Estudo Ciência da Computação na UNISC e trabalho com backend Java. Na KTO, uma plataforma de iGaming, fui Software Developer Apprentice no time de cadastro, autenticação e KYC, e participei ativamente do dia a dia do time: da concepção e do desenvolvimento de novas funcionalidades às discussões de arquitetura e às decisões técnicas, sempre com sistemas rodando em produção. Antes disso, atuei como desenvolvedor full stack autônomo.',
    'about.p2':
      'Gosto de backend porque é onde as decisões têm consequência de verdade: escolhas de arquitetura, de dados e de integração aparecem rápido quando o sistema está no ar. Quase todo problema tem mais de um caminho, e cada um cobra seu preço em desempenho, consistência, complexidade ou prazo. O que me prende é pesar esses trade-offs e entender o porquê de cada escolha, não só o como. É isso que eu quero passar nas aulas: menos receita pronta e mais do raciocínio por trás dela.',
    'about.exp': 'Experiência',
    'about.edu': 'Formação e certificações',
    'about.stack': 'Stack',
    'contact.title': 'Bora conversar?',
    'contact.text': 'Sugestão de aula, dúvida ou proposta: me chama em qualquer um destes canais.',
    'footer.rights': 'Feito com Astro.',
  },
  en: {
    'meta.title': 'Alec Knipphoff da Cruz · Java Backend on video',
    'meta.description':
      'Video lessons on backend, databases, architecture, messaging and cloud, explained from real production experience.',
    'nav.home': 'Home',
    'nav.lessons': 'Lessons',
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
      'Here I turn that into lessons: the concept, the code, and real-world problems. Every lesson comes with an open repository.',
    'hero.cta.primary': 'Browse lessons',
    'hero.cta.secondary': 'About me',
    'home.latest': 'Start here',
    'home.all': 'See all lessons',
    'featured.badge': 'Featured',
    'featured.latest': 'Latest',
    'lessons.title': 'Lessons',
    'lessons.intro':
      'Backend, databases, architecture, messaging and cloud. Every lesson has a video, a written explanation and code.',
    'lessons.all': 'All',
    'lessons.empty': 'No lessons in this track yet.',
    'lesson.soon': 'Coming soon',
    'lesson.back': 'All lessons',
    'lesson.learn': "What you'll learn",
    'lesson.timestamps': 'Chapters',
    'lesson.repo': 'View repository',
    'lesson.youtube': 'Watch on YouTube',
    'lesson.related': 'Keep going in this track',
    'lesson.more': 'More lessons',
    'lesson.published': 'Published on',
    'lesson.videoLang': 'Video in Portuguese',
    'lesson.play': 'Play video',
    'about.title': 'About',
    'about.lead': 'Java backend developer based in Santa Cruz do Sul, Brazil.',
    'about.p1':
      "I study Computer Science at UNISC and work as a Java backend developer. At KTO, an iGaming platform, I was a Software Developer Apprentice on the sign-up, authentication and KYC team, and I took an active part in the team's day-to-day: from designing and building new features to architecture discussions and technical decisions, always with systems running in production. Before that, I worked as a freelance full stack developer.",
    'about.p2':
      "I love backend because it's where decisions really matter: architecture, data and integration choices show up fast once a system is live. Almost every problem has more than one solution, and each one costs something in performance, consistency, complexity or time. What keeps me hooked is weighing those trade-offs and understanding the why behind each choice, not just the how. That's what I want to share in these lessons: fewer ready-made recipes, more of the reasoning behind them.",
    'about.exp': 'Experience',
    'about.edu': 'Education and certifications',
    'about.stack': 'Stack',
    'contact.title': "Let's talk?",
    'contact.text': 'Lesson ideas, questions or opportunities: reach out on any of these.',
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
  lessons: { pt: '/aulas/', en: '/en/lessons/' },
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
  if (p.startsWith('/aulas') || p.startsWith('/lessons')) return 'lessons';
  if (p.startsWith('/sobre') || p.startsWith('/about')) return 'about';
  return 'home';
}

/** Rota equivalente no outro idioma (usada pelo seletor de idioma) */
export function alternatePath(url: URL, target: Lang): string {
  const lesson = url.pathname.match(/^\/(?:en\/lessons|aulas)\/([^/]+)/);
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
