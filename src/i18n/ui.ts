export const languages = { pt: 'PT', en: 'EN' } as const;
export type Lang = keyof typeof languages;

export const ui = {
  pt: {
    'meta.title': 'Alec Knipphoff da Cruz · Backend Java em vídeo',
    'meta.description':
      'Vídeo-aulas de backend, banco de dados, arquitetura, mensageria e cloud, explicadas a partir de experiência real em produção.',
    'nav.intro': 'Apresentação',
    'nav.featured': 'Destaque',
    'nav.lessons': 'Trilhas',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.menu': 'Abrir menu',
    'hero.eyebrow': '// backend · banco de dados · arquitetura · mensageria',
    'hero.title.a': 'Backend explicado do jeito que ele roda em',
    'hero.title.b': 'produção.',
    'hero.p1':
      'Sou Alec Knipphoff da Cruz, desenvolvedor backend Java. Trabalhei em um time de cadastro, autenticação e KYC, com Spring Boot, Kafka, Keycloak e PostgreSQL, em arquitetura hexagonal e migrando consumers de um monolito para microserviços.',
    'hero.p2':
      'Aqui eu transformo isso em aulas: o conceito, o código e os problemas que aparecem no mundo real. Cada aula vem com um repositório aberto para você rodar e quebrar.',
    'hero.cta.primary': 'Assistir apresentação',
    'hero.cta.secondary': 'Explorar aulas',
    'intro.label': '01 · Apresentação',
    'intro.title': 'Quem sou e o que você vai encontrar aqui',
    'intro.format.t': 'O formato',
    'intro.format.d': 'Aulas curtas e diretas: conceito, código ao vivo e os erros que acontecem de verdade.',
    'intro.focus.t': 'O foco',
    'intro.focus.d': 'Backend Java em produção: APIs, autenticação, eventos, banco de dados e cloud.',
    'intro.code.t': 'O código',
    'intro.code.d': 'Todo vídeo tem um repositório no GitHub, pronto para clonar e rodar.',
    'featured.label': '02 · Destaque',
    'featured.title': 'Comece por aqui',
    'featured.badge': 'Destaque',
    'featured.latest': 'Mais recente',
    'lessons.label': '03 · Trilhas',
    'lessons.title': 'Todas as aulas',
    'lessons.all': 'Todos',
    'lessons.empty': 'Nenhuma aula nesta trilha ainda.',
    'lesson.soon': 'Em breve',
    'lesson.back': 'Voltar para as aulas',
    'lesson.learn': 'O que você vai aprender',
    'lesson.timestamps': 'Capítulos',
    'lesson.repo': 'Ver repositório',
    'lesson.youtube': 'Assistir no YouTube',
    'lesson.related': 'Continue na trilha',
    'lesson.more': 'Outras aulas',
    'lesson.published': 'Publicado em',
    'lesson.videoLang': 'Vídeo em inglês',
    'lesson.play': 'Reproduzir vídeo',
    'about.label': '04 · Sobre',
    'about.title': 'Um pouco da minha história',
    'about.p1':
      'Estudo Ciência da Computação na UNISC e comecei no backend construindo coisas que precisavam funcionar de verdade. Na KTO, uma plataforma de iGaming, fui aprendiz de tecnologia no time de cadastro, autenticação e KYC: trabalhei com OAuth2, Keycloak e JWT, organizei código em arquitetura hexagonal e migrei um consumer Kafka do monolito para um microserviço.',
    'about.p2':
      'Também acompanhei deploys e logs com Kubernetes e ArgoCD e criei um agente de verificação de logs com o Claude. Fora isso, atuei como dev full stack autônomo e sou co-fundador da Clyst. Este canal é minha forma de consolidar o que aprendo e mostrar como eu penso sobre sistemas.',
    'about.exp': 'Experiência',
    'about.edu': 'Formação e certificações',
    'contact.label': '05 · Contato',
    'contact.title': 'Bora conversar?',
    'contact.text': 'Sugestão de aula, dúvida ou proposta: me chama em qualquer um destes canais.',
    'footer.rights': 'Feito com Astro.',
    'lang.switch': 'Idioma',
  },
  en: {
    'meta.title': 'Alec Knipphoff da Cruz · Java Backend on video',
    'meta.description':
      'Video lessons on backend, databases, architecture, messaging and cloud, explained from real production experience.',
    'nav.intro': 'Intro',
    'nav.featured': 'Featured',
    'nav.lessons': 'Tracks',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.menu': 'Open menu',
    'hero.eyebrow': '// backend · databases · architecture · messaging',
    'hero.title.a': 'Backend explained the way it actually runs in',
    'hero.title.b': 'production.',
    'hero.p1':
      "I'm Alec Knipphoff da Cruz, a Java backend developer. I worked on a sign-up, authentication and KYC team using Spring Boot, Kafka, Keycloak and PostgreSQL, with hexagonal architecture, and migrated consumers from a monolith to microservices.",
    'hero.p2':
      'Here I turn that into lessons: the concept, the code, and the problems that show up in the real world. Every lesson comes with an open repository you can run and break.',
    'hero.cta.primary': 'Watch the intro',
    'hero.cta.secondary': 'Explore lessons',
    'intro.label': '01 · Intro',
    'intro.title': "Who I am and what you'll find here",
    'intro.format.t': 'The format',
    'intro.format.d': 'Short, direct lessons: concept, live code, and the mistakes that really happen.',
    'intro.focus.t': 'The focus',
    'intro.focus.d': 'Java backend in production: APIs, authentication, events, databases and cloud.',
    'intro.code.t': 'The code',
    'intro.code.d': 'Every video has a GitHub repository, ready to clone and run.',
    'featured.label': '02 · Featured',
    'featured.title': 'Start here',
    'featured.badge': 'Featured',
    'featured.latest': 'Latest',
    'lessons.label': '03 · Tracks',
    'lessons.title': 'All lessons',
    'lessons.all': 'All',
    'lessons.empty': 'No lessons in this track yet.',
    'lesson.soon': 'Coming soon',
    'lesson.back': 'Back to lessons',
    'lesson.learn': "What you'll learn",
    'lesson.timestamps': 'Chapters',
    'lesson.repo': 'View repository',
    'lesson.youtube': 'Watch on YouTube',
    'lesson.related': 'Keep going in this track',
    'lesson.more': 'More lessons',
    'lesson.published': 'Published on',
    'lesson.videoLang': 'Video in Portuguese',
    'lesson.play': 'Play video',
    'about.label': '04 · About',
    'about.title': 'A bit of my story',
    'about.p1':
      'I study Computer Science at UNISC and got into backend by building things that had to actually work. At KTO, an iGaming platform, I was a technology apprentice on the sign-up, authentication and KYC team: I worked with OAuth2, Keycloak and JWT, organized code with hexagonal architecture, and migrated a Kafka consumer from the monolith to a microservice.',
    'about.p2':
      'I also followed deploys and logs with Kubernetes and ArgoCD, and built a log-checking agent using Claude. Beyond that, I worked as a freelance full stack developer and I am a co-founder of Clyst. This channel is how I consolidate what I learn and show how I think about systems.',
    'about.exp': 'Experience',
    'about.edu': 'Education and certifications',
    'contact.label': '05 · Contact',
    'contact.title': "Let's talk?",
    'contact.text': 'Lesson ideas, questions or opportunities: reach out on any of these.',
    'footer.rights': 'Built with Astro.',
    'lang.switch': 'Language',
  },
} as const;

export type UIKey = keyof (typeof ui)['pt'];

export function useT(lang: Lang) {
  return (key: UIKey) => ui[lang][key] ?? ui.pt[key];
}

export function getLang(url: URL): Lang {
  return url.pathname.startsWith('/en') ? 'en' : 'pt';
}

export const homePath = (lang: Lang) => (lang === 'en' ? '/en/' : '/');
export const lessonPath = (lang: Lang, slug: string) =>
  lang === 'en' ? `/en/lessons/${slug}/` : `/aulas/${slug}/`;

/** Rota equivalente no outro idioma (usada pelo seletor PT | EN) */
export function alternatePath(url: URL, target: Lang): string {
  const p = url.pathname;
  const lessonMatch = p.match(/^\/(?:en\/lessons|aulas)\/([^/]+)/);
  if (lessonMatch) return lessonPath(target, lessonMatch[1]);
  return homePath(target);
}

export function formatDate(d: Date, lang: Lang) {
  return d.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
