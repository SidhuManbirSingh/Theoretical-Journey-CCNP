import { getChapterById } from '../data/loader';
import type { ChapterTestResult } from '../types/study';
import { InlineMarkdown } from './InlineMarkdown';

interface ChapterViewProps {
  chapterId: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onBackToGrid: () => void;
  onOpenSubsection: (subsectionId: string) => void;
  onOpenChapterTest: (chapterId: string) => void;
  completedIds: string[];
  testResult?: ChapterTestResult;
}

export function ChapterView({
  chapterId,
  isDark,
  onToggleTheme,
  onBackToGrid,
  onOpenSubsection,
  onOpenChapterTest,
  completedIds,
  testResult,
}: ChapterViewProps) {
  const chapter = getChapterById(chapterId);

  if (!chapter) {
    return (
      <div className="min-h-screen bg-canvas text-ink p-8">
        <button
          type="button"
          onClick={onBackToGrid}
          className="text-[13px] font-mono text-accent hover:underline"
        >
          ← Back to All Chapters
        </button>
        <p className="mt-6 text-muted">Chapter not found.</p>
      </div>
    );
  }

  const completedSet = new Set(completedIds);
  const doneCount = chapter.subsections.filter((s) => completedSet.has(s.id)).length;
  const totalCount = chapter.subsections.length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const isBonus = chapter.exam_blueprint.track === 'bonus_enarsi';

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <header className="h-12 px-6 border-b border-line bg-canvas flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackToGrid}
            className="text-[12.5px] font-mono text-muted hover:text-accent transition-colors shrink-0"
          >
            ← All Chapters
          </button>
          <span className="text-muted text-[12px]">/</span>
          <span className="text-[12.5px] text-ink truncate">
            {isBonus ? chapter.chapter_id : `Chapter ${chapter.chapter_id}`}: {chapter.title}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="h-7 px-2.5 rounded-md border border-line bg-surface text-[12px] font-medium text-ink hover:border-accent transition-colors shrink-0"
        >
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      <main className="flex-1">
        <div className="max-w-[960px] mx-auto px-6 sm:px-8 pt-10 pb-24">
          <div className="flex flex-wrap items-center gap-3 text-[12px] mb-2">
            <span className="font-mono font-medium text-highlight tabular-nums">
              {isBonus ? `${chapter.chapter_id} · ENARSI Bonus` : `CHAPTER ${chapter.chapter_id.padStart(2, '0')}`}
            </span>
            <span className="text-muted">{chapter.part}</span>
            {!isBonus && (
              <span className="font-mono text-muted tabular-nums">
                pp. {chapter.page_range.book}
              </span>
            )}
          </div>

          <h1 className="text-[28px] font-semibold leading-[1.22] tracking-[-0.02em] text-ink">
            {chapter.title}
          </h1>

          <div className="mt-2 flex flex-wrap gap-2">
            {chapter.exam_blueprint.domains.map((dom, idx) => (
              <span
                key={idx}
                className="font-mono text-[11.5px] text-muted border border-line rounded px-2 py-0.5 bg-surface"
              >
                {dom}
              </span>
            ))}
          </div>

          {/* Chapter Progress */}
          <div className="mt-6 flex items-center justify-between text-[12px] font-mono text-muted tabular-nums mb-1.5">
            <span>Chapter Progress</span>
            <span>
              {doneCount}/{totalCount} subsections ({pct}%)
            </span>
          </div>
          <div className="h-[3px] w-full bg-line overflow-hidden">
            <div
              className="h-full bg-accent transition-[width] duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>

          {/* Subsections Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {chapter.subsections.map((sub) => {
              const isDone = completedSet.has(sub.id);
              const labCount = sub.practical ? sub.practical.length : 0;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onOpenSubsection(sub.id)}
                  className="text-left rounded-lg border border-line bg-surface p-5 hover:border-accent transition-colors flex flex-col justify-between gap-4 shadow-none group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[12px] font-medium text-highlight tabular-nums">
                        {sub.id}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-muted tabular-nums">
                          pp. {sub.page_range.book}
                        </span>
                        {isDone && (
                          <span className="font-mono text-[10.5px] text-accent border border-accent bg-accent-tint px-1.5 py-0.5 rounded">
                            Done
                          </span>
                        )}
                      </div>
                    </div>

                    <h2 className="text-[17px] font-semibold text-ink group-hover:text-accent transition-colors leading-[1.35]">
                      {sub.title}
                    </h2>

                    <div className="mt-2 text-[13px] leading-[1.55] text-prose line-clamp-2">
                      <InlineMarkdown content={sub.overview.what_it_is} inline />
                    </div>

                    {sub.topics_covered.length > 0 && (
                      <ul className="mt-3 space-y-1 text-[12px] text-muted list-disc pl-4">
                        {sub.topics_covered.slice(0, 4).map((t, tIdx) => (
                          <li key={tIdx} className="truncate">
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-3 border-t border-line flex items-center justify-between font-mono text-[11.5px] tabular-nums">
                    <div className="flex items-center gap-3">
                      <span className="text-accent">{sub.mcqs.length} MCQs</span>
                      {labCount > 0 ? (
                        <span className="text-highlight">{labCount} Practical CLI</span>
                      ) : (
                        <span className="text-muted">Theory Only</span>
                      )}
                    </div>
                    <span className="text-muted group-hover:text-accent transition-colors">
                      Open →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* End-of-Chapter Mastery Test Card */}
          {(() => {
            const totalChapterMcqs = chapter.subsections.reduce((acc, s) => acc + s.mcqs.length, 0);
            if (totalChapterMcqs === 0) return null;
            return (
              <section className="mt-8 rounded-lg border border-accent/50 bg-accent-tint p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">
                    End-of-Chapter Assessment
                  </div>
                  <h2 className="text-[17px] font-semibold text-ink">
                    Chapter {chapter.chapter_id} Mastery Test
                  </h2>
                  <p className="text-[13px] text-prose">
                    {totalChapterMcqs} total questions across {totalCount} subsections ·{' '}
                    {testResult
                      ? `Best score: ${testResult.bestPct}% (${
                          testResult.passed ? 'Passed' : 'Keep Reviewing'
                        })`
                      : '80% required to pass'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChapterTest(chapter.chapter_id)}
                  className="h-9 px-4 rounded-md border border-accent bg-accent text-white text-[13px] font-semibold hover:opacity-90 transition-opacity shrink-0"
                >
                  {testResult ? 'Retake Chapter Test →' : 'Start Chapter Test →'}
                </button>
              </section>
            );
          })()}
        </div>
      </main>
    </div>
  );
}
