import type { Lang } from '../i18n/ui';

export type TrackSlug = 'backend' | 'banco' | 'arquitetura' | 'mensageria' | 'cloud';

/** Paleta pequena e dessaturada, com o ciano como âncora. */
export const tracks: Record<TrackSlug, { name: Record<Lang, string>; color: string }> = {
  backend: { name: { pt: 'Backend', en: 'Backend' }, color: '#22D3EE' },
  banco: { name: { pt: 'Banco de dados', en: 'Databases' }, color: '#7DD3A8' },
  arquitetura: { name: { pt: 'Arquitetura', en: 'Architecture' }, color: '#A5B4FC' },
  mensageria: { name: { pt: 'Mensageria', en: 'Messaging' }, color: '#F0B37E' },
  cloud: { name: { pt: 'Cloud', en: 'Cloud' }, color: '#93C5FD' },
};

export const trackOrder: TrackSlug[] = ['backend', 'banco', 'arquitetura', 'mensageria', 'cloud'];

export const levels: Record<string, Record<Lang, string>> = {
  iniciante: { pt: 'Iniciante', en: 'Beginner' },
  intermediario: { pt: 'Intermediário', en: 'Intermediate' },
  avancado: { pt: 'Avançado', en: 'Advanced' },
};
