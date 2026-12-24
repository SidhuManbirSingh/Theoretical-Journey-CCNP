import { useMemo, useState } from 'react';
import { getChapterById, resolveExhibitImage } from '../data/loader';
import type { ChapterTestResult, McqItem } from '../types/study';
import { CliBlock } from './CliBlock';
import { InlineMarkdown } from './InlineMarkdown';

interface ChapterTestViewProps {
  chapterId: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onBackToChapter: () => void;
  onBackHome: () => void;
  onOpenSubsection: (subId: string) => void;
  onNextChapter?: () => void;
  nextChapterLabel?: string;
  testResult?: ChapterTestResult;
  onSaveResult: (chapterId: string, result: ChapterTestResult) => void;
}

interface TaggedMcq extends McqItem {
  subsectionId: string;
  subsectionTitle: string;
}

type TestMode = 'quick' | 'full' | 'missed';
type ReviewFilter = 'all' | 'missed';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildBalancedQuickSample(bySub: TaggedMcq[][], targetSize = 12): TaggedMcq[] {
  const buckets = bySub.map((list) => shuffleArray(list));
  const picked: TaggedMcq[] = [];
  let round = 0;
  while (picked.length < targetSize) {
    let addedInRound = false;
    for (const bucket of buckets) {
      if (round < bucket.length && picked.length < targetSize) {
        picked.push(bucket[round]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }
  return shuffleArray(picked);
}

export function ChapterTestView({
  chapterId,
  isDark,
  onToggleTheme,
  onBackToChapter,
  onBackHome,
  onOpenSubsection,
  onNextChapter,
  nextChapterLabel,
  testResult,
  onSaveResult,
}: ChapterTestViewProps) {
  const chapter = getChapterById(chapterId);

  const allTagged = useMemo(() => {
    if (!chapter) return { flat: [] as TaggedMcq[], bySub: [] as TaggedMcq[][] };
    const bySub: TaggedMcq[][] = [];
    const flat: TaggedMcq[] = [];
    for (const sub of chapter.subsections) {
      const items = sub.mcqs.map((q) => ({
        ...q,
        subsectionId: sub.id,
        subsectionTitle: sub.title,
      }));
      if (items.length > 0) {
        bySub.push(items);
        flat.push(...items);
      }
    }
    return { flat, bySub };
  }, [chapter]);

  const [mode, setMode] = useState<TestMode>('quick');
  const [questions, setQuestions] = useState<TaggedMcq[]>(() =>
    allTagged.flat.length <= 12
      ? shuffleArray(allTagged.flat)
      : buildBalancedQuickSample(allTagged.bySub, 12)
  );
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  if (!chapter) {
    return (
      <div className="min-h-screen bg-canvas text-ink p-8">
        <button
          type="button"
          onClick={onBackHome}
          className="text-[13px] font-mono text-accent hover:underline"
        >
          ← Back to All Chapters
        </button>
        <p className="mt-6 text-muted">Chapter not found.</p>
      </div>
    );
  }

  const isBonus = chapter.exam_blueprint.track === 'bonus_enarsi';
  const chapterLabel = isBonus
    ? `${chapter.chapter_id}: ${chapter.title}`
    : `Chapter ${chapter.chapter_id}: ${chapter.title}`;

  const startTest = (nextMode: TestMode, customPool?: TaggedMcq[]) => {
    setMode(nextMode);
    if (customPool) {
      setQuestions(shuffleArray(customPool));
    } else if (nextMode === 'full' || allTagged.flat.length <= 12) {
      setQuestions(shuffleArray(allTagged.flat));
    } else {
      setQuestions(buildBalancedQuickSample(allTagged.bySub, 12));
    }
    setSelected({});
    setSubmitted(false);
    setReviewFilter('all');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const toggleOption = (q: TaggedMcq, key: string) => {
    if (submitted) return;
    setSelected((prev) => {
      const cur = prev[q.id] ?? [];
      if (!q.multi_select) {
        return { ...prev, [q.id]: [key] };
      }
      const next = cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key];
      return { ...prev, [q.id]: next };
    });
  };

  const isQuestionCorrect = (q: TaggedMcq) => {
    const sel = selected[q.id] ?? [];
    return (
      sel.length === q.correct_options.length &&
      q.correct_options.every((opt) => sel.includes(opt))
    );
  };

  const answeredCount = questions.filter((q) => (selected[q.id] ?? []).length > 0).length;

  const handleSubmit = () => {
    setSubmitted(true);
    const correctCount = questions.filter(isQuestionCorrect).length;
    const total = questions.length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = pct >= 80;

    const prevBestPct = testResult?.bestPct ?? 0;
    const prevBestCorrect = testResult?.bestCorrect ?? 0;
    const nextResult: ChapterTestResult = {
      bestPct: Math.max(prevBestPct, pct),
      lastPct: pct,
      bestCorrect: pct >= prevBestPct ? correctCount : prevBestCorrect,
      total,
      passed: Boolean(testResult?.passed) || passed,
      attempts: (testResult?.attempts ?? 0) + 1,
      updatedAt: new Date().toISOString(),
    };
    onSaveResult(chapterId, nextResult);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const correctTotal = submitted ? questions.filter(isQuestionCorrect).length : 0;
  const pctScore =
    submitted && questions.length > 0
      ? Math.round((correctTotal / questions.length) * 100)
      : 0;
  const passedNow = pctScore >= 80;
  const missedQuestions = submitted ? questions.filter((q) => !isQuestionCorrect(q)) : [];

  const subBreakdown = useMemo(() => {
    if (!submitted) return [];
    const map = new Map<string, { id: string; title: string; correct: number; total: number }>();
    for (const q of questions) {
      const entry = map.get(q.subsectionId) ?? {
        id: q.subsectionId,
        title: q.subsectionTitle,
        correct: 0,
        total: 0,
      };
      entry.total += 1;
      if (isQuestionCorrect(q)) entry.correct += 1;
      map.set(q.subsectionId, entry);
    }
    return Array.from(map.values()).sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
  }, [submitted, questions, selected]);

  const displayedQuestions =
    submitted && reviewFilter === 'missed' ? missedQuestions : questions;

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <header className="h-12 px-6 border-b border-line bg-canvas flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackToChapter}
            className="text-[12.5px] font-mono text-muted hover:text-accent transition-colors shrink-0"
          >
            ← Back to Chapter
          </button>
          <span className="text-muted text-[12px]">/</span>
          <span className="text-[12.5px] text-ink truncate font-medium">
            Mastery Test · {chapterLabel}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-[11.5px] text-muted tabular-nums hidden sm:inline">
            {submitted
              ? `Score: ${correctTotal}/${questions.length} (${pctScore}%)`
              : `${answeredCount}/${questions.length} answered`}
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
        <div className="max-w-[78ch] mx-auto px-6 sm:px-8 pt-10 pb-24 space-y-6">
          {/* Header Card */}
          <div className="rounded-lg border border-line bg-surface p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="font-mono text-[11.5px] uppercase tracking-wider text-highlight">
                  End-of-Chapter Mastery Check · Pass ≥ 80%
                </div>
                <h1 className="text-[24px] font-semibold text-ink tracking-tight mt-1">
                  {chapterLabel}
                </h1>
                <p className="text-[13.5px] text-muted mt-1">
                  {allTagged.flat.length} total questions across {chapter.subsections.length}{' '}
                  subsections. Answers stay hidden until you submit.
                </p>
              </div>

              {testResult && (
                <div className="text-right font-mono text-[11.5px]">
                  <div
                    className={`px-2 py-0.5 rounded border inline-block ${
                      testResult.passed
                        ? 'border-ok bg-ok-tint text-ok'
                        : 'border-highlight bg-highlight-tint text-highlight'
                    }`}
                  >
                    Best: {testResult.bestPct}% ({testResult.passed ? 'Passed' : 'In Progress'})
                  </div>
                  <div className="text-muted mt-1">Attempts: {testResult.attempts}</div>
                </div>
              )}
            </div>

            {!submitted && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-line">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startTest('quick')}
                    className={`h-8 px-3 rounded-md border text-[12.5px] font-medium transition-colors ${
                      mode === 'quick'
                        ? 'border-accent bg-accent-tint text-accent'
                        : 'border-line bg-canvas text-muted hover:text-ink'
                    }`}
                  >
                    Quick Check ({Math.min(12, allTagged.flat.length)} Qs)
                  </button>
                  {allTagged.flat.length > 12 && (
                    <button
                      type="button"
                      onClick={() => startTest('full')}
                      className={`h-8 px-3 rounded-md border text-[12.5px] font-medium transition-colors ${
                        mode === 'full'
                          ? 'border-accent bg-accent-tint text-accent'
                          : 'border-line bg-canvas text-muted hover:text-ink'
                      }`}
                    >
                      Full Chapter Exam ({allTagged.flat.length} Qs)
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => startTest(mode)}
                  className="h-8 px-3 rounded-md border border-line bg-canvas text-[12.5px] font-medium text-muted hover:text-ink"
                >
                  Reshuffle Questions
                </button>
              </div>
            )}
          </div>

          {/* Graded Results Dashboard */}
          {submitted && (
            <section className="rounded-lg border border-line bg-surface p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div
                    className={`inline-block font-mono text-[12px] px-2.5 py-0.5 rounded border mb-2 ${
                      passedNow
                        ? 'border-ok bg-ok-tint text-ok'
                        : 'border-highlight bg-highlight-tint text-highlight'
                    }`}
                  >
                    {passedNow ? 'CHAPTER MASTERED (≥ 80%)' : 'NEEDS REVIEW (< 80%)'}
                  </div>
                  <h2 className="text-[22px] font-semibold text-ink tabular-nums">
                    Score: {correctTotal} / {questions.length} ({pctScore}%)
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {missedQuestions.length > 0 && (
                    <button
                      type="button"
                      onClick={() => startTest('missed', missedQuestions)}
                      className="h-8 px-3 rounded-md border border-highlight bg-highlight-tint text-highlight text-[12.5px] font-medium"
                    >
                      Retake Missed ({missedQuestions.length})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => startTest(mode === 'missed' ? 'quick' : mode)}
                    className="h-8 px-3 rounded-md border border-accent bg-accent-tint text-accent text-[12.5px] font-medium"
                  >
                    New Shuffled Test
                  </button>
                  {onNextChapter && (
                    <button
                      type="button"
                      onClick={onNextChapter}
                      className="h-8 px-3 rounded-md border border-line bg-canvas text-ink text-[12.5px] font-medium hover:border-accent"
                    >
                      {nextChapterLabel ?? 'Next Chapter →'}
                    </button>
                  )}
                </div>
              </div>

              {/* Per-Subsection Breakdown */}
              <div className="pt-4 border-t border-line space-y-3">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-muted">
                  Subsection Mastery Breakdown
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {subBreakdown.map((sb) => {
                    const spct = Math.round((sb.correct / sb.total) * 100);
                    const weak = spct < 80;
                    return (
                      <div
                        key={sb.id}
                        className="rounded-md border border-line bg-canvas p-3 flex flex-col justify-between gap-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11.5px] text-highlight font-medium">
                            {sb.id}
                          </span>
                          <span
                            className={`font-mono text-[11.5px] tabular-nums ${
                              weak ? 'text-highlight' : 'text-ok'
                            }`}
                          >
                            {sb.correct}/{sb.total} ({spct}%)
                          </span>
                        </div>
                        <div className="text-[13px] font-medium text-ink truncate">
                          {sb.title}
                        </div>
                        <div className="h-[3px] w-full bg-line overflow-hidden">
                          <div
                            className={`h-full ${weak ? 'bg-highlight' : 'bg-ok'}`}
                            style={{ width: `${spct}%` }}
                          />
                        </div>
                        {weak && (
                          <button
                            type="button"
                            onClick={() => onOpenSubsection(sb.id)}
                            className="text-left text-[12px] font-mono text-accent hover:underline mt-0.5"
                          >
                            Review {sb.id} notes →
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Review Filter */}
              <div className="pt-3 border-t border-line flex items-center gap-2">
                <span className="text-[12.5px] text-muted mr-1">Review:</span>
                <button
                  type="button"
                  onClick={() => setReviewFilter('all')}
                  className={`h-7 px-2.5 rounded border text-[12px] font-medium ${
                    reviewFilter === 'all'
                      ? 'border-accent bg-accent-tint text-accent'
                      : 'border-line bg-canvas text-muted hover:text-ink'
                  }`}
                >
                  All ({questions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('missed')}
                  className={`h-7 px-2.5 rounded border text-[12px] font-medium ${
                    reviewFilter === 'missed'
                      ? 'border-highlight bg-highlight-tint text-highlight'
                      : 'border-line bg-canvas text-muted hover:text-ink'
                  }`}
                >
                  Missed Only ({missedQuestions.length})
                </button>
              </div>
            </section>
          )}

          {/* Question Cards */}
          <div className="space-y-5">
            {displayedQuestions.map((q, idx) => {
              const sel = selected[q.id] ?? [];
              const imgUrl = resolveExhibitImage(q.exhibit_image);
              const optionKeys = Object.keys(q.options);
              const correctNow = submitted ? isQuestionCorrect(q) : false;

              return (
                <article
                  key={q.id}
                  className="rounded-lg border border-line bg-surface p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11.5px] text-muted tabular-nums">
                      Question {idx + 1} of {displayedQuestions.length} ·{' '}
                      <span className="text-highlight">{q.subsectionId}</span>
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {q.multi_select ? `Select ${q.correct_options.length}` : 'Single Choice'}
                      {submitted && (
                        <span className={`ml-2 ${correctNow ? 'text-ok' : 'text-bad'}`}>
                          {correctNow ? '· Correct' : '· Missed'}
                        </span>
                      )}
                    </span>
                  </div>

                  <div className="text-[15.5px] leading-[1.65] font-medium text-ink">
                    <InlineMarkdown content={q.question} />
                  </div>

                  {imgUrl && (
                    <div className="my-3 rounded-md border border-line bg-white p-3">
                      <img
                        src={imgUrl}
                        alt={`Exhibit for ${q.id}`}
                        className="max-w-full h-auto mx-auto"
                      />
                    </div>
                  )}

                  {q.code_block && <CliBlock code={q.code_block} context="Exhibit Output" />}

                  <div className="space-y-2">
                    {optionKeys.map((key) => {
                      const isSel = sel.includes(key);
                      const isRight = q.correct_options.includes(key);

                      let rowClass =
                        'border-line bg-canvas text-prose hover:border-accent hover:text-ink';
                      if (submitted) {
                        if (isRight) {
                          rowClass = 'border-ok bg-ok-tint text-ink';
                        } else if (isSel && !isRight) {
                          rowClass = 'border-bad bg-bad-tint text-ink';
                        } else {
                          rowClass = 'border-line bg-canvas text-muted';
                        }
                      } else if (isSel) {
                        rowClass = 'border-accent bg-accent-tint text-ink';
                      }

                      return (
                        <button
                          key={key}
                          type="button"
                          disabled={submitted}
                          onClick={() => toggleOption(q, key)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-md border transition-colors flex items-start gap-3 ${rowClass}`}
                        >
                          <span className="font-mono text-[12px] font-medium mt-0.5 shrink-0 tabular-nums">
                            {key}.
                          </span>
                          <span className="text-[14.5px] leading-[1.55] flex-1 whitespace-pre-wrap">
                            <InlineMarkdown content={q.options[key]} inline />
                          </span>
                          {submitted && isRight && (
                            <span className="font-mono text-[11px] text-ok shrink-0 mt-0.5">
                              Correct
                            </span>
                          )}
                          {submitted && isSel && !isRight && (
                            <span className="font-mono text-[11px] text-bad shrink-0 mt-0.5">
                              Your Pick
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="pt-4 border-t border-line space-y-3">
                      <div className="border-l-[3px] border-accent pl-4 bg-transparent">
                        <div className="text-[12px] font-semibold uppercase tracking-wider text-ink mb-1">
                          Explanation
                        </div>
                        <div className="text-[14px] leading-[1.6] text-prose">
                          <InlineMarkdown content={q.why_correct} inline />
                        </div>
                      </div>

                      {Object.keys(q.why_others_fail).length > 0 && (
                        <details className="text-[13px] text-muted">
                          <summary className="cursor-pointer hover:text-ink font-medium select-none">
                            Distractor breakdown
                          </summary>
                          <ul className="mt-2 space-y-1.5 pl-1">
                            {Object.entries(q.why_others_fail).map(([optKey, reason]) => (
                              <li key={optKey} className="leading-[1.55] text-prose">
                                <span className="font-mono text-[12px] text-highlight mr-1.5">
                                  {optKey}:
                                </span>
                                <InlineMarkdown content={reason} inline />
                              </li>
                            ))}
                          </ul>
                        </details>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Submit Footer */}
          {!submitted && questions.length > 0 && (
            <div className="rounded-lg border border-line bg-surface p-5 flex flex-wrap items-center justify-between gap-4 sticky bottom-4">
              <div className="text-[13.5px] text-prose font-mono tabular-nums">
                {answeredCount} of {questions.length} questions answered
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                className="h-9 px-5 rounded-md border border-accent bg-accent text-white text-[13px] font-semibold hover:opacity-90 transition-opacity"
              >
                Submit Chapter {chapter.chapter_id} Test
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
