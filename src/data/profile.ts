import type { Lang } from '../i18n/ui';

export const profile = {
  name: 'Alec Knipphoff da Cruz',
  location: 'Santa Cruz do Sul, RS, Brasil',
  linkedin: 'https://www.linkedin.com/in/alec-knipphoff-da-cruz-155358314',
  github: 'https://github.com/AlecKnipphoffDaCruz',
  email: 'alecknipcruz@gmail.com',
  stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Keycloak', 'Docker', 'AWS'],
};

type Item = { role: Record<Lang, string>; org: string; period: Record<Lang, string> };

export const experience: Item[] = [
  {
    role: { pt: 'Aprendiz de tecnologia', en: 'Technology Apprentice' },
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
