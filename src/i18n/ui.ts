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
      'Estudo Ciência da Computação na UNISC e comecei no backend construindo coisas que precisavam funcionar de verdade. Na KTO, uma plataforma de iGaming, fui Software Developer Apprentice no time de cadastro, autenticação e KYC: trabalhei com OAuth2, Keycloak e JWT, organizei código em arquitetura hexagonal e migrei um consumer Kafka do monolito para um microserviço.',
    'about.p2':
      'Também acompanhei deploys e logs com Kubernetes e ArgoCD e criei um agente de verificação de logs com o Claude. Fora isso, atuei como dev full stack autônomo e sou co-fundador da Clyst. Este canal é minha forma de consolidar o que aprendo e mostrar como eu penso sobre sistemas.',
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
      'I study Computer Science at UNISC and got into backend by building things that had to actually work. At KTO, an iGaming platform, I was a Software Developer Apprentice on the sign-up, authentication and KYC team: I worked with OAuth2, Keycloak and JWT, organized code with hexagonal architecture, and migrated a Kafka consumer from the monolith to a microservice.',
    'about.p2':
      'I also followed deploys and logs with Kubernetes and ArgoCD, and built a log-checking agent using Claude. Beyond that, I worked as a freelance full stack developer and I am a co-founder of Clyst. This channel is how I consolidate what I learn and show how I think about systems.',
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
