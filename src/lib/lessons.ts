import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Lesson = CollectionEntry<'lessons'> & { slug: string; lang: Lang };

/** Todas as aulas de um idioma. O id do glob é "<slug>/<lang>". */
export async function getLessons(lang: Lang): Promise<Lesson[]> {
  const all = await getCollection('lessons');
  return all
    .map((e) => {
      const [slug, l] = e.id.split('/');
      return { ...e, slug, lang: l as Lang };
    })
    .filter((e) => e.lang === lang);
}

const isPublished = (l: Lesson) => l.data.status === 'publicado' && !!l.data.youtubeId;
const byDateDesc = (a: Lesson, b: Lesson) =>
  (b.data.publishedAt?.getTime() ?? 0) - (a.data.publishedAt?.getTime() ?? 0);

export function getPresentation(list: Lesson[]) {
  return list.find((l) => l.data.isPresentation);
}

export function getFeatured(list: Lesson[]) {
  return list.find((l) => l.data.featured && isPublished(l) && !l.data.isPresentation);
}

export function getLatest(list: Lesson[], exclude?: Lesson) {
  return list
    .filter((l) => isPublished(l) && !l.data.isPresentation && l.slug !== exclude?.slug)
    .sort(byDateDesc)[0];
}

/** Grade: tudo menos a apresentação, mais recentes primeiro, "em breve" no fim. */
export function getGrid(list: Lesson[]) {
  const rest = list.filter((l) => !l.data.isPresentation);
  return [...rest.filter(isPublished).sort(byDateDesc), ...rest.filter((l) => !isPublished(l))];
}

export function getPublishedLessons(list: Lesson[]) {
  return list.filter((l) => isPublished(l) && !l.data.isPresentation);
}

export function ytThumb(id: string, quality: 'maxresdefault' | 'hqdefault' = 'hqdefault') {
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}

/** "01:23" ou "1:02:03" em segundos */
export function toSeconds(t: string) {
  return t.split(':').map(Number).reduce((acc, n) => acc * 60 + n, 0);
}
