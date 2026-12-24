import { useMemo, useState } from 'react';
import { manifest } from '../data/loader';
import type { ChapterTestResult, ManifestChapterMeta } from '../types/study';

interface SidebarProps {
  isOpen: boolean;
  activeId: string;
  onSelect: (id: string) => void;
  onOpenChapterTest: (chapterId: string) => void;
  completedIds: string[];
  chapterTests: Record<string, ChapterTestResult>;
  totalCoreCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onGoHome: () => void;
}

export function Sidebar({
  isOpen,
  activeId,
  onSelect,
  onOpenChapterTest,
  completedIds,
  chapterTests,
  totalCoreCount,
  isDark,
  onToggleTheme,
  onGoHome,
}: SidebarProps) {
  const [query, setQuery] = useState('');
  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});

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

  const progressPct = totalCoreCount > 0 ? Math.round((completedCoreCount / totalCoreCount) * 100) : 0;

  const q = query.trim().toLowerCase();

  const matchesChapter = (ch: ManifestChapterMeta) => {
    if (!q) return true;
    if (ch.title.toLowerCase().includes(q) || `ch ${ch.chapter_id}`.includes(q)) return true;
    return ch.subsections.some(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.exam_domain.toLowerCase().includes(q)
    );
  };

  const toggleChapter = (cid: string) => {
    setCollapsedChapters((prev) => ({ ...prev, [cid]: !prev[cid] }));
  };

  if (!isOpen) return null;

  return (
    <aside className="w-[260px] shrink-0 h-screen sticky top-0 border-r border-line bg-surface flex flex-col select-none shadow-none">
      {/* Brand Header + 3px Progress Bar */}
      <div className="px-4 pt-4 pb-3 border-b border-line">
        <div className="flex items-baseline justify-between gap-2">
          <button
            type="button"
            onClick={onGoHome}
            className="text-[13.5px] font-semibold tracking-tight text-ink hover:text-accent transition-colors text-left"
          >
            Theoretical Journey
          </button>
          <span className="font-mono text-[11px] text-muted tabular-nums">
            {completedCoreCount}/{totalCoreCount}
          </span>
        </div>
        <div className="mt-0.5 text-[11.5px] text-muted">CCNP ENCOR 350-401 v1.2</div>
        <div className="mt-3 h-[3px] w-full bg-line overflow-hidden rounded-none">
          <div
            className="h-full bg-accent transition-[width] duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Instant Search Filter */}
      <div className="px-3 py-2.5 border-b border-line">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter topics or IDs..."
          aria-label="Filter syllabus topics"
          className="w-full h-8 px-2.5 text-[12.5px] rounded-md border border-line bg-canvas text-ink placeholder:text-muted focus:outline-none focus:border-accent"
        />
      </div>

      {/* Domain-Grouped Syllabus Tree */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-5">
        {manifest.parts.map((part) => {
          const visibleChapters = part.chapters.filter(matchesChapter);
          if (visibleChapters.length === 0) return null;
          return (
            <div key={part.part_id}>
              <div className="px-2 mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                Part {part.part_id} — {part.title}
              </div>
              <div className="space-y-1">
                {visibleChapters.map((ch) => {
                  const hasActiveChild = ch.subsections.some((s) => s.id === activeId);
                  const isCollapsed = q ? false : (collapsedChapters[ch.chapter_id] ?? !hasActiveChild);
                  const visibleSubs = q
                    ? ch.subsections.filter(
                        (s) =>
                          s.title.toLowerCase().includes(q) ||
                          s.id.toLowerCase().includes(q) ||
                          ch.title.toLowerCase().includes(q)
                      )
                    : ch.subsections;

                  return (
                    <div key={ch.chapter_id}>
                      <button
                        type="button"
                        onClick={() => toggleChapter(ch.chapter_id)}
                        className="w-full h-[32px] px-2 rounded-[6px] flex items-center justify-between text-left text-[12.5px] font-medium text-ink hover:bg-canvas transition-colors"
                      >
                        <span className="truncate">
                          <span className="font-mono text-[11px] text-muted mr-1.5 tabular-nums">
                            {ch.chapter_id.padStart(2, '0')}
                          </span>
                          {ch.title}
                        </span>
                        <span className="font-mono text-[11px] text-muted ml-1">
                          {isCollapsed ? '+' : '−'}
                        </span>
                      </button>

                      {!isCollapsed && (
                        <div className="mt-0.5 space-y-0.5 pl-2">
                          {visibleSubs.map((sub) => {
                            const isActive = sub.id === activeId;
                            const isDone = completedSet.has(sub.id);
                            return (
                              <button
                                key={sub.id}
                                type="button"
                                onClick={() => onSelect(sub.id)}
                                className={`w-full h-[32px] px-2 rounded-[6px] flex items-center justify-between text-left text-[12.5px] transition-colors ${
                                  isActive
                                    ? 'bg-accent-tint text-accent font-medium'
                                    : 'text-prose hover:bg-canvas hover:text-ink'
                                }`}
                              >
                                <span className="truncate flex items-center gap-1.5">
                                  <span
                                    className={`font-mono text-[11px] tabular-nums ${
                                      isActive ? 'text-accent' : 'text-muted'
                                    }`}
                                  >
                                    {sub.id}
                                  </span>
                                  <span className="truncate">{sub.title}</span>
                                </span>
                                {isDone && (
                                  <span
                                    aria-label="Completed"
                                    className="font-mono text-[10px] text-ok ml-1 shrink-0"
                                  >
                                    OK
                                  </span>
                                )}
                              </button>
                            );
                          })}
                          <button
                            type="button"
                            onClick={() => onOpenChapterTest(ch.chapter_id)}
                            className="w-full h-[30px] px-2 rounded-[6px] flex items-center justify-between text-left text-[12px] text-accent hover:bg-accent-tint transition-colors"
                          >
                            <span className="font-mono">Ch {ch.chapter_id} Mastery Test →</span>
                            {chapterTests[ch.chapter_id] && (
                              <span
                                className={`font-mono text-[10px] ${
                                  chapterTests[ch.chapter_id].passed ? 'text-ok' : 'text-highlight'
                                }`}
                              >
                                {chapterTests[ch.chapter_id].bestPct}%
                              </span>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Bonus ENARSI Track */}
        {manifest.bonus_modules.some(matchesChapter) && (
          <div>
            <div className="px-2 mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
              Bonus — ENARSI Track
            </div>
            <div className="space-y-1">
              {manifest.bonus_modules.filter(matchesChapter).map((bm) => {
                const hasActiveChild = bm.subsections.some((s) => s.id === activeId);
                const isCollapsed = q ? false : (collapsedChapters[bm.chapter_id] ?? !hasActiveChild);
                return (
                  <div key={bm.chapter_id}>
                    <button
                      type="button"
                      onClick={() => toggleChapter(bm.chapter_id)}
                      className="w-full h-[32px] px-2 rounded-[6px] flex items-center justify-between text-left text-[12.5px] font-medium text-ink hover:bg-canvas transition-colors"
                    >
                      <span className="truncate">
                        <span className="font-mono text-[11px] text-muted mr-1.5 tabular-nums">
                          {bm.chapter_id}
                        </span>
                        {bm.title}
                      </span>
                      <span className="font-mono text-[11px] text-muted ml-1">
                        {isCollapsed ? '+' : '−'}
                      </span>
                    </button>
                    {!isCollapsed && (
                      <div className="mt-0.5 space-y-0.5 pl-2">
                        {bm.subsections.map((sub) => {
                          const isActive = sub.id === activeId;
                          const isDone = completedSet.has(sub.id);
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => onSelect(sub.id)}
                              className={`w-full h-[32px] px-2 rounded-[6px] flex items-center justify-between text-left text-[12.5px] transition-colors ${
                                isActive
                                  ? 'bg-accent-tint text-accent font-medium'
                                  : 'text-prose hover:bg-canvas hover:text-ink'
                              }`}
                            >
                              <span className="truncate flex items-center gap-1.5">
                                <span
                                  className={`font-mono text-[11px] tabular-nums ${
                                    isActive ? 'text-accent' : 'text-muted'
                                  }`}
                                >
                                  {sub.id}
                                </span>
                                <span className="truncate">{sub.title}</span>
                              </span>
                              {isDone && (
                                <span className="font-mono text-[10px] text-ok ml-1 shrink-0">
                                  OK
                                </span>
                              )}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => onOpenChapterTest(bm.chapter_id)}
                          className="w-full h-[30px] px-2 rounded-[6px] flex items-center justify-between text-left text-[12px] text-accent hover:bg-accent-tint transition-colors"
                        >
                          <span className="font-mono">{bm.chapter_id} Mastery Test →</span>
                          {chapterTests[bm.chapter_id] && (
                            <span
                              className={`font-mono text-[10px] ${
                                chapterTests[bm.chapter_id].passed ? 'text-ok' : 'text-highlight'
                              }`}
                            >
                              {chapterTests[bm.chapter_id].bestPct}%
                            </span>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Consolidated Legacy Wireless Reference */}
        {(!q || 'wireless legacy 17 18 19 20 21'.includes(q)) && (
          <div>
            <div className="px-2 mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
              Legacy v1.0 Archive
            </div>
            <button
              type="button"
              onClick={() => onSelect('legacy-wireless')}
              className={`w-full h-[32px] px-2 rounded-[6px] flex items-center justify-between text-left text-[12.5px] transition-colors ${
                activeId === 'legacy-wireless'
                  ? 'bg-accent-tint text-accent font-medium'
                  : 'text-prose hover:bg-canvas hover:text-ink'
              }`}
            >
              <span className="truncate">Ch 17–21: Wireless Overview</span>
            </button>
          </div>
        )}
      </nav>

      {/* Bottom Light/Dark Mode Toggle */}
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
  );
}
