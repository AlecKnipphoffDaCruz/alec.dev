import type { Lang } from '../i18n/ui';

export const profile = {
  name: 'Alec Knipphoff da Cruz',
  location: 'Santa Cruz do Sul, RS, Brasil',
  linkedin: 'https://www.linkedin.com/in/alec-knipphoff-da-cruz-155358314',
  github: 'https://github.com/AlecKnipphoffDaCruz',
  email: 'alecknipcruz@gmail.com',
  stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Keycloak', 'Docker', 'AWS'],
};

/** Ícones em src/assets/stack/<icon>.svg */
export type StackItem = { name: string; icon: string; note: Record<Lang, string> };

export const stackMain: StackItem[] = [
  { name: 'Java', icon: 'java', note: { pt: 'linguagem principal', en: 'main language' } },
  { name: 'Spring Boot', icon: 'spring', note: { pt: 'APIs e microserviços', en: 'APIs and microservices' } },
  { name: 'PostgreSQL', icon: 'postgresql', note: { pt: 'banco do dia a dia', en: 'everyday database' } },
  { name: 'Kafka', icon: 'apachekafka', note: { pt: 'eventos entre serviços', en: 'events between services' } },
  { name: 'Keycloak', icon: 'keycloak', note: { pt: 'OAuth2, OIDC e JWT', en: 'OAuth2, OIDC and JWT' } },
  { name: 'Docker', icon: 'docker', note: { pt: 'tudo roda em container', en: 'everything runs in a container' } },
  { name: 'AWS', icon: 'amazonwebservices', note: { pt: 'Cloud Practitioner', en: 'Cloud Practitioner' } },
];

export const stackExtra: StackItem[] = [
  { name: 'Kubernetes', icon: 'kubernetes', note: { pt: 'básico', en: 'basics' } },
  { name: 'Argo CD', icon: 'argocd', note: { pt: 'deploys e logs', en: 'deploys and logs' } },
  { name: 'React', icon: 'react', note: { pt: 'front quando precisa', en: 'frontend when needed' } },
  { name: 'Tailwind', icon: 'tailwindcss', note: { pt: 'este site', en: 'this site' } },
  { name: 'Git', icon: 'git', note: { pt: 'sempre', en: 'always' } },
  { name: 'Python', icon: 'python', note: { pt: 'machine learning na faculdade', en: 'ML at university' } },
];

type Item = { role: Record<Lang, string>; org: string; period: Record<Lang, string> };

export const experience: Item[] = [
  {
    role: { pt: 'Software Developer Apprentice', en: 'Software Developer Apprentice' },
    org: 'KTO · Apollo Operations',
    period: { pt: 'até out/2026', en: 'until Oct 2026' },
  },
  {
    role: { pt: 'Desenvolvedor full stack autônomo', en: 'Freelance Full Stack Developer' },
    org: 'Teccon Engenharia e Tecnologia',
    period: { pt: 'fev/2026 – jun/2026', en: 'Feb 2026 – Jun 2026' },
  },
  {
    role: { pt: 'Co-fundador', en: 'Co-founder' },
    org: 'Clyst',
    period: { pt: 'startup', en: 'startup' },
  },
];

export const education: Item[] = [
  {
    role: { pt: 'Ciência da Computação', en: 'B.Sc. Computer Science' },
    org: 'UNISC',
    period: { pt: 'em andamento', en: 'in progress' },
  },
  {
    role: { pt: 'AWS Certified Cloud Practitioner', en: 'AWS Certified Cloud Practitioner' },
    org: 'CLF-C02',
    period: { pt: 'out/2026', en: 'Oct 2026' },
  },
  {
    role: { pt: 'Inglês avançado (C2)', en: 'English, C2 level' },
    org: 'EF SET',
    period: { pt: 'certificado', en: 'certified' },
  },
];
