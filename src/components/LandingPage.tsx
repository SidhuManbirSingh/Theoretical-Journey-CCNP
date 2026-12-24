import { useMemo, useState } from 'react';
import { manifest } from '../data/loader';
import type { ChapterTestResult, ManifestChapterMeta } from '../types/study';

interface LandingPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenLegacyWireless: () => void;
  onOpenQuizBank: () => void;
  onOpenCheckpointExams: () => void;
  completedIds: string[];
  totalCoreCount: number;
  chapterTests: Record<string, ChapterTestResult>;
}

type FilterGroup = 'all' | 'core' | 'bonus' | 'legacy';

export function LandingPage({
  isDark,
  onToggleTheme,
  onOpenChapter,
  onOpenLegacyWireless,
  onOpenQuizBank,
  onOpenCheckpointExams,
  completedIds,
  totalCoreCount,
  chapterTests,
}: LandingPageProps) {
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<FilterGroup>('all');

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const completedCoreCount = useMemo(() => {
    let count = 0;
    for (const part of manifest.parts) {
      for (const ch of part.chapters) {
        for (const sub of ch.subsections) {
          if (completedSet.has(sub.id)) count += 1;
        }
      }
    }
    return count;
  }, [completedSet]);

  const overallPct =
    totalCoreCount > 0 ? Math.round((completedCoreCount / totalCoreCount) * 100) : 0;

  const q = query.trim().toLowerCase();

  const matches = (ch: ManifestChapterMeta, partTitle: string) => {
    if (!q) return true;
    return (
      ch.title.toLowerCase().includes(q) ||
      `ch ${ch.chapter_id}`.includes(q) ||
      ch.chapter_id.toLowerCase() === q ||
      partTitle.toLowerCase().includes(q) ||
      ch.subsections.some(
        (s) => s.title.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)
      )
    );
  };

  const renderChapterCard = (ch: ManifestChapterMeta, partLabel: string, isBonus = false) => {
    const doneInChapter = ch.subsections.filter((s) => completedSet.has(s.id)).length;
    const totalInChapter = ch.subsections.length;
    const pct = totalInChapter > 0 ? Math.round((doneInChapter / totalInChapter) * 100) : 0;
    const mcqTotal = ch.subsections.reduce((acc, s) => acc + (s.mcq_count ?? 0), 0);
    const labTotal = ch.subsections.reduce((acc, s) => acc + (s.practical_count ?? 0), 0);

    return (
      <button
        key={ch.chapter_id}
        type="button"
        onClick={() => onOpenChapter(ch.chapter_id)}
        className="text-left rounded-lg border border-line bg-surface p-5 hover:border-accent transition-colors flex flex-col justify-between gap-4 shadow-none group"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[11.5px] font-medium text-highlight tabular-nums">
              {isBonus ? ch.chapter_id : `CH ${ch.chapter_id.padStart(2, '0')}`}
            </span>
            <span className="font-mono text-[11px] text-muted tabular-nums">
              {isBonus ? 'ENARSI Bonus' : `pp. ${ch.page_range.book}`}
            </span>
          </div>

          <h3 className="text-[16px] font-semibold text-ink group-hover:text-accent transition-colors leading-[1.35]">
            {ch.title}
          </h3>

          <div className="mt-1 text-[12px] text-muted truncate">{partLabel}</div>
        </div>

        <div className="space-y-2.5 pt-3 border-t border-line w-full">
          <div className="h-[3px] w-full bg-line overflow-hidden">
            <div
              className="h-full bg-accent transition-[width] duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-muted tabular-nums">
            <span>
              {totalInChapter} sections · {mcqTotal} MCQs
              {labTotal > 0 ? ` · ${labTotal} labs` : ''}
            </span>
            <span className="flex items-center gap-2">
              {chapterTests[ch.chapter_id] && (
                <span
                  className={
                    chapterTests[ch.chapter_id].passed ? 'text-ok font-medium' : 'text-highlight'
                  }
                >
                  Test {chapterTests[ch.chapter_id].bestPct}%
                </span>
              )}
              <span className={doneInChapter === totalInChapter && totalInChapter > 0 ? 'text-accent font-medium' : ''}>
                {doneInChapter}/{totalInChapter}
              </span>
            </span>
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      {/* Top Bar */}
      <header className="h-12 px-6 border-b border-line bg-canvas flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <span className="text-[13.5px] font-semibold tracking-tight text-ink">
            Theoretical Journey — CCNP
          </span>
          <span className="font-mono text-[11.5px] text-highlight hidden sm:inline">
            ENCOR 350-401 v1.2
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11.5px] text-muted tabular-nums hidden sm:inline">
            {completedCoreCount}/{totalCoreCount} ({overallPct}%)
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            className="h-7 px-2.5 rounded-md border border-line bg-surface text-[12px] font-medium text-ink hover:border-accent transition-colors"
          >
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-[1120px] mx-auto px-6 sm:px-8 pt-10 pb-24">
          {/* Header & Progress */}
          <div className="max-w-[68ch]">
            <div className="font-mono text-[11.5px] text-highlight uppercase tracking-[0.06em] mb-2">
              CCNP Enterprise Core · Static Study Platform
            </div>
            <h1 className="text-[28px] font-semibold leading-[1.22] tracking-[-0.02em] text-ink">
              Chapters &amp; Exam Archives
            </h1>
            <p className="mt-2 text-[15px] leading-[1.65] text-prose">
              Select any chapter below to inspect its subsections, architecture diagrams,
              active-recall MCQs, and IOS-XE CLI labs—or open the full ITExamAnswers
              reference banks.
            </p>
          </div>

          {/* 3px Overall Progress Bar */}
          <div className="mt-5 h-[3px] w-full bg-line overflow-hidden">
            <div
              className="h-full bg-accent transition-[width] duration-200"
              style={{ width: `${overallPct}%` }}
            />
          </div>

          {/* Exam Archives Quick-Access Strip */}
          <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={onOpenQuizBank}
              className="text-left rounded-lg border border-line bg-surface p-5 hover:border-accent transition-colors shadow-none group"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
                  Reference Archive 01
                </span>
                <span className="font-mono text-[11px] text-muted tabular-nums">
                  29 Modules · 660 Qs
                </span>
              </div>
              <div className="text-[16px] font-semibold text-ink group-hover:text-accent transition-colors">
                ITExamAnswers ENCOR v8 Quiz Bank
              </div>
              <p className="mt-1 text-[13px] text-prose">
                Complete formatted reader for Modules 1–29 Quizzes, DIKTA questions, and 25 exhibits.
              </p>
            </button>

            <button
              type="button"
              onClick={onOpenCheckpointExams}
              className="text-left rounded-lg border border-line bg-surface p-5 hover:border-highlight transition-colors shadow-none group"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-highlight font-medium">
                  Reference Archive 02
                </span>
                <span className="font-mono text-[11px] text-muted tabular-nums">
                  15 Exams · 658 Qs · 2 Labs
                </span>
              </div>
              <div className="text-[16px] font-semibold text-ink group-hover:text-highlight transition-colors">
                Checkpoint, Skills &amp; Final Exams
              </div>
              <p className="mt-1 text-[13px] text-prose">
                11 Checkpoint Exams, 2 Hands-On Skills Assessments, Course Final, and 350-401 Practice Exam.
              </p>
            </button>
          </section>

          {/* Search & Group Filter Toolbar */}
          <div className="mt-8 pb-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', 'All Tracks'],
                  ['core', 'ENCOR v1.2 (24)'],
                  ['bonus', 'ENARSI Bonus (3)'],
                  ['legacy', 'Legacy Wireless'],
                ] as [FilterGroup, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setGroupFilter(key)}
                  className={`h-8 px-3 rounded-md border text-[12.5px] font-medium transition-colors ${
                    groupFilter === key
                      ? 'border-accent bg-accent-tint text-accent'
                      : 'border-line bg-surface text-muted hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chapters or topics..."
              aria-label="Search chapters"
              className="w-full sm:w-64 h-8 px-3 text-[12.5px] rounded-md border border-line bg-surface text-ink placeholder:text-muted focus:outline-none focus:border-accent"
            />
          </div>

          {/* Core ENCOR v1.2 Chapters Grid (Grouped by Part) */}
          {(groupFilter === 'all' || groupFilter === 'core') && (
            <div className="mt-8 space-y-10">
              {manifest.parts.map((part) => {
                const visible = part.chapters.filter((ch) => matches(ch, part.title));
                if (visible.length === 0) return null;
                return (
                  <section key={part.part_id}>
                    <div className="flex items-baseline justify-between mb-4">
                      <h2 className="text-[13px] font-mono font-semibold uppercase tracking-[0.06em] text-muted">
                        Part {part.part_id} — {part.title}
                      </h2>
                      <span className="font-mono text-[11px] text-muted tabular-nums">
                        {visible.length} {visible.length === 1 ? 'chapter' : 'chapters'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {visible.map((ch) =>
                        renderChapterCard(ch, `Part ${part.part_id} · ${part.title}`, false)
                      )}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          {/* Bonus ENARSI Modules Grid */}
          {(groupFilter === 'all' || groupFilter === 'bonus') && (
            <section className="mt-10">
              {(() => {
                const visibleBonus = manifest.bonus_modules.filter((bm) =>
                  matches(bm, 'Bonus ENARSI')
                );
                if (visibleBonus.length === 0) return null;
                return (
                  <>
                    <div className="flex items-baseline justify-between mb-4">
                      <h2 className="text-[13px] font-mono font-semibold uppercase tracking-[0.06em] text-highlight">
                        Bonus Track — ENARSI Supplementary Modules
                      </h2>
                      <span className="font-mono text-[11px] text-muted tabular-nums">
                        {visibleBonus.length} modules
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {visibleBonus.map((bm) =>
                        renderChapterCard(bm, 'Bonus Track · ENARSI', true)
                      )}
                    </div>
                  </>
                );
              })()}
            </section>
          )}

          {/* Legacy Wireless Reference */}
          {(groupFilter === 'all' || groupFilter === 'legacy') &&
            (!q || 'wireless legacy 17 18 19 20 21'.includes(q)) && (
              <section className="mt-10">
                <h2 className="text-[13px] font-mono font-semibold uppercase tracking-[0.06em] text-muted mb-4">
                  Legacy Archive (Removed in ENCOR v1.2)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={onOpenLegacyWireless}
                    className="text-left rounded-lg border border-line bg-surface p-5 hover:border-accent transition-colors shadow-none group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11.5px] font-medium text-muted">
                        CH 17–21
                      </span>
                      <span className="font-mono text-[11px] text-muted">Legacy v1.0</span>
                    </div>
                    <h3 className="text-[16px] font-semibold text-ink group-hover:text-accent transition-colors">
                      Wireless Reference Overview
                    </h3>
                    <p className="mt-2 text-[12.5px] text-prose">
                      Consolidated Markdown summary of RF, CAPWAP, Roaming, Auth, and Troubleshooting.
                    </p>
                  </button>
                </div>
              </section>
            )}
        </div>
      </main>
    </div>
  );
}
