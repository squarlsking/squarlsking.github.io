import { getCollection, type CollectionEntry } from 'astro:content';
import { localizedPath, type Locale } from './locale';

export type NoteKind = 'course' | 'paper' | 'project';
export type NoteEntry = CollectionEntry<'notes'> | CollectionEntry<'notesEn'>;

export function kindLabel(kind: NoteKind, locale: Locale = 'zh'): string {
  const labels = {
    en: { course: 'Note', paper: 'Paper', project: 'Project' },
    zh: { course: '笔记', paper: '论文', project: '项目' }
  };
  return labels[locale][kind];
}

export interface NoteViewModel {
  id: string;
  title: string;
  summary: string;
  date: Date;
  kind: NoteKind;
  tags: string[];
  featured: boolean;
  link?: string;
  url: string;
}

const toViewModel = (note: NoteEntry, locale: Locale): NoteViewModel => ({
  id: note.id,
  title: note.data.title,
  summary: note.data.summary,
  date: note.data.date,
  kind: note.data.kind,
  tags: note.data.tags,
  featured: note.data.featured,
  link: note.data.link,
  url: localizedPath(locale, `/notes/${note.id}/`)
});

export function getNoteEntries(locale: Locale) {
  return locale === 'en' ? getCollection('notesEn') : getCollection('notes');
}

export async function getNotes(locale: Locale = 'zh'): Promise<NoteViewModel[]> {
  const notes = await getNoteEntries(locale);

  return notes
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((note) => toViewModel(note, locale));
}

/** Rough reading time from summary length (no full body scan). */
export function estimateReadMinutes(summary: string): number {
  const chars = summary.replace(/\s+/g, ' ').trim().length;
  const minutes = Math.ceil(chars / 420);
  return Math.max(1, Math.min(60, minutes));
}

export interface NotesYearGroup {
  year: number;
  items: NoteViewModel[];
}

export async function getNotesByYear(locale: Locale = 'zh'): Promise<NotesYearGroup[]> {
  const notes = await getNotes(locale);
  const byYear = new Map<number, NoteViewModel[]>();

  for (const note of notes) {
    const year = note.date.getUTCFullYear();
    const bucket = byYear.get(year);
    if (bucket) {
      bucket.push(note);
    } else {
      byYear.set(year, [note]);
    }
  }

  return [...byYear.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, items]) => ({ year, items }));
}
