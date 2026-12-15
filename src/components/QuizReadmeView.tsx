import { useMemo, useState } from 'react';
import { parseQuizBankModules, quizBankMarkdown } from '../data/loader';
import { MarkdownRenderer } from './MarkdownRenderer';

interface QuizReadmeViewProps {
  isDark: boolean;
  onToggleTheme: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onBackHome: () => void;
}

type QuizViewSelection = 'toc' | 'all' | number;

export function QuizReadmeView({
  isDark,
  onToggleTheme,
  sidebarOpen,
  onToggleSidebar,
  onBackHome,
}: QuizReadmeViewProps) {
  const { intro, modules } = useMemo(() => parseQuizBankModules(quizBankMarkdown), []);
  const [selected, setSelected] = useState<QuizViewSelection>('toc');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filteredModules = useMemo(() => {
    if (!q) return modules;
    return modules.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        `module ${m.id}`.includes(q) ||
        String(m.id) === q
    );
  }, [modules, q]);

  const activeModule =
    typeof selected === 'number' ? modules.find((m) => m.id === selected) ?? null : null;

  const contentToRender =
    selected === 'toc'
      ? intro
      : selected === 'all'
        ? quizBankMarkdown
        : activeModule?.markdown ?? intro;

  const handleAnchorClick = (href: string) => {
    const clean = href.replace(/^#/, '').toLowerCase();
    const numMatch = clean.match(/^module-(\d+)/);
    if (numMatch) {
      const modId = Number(numMatch[1]);
      if (modules.some((m) => m.id === modId)) {
        setSelected(modId);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  };

  const selectModule = (next: QuizViewSelection) => {
    setSelected(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const activeLabel =
    selected === 'toc'
      ? 'Overview & Table of Contents'
      : selected === 'all'
        ? 'All 29 Modules (Complete Document)'
        : activeModule
          ? `Module ${activeModule.id}: ${activeModule.title}`
          : 'ITExamAnswers Quiz Bank';

  return (
    <div className="min-h-screen flex bg-canvas text-ink">
      {/* 260px Left Sidebar */}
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
              ITExamAnswers Quiz Bank
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-muted tabular-nums">
              29 Modules · 660 Questions
            </div>
          </div>

          <div className="px-3 py-2.5 border-b border-line">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter modules..."
              aria-label="Filter quiz modules"
              className="w-full h-8 px-2.5 text-[12.5px] rounded-md border border-line bg-canvas text-ink placeholder:text-muted focus:outline-none focus:border-accent"
            />
          </div>

          <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1">
            <button
              type="button"
              onClick={() => selectModule('toc')}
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
              onClick={() => selectModule('all')}
              className={`w-full h-[32px] px-2 rounded-[6px] flex items-center text-left text-[12.5px] transition-colors ${
                selected === 'all'
                  ? 'bg-accent-tint text-accent font-medium'
                  : 'text-prose hover:bg-canvas hover:text-ink'
              }`}
            >
              All 29 Modules (Full Scroll)
            </button>

            <div className="pt-3 px-2 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
              Modules
            </div>

            {filteredModules.map((mod) => {
              const isActive = selected === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => selectModule(mod.id)}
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
                    {String(mod.id).padStart(2, '0')}
                  </span>
                  <span className="truncate">{mod.title.replace(/^Quiz\s*[–-]\s*/i, '')}</span>
                </button>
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

      {/* Main Content */}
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
            CCNP_ENCOR_v8_Modules_1_29_Quizzes.md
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
                    onClick={() => selectModule(selected - 1)}
                    className="text-left group"
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
                      Previous
                    </div>
                    <div className="text-[13.5px] font-medium text-ink group-hover:text-accent">
                      Module {selected - 1}
                    </div>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => selectModule('toc')}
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

                {selected < 29 ? (
                  <button
                    type="button"
                    onClick={() => selectModule(selected + 1)}
                    className="text-right group"
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
                      Next
                    </div>
                    <div className="text-[13.5px] font-medium text-ink group-hover:text-accent">
                      Module {selected + 1}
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
