import { useEffect, useState } from 'react';
import { ChapterTestView } from './components/ChapterTestView';
import { ChapterView } from './components/ChapterView';
import { CheckpointExamsView } from './components/CheckpointExamsView';
import { LandingPage } from './components/LandingPage';
import { LegacyWirelessView } from './components/LegacyWirelessView';
import { QuizReadmeView } from './components/QuizReadmeView';
import { ScribbleLayer } from './components/ScribbleLayer';
import { Sidebar } from './components/Sidebar';
import { SubsectionView } from './components/SubsectionView';
import { TopBar } from './components/TopBar';
import {
  coreSubsectionIds,
  flatNavItems,
  getChapterById,
  getNextChapterId,
  getSubsectionEntry,
} from './data/loader';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { ChapterTestResult } from './types/study';

type RouteMode = 'landing' | 'chapter' | 'chapter-test' | 'study' | 'quiz-bank' | 'checkpoint-exams';

function resolveHashState(): { mode: RouteMode; studyId?: string; chapterId?: string } {
  const hash = window.location.hash.replace(/^#/, '').trim();
  if (!hash || hash === 'home') return { mode: 'landing' };
  if (hash === 'quiz-bank') return { mode: 'quiz-bank' };
  if (hash === 'checkpoint-exams') return { mode: 'checkpoint-exams' };
  if (hash.startsWith('chapter-test-')) {
    const cid = hash.slice('chapter-test-'.length);
    if (getChapterById(cid)) return { mode: 'chapter-test', chapterId: cid };
  }
  if (hash.startsWith('chapter-')) {
    const cid = hash.slice('chapter-'.length);
    if (getChapterById(cid)) return { mode: 'chapter', chapterId: cid };
  }
  if (hash === 'legacy-wireless' || getSubsectionEntry(hash)) {
    return { mode: 'study', studyId: hash };
  }
  return { mode: 'landing' };
}

export function App() {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('tj-theme', 'dark');
  const [sidebarOpen, setSidebarOpen] = useLocalStorage<boolean>('tj-sidebar', true);
  const [completedIds, setCompletedIds] = useLocalStorage<string[]>('tj-completed', []);
  const [chapterTests, setChapterTests] = useLocalStorage<Record<string, ChapterTestResult>>(
    'tj-chapter-tests',
    {}
  );
  const [activeId, setActiveId] = useLocalStorage<string>(
    'tj-active-id',
    flatNavItems[0]?.id ?? '1.1'
  );
  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    const initial = resolveHashState();
    return initial.chapterId ?? '1';
  });
  const [routeMode, setRouteMode] = useState<RouteMode>(() => resolveHashState().mode);

  const isDark = theme === 'dark';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const initial = resolveHashState();
    if (initial.mode === 'study' && initial.studyId) {
      setActiveId(initial.studyId);
    }
  }, [setActiveId]);

  useEffect(() => {
    const onHashChange = () => {
      const next = resolveHashState();
      setRouteMode(next.mode);
      if (next.mode === 'study' && next.studyId) {
        setActiveId(next.studyId);
      } else if ((next.mode === 'chapter' || next.mode === 'chapter-test') && next.chapterId) {
        setActiveChapterId(next.chapterId);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [setActiveId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '[') return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return;
      e.preventDefault();
      setSidebarOpen((prev) => !prev);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSidebarOpen]);

  const goHome = () => {
    setRouteMode('landing');
    window.location.hash = 'home';
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setRouteMode('chapter');
    window.location.hash = `chapter-${chapterId}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openChapterTest = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setRouteMode('chapter-test');
    window.location.hash = `chapter-test-${chapterId}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const saveChapterTestResult = (chapterId: string, result: ChapterTestResult) => {
    setChapterTests((prev) => ({ ...prev, [chapterId]: result }));
  };

  const openStudy = (targetId?: string) => {
    const nextId = targetId ?? activeId ?? (flatNavItems[0]?.id ?? '1.1');
    setActiveId(nextId);
    setRouteMode('study');
    window.location.hash = nextId;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openQuizBank = () => {
    setRouteMode('quiz-bank');
    window.location.hash = 'quiz-bank';
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openCheckpointExams = () => {
    setRouteMode('checkpoint-exams');
    window.location.hash = 'checkpoint-exams';
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  let pageKey = 'home';
  let content: JSX.Element;

  if (routeMode === 'landing') {
    pageKey = 'home';
    content = (
      <LandingPage
        isDark={isDark}
        onToggleTheme={() => setTheme(isDark ? 'light' : 'dark')}
        onOpenChapter={openChapter}
        onOpenLegacyWireless={() => openStudy('legacy-wireless')}
        onOpenQuizBank={openQuizBank}
        onOpenCheckpointExams={openCheckpointExams}
        completedIds={completedIds}
        totalCoreCount={coreSubsectionIds.length}
        chapterTests={chapterTests}
      />
    );
  } else if (routeMode === 'chapter') {
    pageKey = `chapter-${activeChapterId}`;
    content = (
      <ChapterView
        chapterId={activeChapterId}
        isDark={isDark}
        onToggleTheme={() => setTheme(isDark ? 'light' : 'dark')}
        onBackToGrid={goHome}
        onOpenSubsection={(subId) => openStudy(subId)}
        onOpenChapterTest={openChapterTest}
        completedIds={completedIds}
        testResult={chapterTests[activeChapterId]}
      />
    );
  } else if (routeMode === 'chapter-test') {
    const nextChId = getNextChapterId(activeChapterId);
    const nextCh = nextChId ? getChapterById(nextChId) : null;
    pageKey = `chapter-test-${activeChapterId}`;
    content = (
      <ChapterTestView
        key={activeChapterId}
        chapterId={activeChapterId}
        isDark={isDark}
        onToggleTheme={() => setTheme(isDark ? 'light' : 'dark')}
        onBackToChapter={() => openChapter(activeChapterId)}
        onBackHome={goHome}
        onOpenSubsection={(subId) => openStudy(subId)}
        onNextChapter={nextChId ? () => openChapter(nextChId) : undefined}
        nextChapterLabel={nextCh ? `Next: Ch ${nextCh.chapter_id}` : undefined}
        testResult={chapterTests[activeChapterId]}
        onSaveResult={saveChapterTestResult}
      />
    );
  } else if (routeMode === 'quiz-bank') {
    pageKey = 'quiz-bank';
    content = (
      <QuizReadmeView
        isDark={isDark}
        onToggleTheme={() => setTheme(isDark ? 'light' : 'dark')}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        onBackHome={goHome}
      />
    );
  } else if (routeMode === 'checkpoint-exams') {
    pageKey = 'checkpoint-exams';
    content = (
      <CheckpointExamsView
        isDark={isDark}
        onToggleTheme={() => setTheme(isDark ? 'light' : 'dark')}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        onBackHome={goHome}
      />
    );
  } else {
    const currentIdx = flatNavItems.findIndex((item) => item.id === activeId);
    const prevItem = currentIdx > 0 ? flatNavItems[currentIdx - 1] : null;
    const nextItem =
      currentIdx >= 0 && currentIdx < flatNavItems.length - 1
        ? flatNavItems[currentIdx + 1]
        : null;

    const entry = activeId === 'legacy-wireless' ? null : getSubsectionEntry(activeId);
    const isCompleted = completedIds.includes(activeId);

    const toggleComplete = () => {
      setCompletedIds((prev) =>
        prev.includes(activeId) ? prev.filter((id) => id !== activeId) : [...prev, activeId]
      );
    };

    const breadcrumb =
      activeId === 'legacy-wireless'
        ? 'Legacy Archive / Wireless Overview (Ch 17–21)'
        : entry
          ? `${entry.chapter.part} / Ch ${entry.chapter.chapter_id}: ${entry.chapter.title}`
          : 'Theoretical Journey — CCNP';

    const pageBadge = entry
      ? entry.isBonus
        ? 'ENARSI Bonus'
        : `pp. ${entry.subsection.page_range.book}`
      : undefined;

    pageKey = `study-${activeId}`;
    content = (
      <div className="min-h-screen flex bg-canvas text-ink">
        <Sidebar
          isOpen={sidebarOpen}
          activeId={activeId}
          onSelect={(id) => openStudy(id)}
          onOpenChapterTest={openChapterTest}
          completedIds={completedIds}
          chapterTests={chapterTests}
          totalCoreCount={coreSubsectionIds.length}
          isDark={isDark}
          onToggleTheme={() => setTheme(isDark ? 'light' : 'dark')}
          onGoHome={goHome}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          <TopBar
            sidebarOpen={sidebarOpen}
            onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
            onGoHome={goHome}
            onOpenChapter={entry ? () => openChapter(entry.chapter.chapter_id) : undefined}
            chapterLabel={entry ? `Ch ${entry.chapter.chapter_id}: ${entry.chapter.title}` : undefined}
            breadcrumb={breadcrumb}
            pageBadge={pageBadge}
            isCompleted={entry ? isCompleted : undefined}
            onToggleComplete={entry ? toggleComplete : undefined}
          />

          <main className="flex-1">
            {activeId === 'legacy-wireless' ? (
              <LegacyWirelessView
                isDark={isDark}
                onPrev={prevItem ? () => openStudy(prevItem.id) : null}
                prevLabel={prevItem ? `${prevItem.id} ${prevItem.title}` : undefined}
              />
            ) : entry ? (
              <SubsectionView
                chapter={entry.chapter}
                subsection={entry.subsection}
                isDark={isDark}
                onPrev={prevItem ? () => openStudy(prevItem.id) : null}
                onNext={nextItem ? () => openStudy(nextItem.id) : null}
                prevLabel={prevItem ? `${prevItem.id} ${prevItem.title}` : undefined}
                nextLabel={nextItem ? `${nextItem.id} ${nextItem.title}` : undefined}
                onOpenChapterTest={() => openChapterTest(entry.chapter.chapter_id)}
                chapterTestResult={chapterTests[entry.chapter.chapter_id]}
              />
            ) : (
              <div className="max-w-[68ch] mx-auto px-8 pt-12 text-muted text-[15px]">
                Select a topic from the sidebar to begin.
              </div>
            )}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      {content}
      <ScribbleLayer pageKey={pageKey} isDark={isDark} />
    </div>
  );
}
export default App;
