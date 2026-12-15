import { useMemo, useState } from 'react';
import { checkpointExamsMarkdown, parseCheckpointExams, type CheckpointExamItem } from '../data/loader';
import { MarkdownRenderer } from './MarkdownRenderer';

interface CheckpointExamsViewProps {
  isDark: boolean;
  onToggleTheme: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onBackHome: () => void;
}

type ExamSelection = 'toc' | 'all' | number;

const GROUPS: { key: CheckpointExamItem['category']; label: string }[] = [
  { key: 'checkpoint', label: 'Checkpoint Exams (1–11)' },
  { key: 'skills', label: 'Skills & Hands-On Labs (12–13)' },
  { key: 'final', label: 'Final & Practice Exams (14–15)' },
];

export function CheckpointExamsView({
  isDark,
  onToggleTheme,
  sidebarOpen,
  onToggleSidebar,
  onBackHome,
}: CheckpointExamsViewProps) {
  const { intro, exams } = useMemo(() => parseCheckpointExams(checkpointExamsMarkdown), []);
  const [selected, setSelected] = useState<ExamSelection>('toc');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filteredExams = useMemo(() => {
    if (!q) return exams;
    return exams.filter(
      (ex) =>
        ex.title.toLowerCase().includes(q) ||
        `exam ${ex.id}`.includes(q) ||
        ex.category.includes(q)
    );
  }, [exams, q]);

  const activeExam =
    typeof selected === 'number' ? exams.find((e) => e.id === selected) ?? null : null;

  const contentToRender =
    selected === 'toc'
      ? intro
      : selected === 'all'
        ? checkpointExamsMarkdown
        : activeExam?.markdown ?? intro;

  const selectExam = (next: ExamSelection) => {
    setSelected(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleAnchorClick = (href: string) => {
    const clean = href.replace(/^#/, '').toLowerCase();
    const m = clean.match(/^exam-(\d+)/);
    if (m) {
      const id = Number(m[1]);
      if (exams.some((e) => e.id === id)) {
        selectExam(id);
      }
    }
  };

  const activeLabel =
    selected === 'toc'
      ? 'Overview & Table of Contents'
      : selected === 'all'
        ? 'All 15 Exams & Assessments'
        : activeExam
          ? `Exam ${activeExam.id}: ${activeExam.title}`
          : 'Checkpoint & Final Exams';

  return (
    <div className="min-h-screen flex bg-canvas text-ink">
      {sidebarOpen && (
        <aside className="w-[260px] shrink-0 h-screen sticky top-0 border-r border-line bg-surface flex flex-col select-none shadow-none">
          <div className="px-4 pt-4 pb-3 border-b border-line">
            <button
              type="button"
              onClick={onBackHome}
              className="text-[12px] font-mono text-muted hover:text-accent transition-colors mb-2 block"
            >
              ← Home
            </button>
            <div className="text-[13.5px] font-semibold tracking-tight text-ink">
              Checkpoint &amp; Final Exams
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-muted tabular-nums">
              15 Exams · 658 MCQs · 2 Labs
            </div>
          </div>

          <div className="px-3 py-2.5 border-b border-line">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter exams..."
              aria-label="Filter checkpoint exams"
              className="w-full h-8 px-2.5 text-[12.5px] rounded-md border border-line bg-canvas text-ink placeholder:text-muted focus:outline-none focus:border-accent"
            />
          </div>

          <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4">
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => selectExam('toc')}
                className={`w-full h-[32px] px-2 rounded-[6px] flex items-center text-left text-[12.5px] transition-colors ${
                  selected === 'toc'
                    ? 'bg-accent-tint text-accent font-medium'
                    : 'text-prose hover:bg-canvas hover:text-ink'
                }`}
              >
                Overview &amp; Table of Contents
              </button>

              <button
                type="button"
                onClick={() => selectExam('all')}
                className={`w-full h-[32px] px-2 rounded-[6px] flex items-center text-left text-[12.5px] transition-colors ${
                  selected === 'all'
                    ? 'bg-accent-tint text-accent font-medium'
                    : 'text-prose hover:bg-canvas hover:text-ink'
                }`}
              >
                All 15 Exams (Full Scroll)
              </button>
            </div>

            {GROUPS.map((grp) => {
              const items = filteredExams.filter((e) => e.category === grp.key);
              if (items.length === 0) return null;
              return (
                <div key={grp.key}>
                  <div className="px-2 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                    {grp.label}
                  </div>
                  <div className="space-y-0.5">
                    {items.map((ex) => {
                      const isActive = selected === ex.id;
                      return (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() => selectExam(ex.id)}
                          className={`w-full h-[32px] px-2 rounded-[6px] flex items-center gap-1.5 text-left text-[12.5px] transition-colors ${
                            isActive
                              ? 'bg-accent-tint text-accent font-medium'
                              : 'text-prose hover:bg-canvas hover:text-ink'
                          }`}
                        >
                          <span
                            className={`font-mono text-[11px] tabular-nums shrink-0 ${
                              isActive ? 'text-accent' : 'text-muted'
                            }`}
                          >
                            {String(ex.id).padStart(2, '0')}
                          </span>
                          <span className="truncate">{ex.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="px-3 py-2.5 border-t border-line flex items-center justify-between">
            <span className="text-[12px] text-muted">Appearance</span>
            <button
              type="button"
              onClick={onToggleTheme}
              className="h-7 px-2.5 rounded-md border border-line bg-canvas text-[12px] font-medium text-ink hover:border-accent transition-colors"
            >
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </aside>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-12 px-4 sm:px-6 border-b border-line bg-canvas flex items-center justify-between gap-4 sticky top-0 z-10 shadow-none">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onToggleSidebar}
              title="Toggle sidebar ([)"
              className="h-7 px-2 rounded border border-line bg-surface text-[12px] font-mono text-muted hover:text-ink hover:border-accent transition-colors shrink-0"
            >
              {sidebarOpen ? '[' : ']'}
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="text-[12.5px] text-muted hover:text-accent transition-colors shrink-0"
            >
              Home
            </button>
            <span className="text-muted text-[12px]">/</span>
            <span className="text-[12.5px] text-ink truncate">{activeLabel}</span>
          </div>

          <span className="font-mono text-[11.5px] text-muted hidden sm:inline shrink-0">
            CCNP_ENCOR_v8_Checkpoint_and_Final_Exams.md
          </span>
        </header>

        <main className="flex-1">
          <div className="max-w-[68ch] mx-auto px-8 pt-12 pb-24">
            <MarkdownRenderer
              content={contentToRender}
              isDark={isDark}
              onAnchorClick={handleAnchorClick}
            />

            {typeof selected === 'number' && (
              <footer className="mt-14 pt-6 border-t border-line flex items-center justify-between gap-4">
                {selected > 1 ? (
                  <button
                    type="button"
                    onClick={() => selectExam(selected - 1)}
                    className="text-left group"
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
                      Previous
                    </div>
                    <div className="text-[13.5px] font-medium text-ink group-hover:text-accent">
                      Exam {selected - 1}
                    </div>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => selectExam('toc')}
                    className="text-left group"
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
                      Back
                    </div>
                    <div className="text-[13.5px] font-medium text-ink group-hover:text-accent">
                      Table of Contents
                    </div>
                  </button>
                )}

                {selected < 15 ? (
                  <button
                    type="button"
                    onClick={() => selectExam(selected + 1)}
                    className="text-right group"
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
                      Next
                    </div>
                    <div className="text-[13.5px] font-medium text-ink group-hover:text-accent">
                      Exam {selected + 1}
                    </div>
                  </button>
                ) : (
                  <div />
                )}
              </footer>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
