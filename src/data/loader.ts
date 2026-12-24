import manifestJson from '../../data/manifest.json';
import legacyWirelessMd from '../../data/legacy_wireless_overview.md?raw';
import quizBankMd from '../../CCNP_ENCOR_v8_Modules_1_29_Quizzes.md?raw';
import checkpointExamsMd from '../../CCNP_ENCOR_v8_Checkpoint_and_Final_Exams.md?raw';
import type { ChapterData, FlatNavItem, Manifest, Subsection } from '../types/study';

const chapterModules = import.meta.glob('../../data/chapters/ch*.json', {
  eager: true,
  import: 'default',
}) as Record<string, ChapterData>;

const bonusModules = import.meta.glob('../../data/bonus/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, ChapterData>;

const exhibitImageModules = import.meta.glob('../../ccnp_encor_v8_quiz_images/*.{jpg,jpeg,png,webp,gif}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const checkpointImageModules = import.meta.glob('../../ccnp_encor_v8_checkpoint_images/*.{jpg,jpeg,png,webp,gif}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const studyVisualModules = import.meta.glob('../../study_visuals/*.{jpg,jpeg,png,webp,gif}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

export const manifest = manifestJson as Manifest;
export const legacyWirelessContent = legacyWirelessMd;
export const quizBankMarkdown = quizBankMd;
export const checkpointExamsMarkdown = checkpointExamsMd;

export interface CheckpointExamItem {
  id: number;
  title: string;
  category: 'checkpoint' | 'skills' | 'final';
  markdown: string;
}

export function parseCheckpointExams(rawMd: string): {
  intro: string;
  exams: CheckpointExamItem[];
} {
  const parts = rawMd.split(/(?=^## Exam \d+)/m);
  const intro = (parts[0] ?? '').trim();
  const exams: CheckpointExamItem[] = [];

  for (const part of parts.slice(1)) {
    const firstLine = part.split(/\r?\n/, 1)[0] ?? '';
    const match = firstLine.match(/^## Exam (\d+):\s*(.+)$/);
    if (!match) continue;
    const id = Number(match[1]);
    const title = match[2].trim();
    const category: CheckpointExamItem['category'] =
      id <= 11 ? 'checkpoint' : id <= 13 ? 'skills' : 'final';
    exams.push({ id, title, category, markdown: part.trim() });
  }

  return { intro, exams };
}

export interface QuizBankModule {
  id: number;
  title: string;
  slug: string;
  markdown: string;
}

export function parseQuizBankModules(rawMd: string): {
  intro: string;
  modules: QuizBankModule[];
} {
  const parts = rawMd.split(/(?=^## Module \d+)/m);
  const intro = (parts[0] ?? '').trim();
  const modules: QuizBankModule[] = [];

  for (const part of parts.slice(1)) {
    const firstLine = part.split(/\r?\n/, 1)[0] ?? '';
    const match = firstLine.match(/^## Module (\d+):\s*(.+)$/);
    if (!match) continue;
    const id = Number(match[1]);
    const title = match[2].trim();
    const slug = firstLine
      .replace(/^##\s*/, '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
    modules.push({ id, title, slug, markdown: part.trim() });
  }

  return { intro, modules };
}

const chaptersById = new Map<string, ChapterData>();
const subsectionLookup = new Map<
  string,
  { chapter: ChapterData; subsection: Subsection; isBonus: boolean }
>();

for (const ch of Object.values(chapterModules)) {
  chaptersById.set(String(ch.chapter_id), ch);
  for (const sub of ch.subsections) {
    subsectionLookup.set(sub.id, { chapter: ch, subsection: sub, isBonus: false });
  }
}

for (const ch of Object.values(bonusModules)) {
  chaptersById.set(String(ch.chapter_id), ch);
  for (const sub of ch.subsections) {
    subsectionLookup.set(sub.id, { chapter: ch, subsection: sub, isBonus: true });
  }
}

const exhibitImagesByKey = new Map<string, string>();
for (const [path, url] of Object.entries(exhibitImageModules)) {
  const filename = path.split('/').pop() ?? path;
  exhibitImagesByKey.set(`ccnp_encor_v8_quiz_images/${filename}`, url);
  exhibitImagesByKey.set(filename, url);
}
for (const [path, url] of Object.entries(checkpointImageModules)) {
  const filename = path.split('/').pop() ?? path;
  exhibitImagesByKey.set(`ccnp_encor_v8_checkpoint_images/${filename}`, url);
  if (!exhibitImagesByKey.has(filename)) {
    exhibitImagesByKey.set(filename, url);
  }
}
for (const [path, url] of Object.entries(studyVisualModules)) {
  const filename = path.split('/').pop() ?? path;
  exhibitImagesByKey.set(`study_visuals/${filename}`, url);
  if (!exhibitImagesByKey.has(filename)) {
    exhibitImagesByKey.set(filename, url);
  }
}

export function getNextChapterId(chapterId: string): string | null {
  const orderedIds: string[] = [];
  for (const part of manifest.parts) {
    for (const ch of part.chapters) {
      orderedIds.push(ch.chapter_id);
    }
  }
  for (const bm of manifest.bonus_modules) {
    orderedIds.push(bm.chapter_id);
  }
  const idx = orderedIds.indexOf(chapterId);
  if (idx >= 0 && idx < orderedIds.length - 1) {
    return orderedIds[idx + 1];
  }
  return null;
}

export function getSubsectionEntry(id: string) {
  return subsectionLookup.get(id) ?? null;
}

export function getChapterById(chapterId: string) {
  return chaptersById.get(chapterId) ?? null;
}

export function resolveExhibitImage(relPath: string | null): string | null {
  if (!relPath) return null;
  const normalized = relPath.replace(/^\.\//, '').replace(/\\/g, '/');
  if (exhibitImagesByKey.has(normalized)) {
    return exhibitImagesByKey.get(normalized) ?? null;
  }
  const filename = normalized.split('/').pop() ?? normalized;
  return exhibitImagesByKey.get(filename) ?? null;
}

export const flatNavItems: FlatNavItem[] = (() => {
  const list: FlatNavItem[] = [];
  for (const part of manifest.parts) {
    for (const ch of part.chapters) {
      for (const sub of ch.subsections) {
        list.push({
          kind: 'subsection',
          id: sub.id,
          title: sub.title,
          chapterId: ch.chapter_id,
          chapterTitle: ch.title,
          partTitle: part.title,
          isBonus: false,
          pageRange: sub.page_range,
        });
      }
    }
  }
  for (const bm of manifest.bonus_modules) {
    for (const sub of bm.subsections) {
      list.push({
        kind: 'subsection',
        id: sub.id,
        title: sub.title,
        chapterId: bm.chapter_id,
        chapterTitle: bm.title,
        partTitle: 'Bonus ENARSI Track',
        isBonus: true,
        pageRange: sub.page_range,
      });
    }
  }
  list.push({
    kind: 'legacy',
    id: 'legacy-wireless',
    title: 'Wireless Reference (Ch 17–21)',
    chapterId: '17–21',
    chapterTitle: 'Legacy ENCOR v1.0 Wireless',
    partTitle: 'Legacy Reference',
    isBonus: false,
  });
  return list;
})();

export const coreSubsectionIds = flatNavItems
  .filter((item) => item.kind === 'subsection' && !item.isBonus)
  .map((item) => item.id);
