import { useEffect, useState } from 'react';
import type { ChapterData, ChapterTestResult, Subsection } from '../types/study';
import { InlineMarkdown } from './InlineMarkdown';
import { MarkdownRenderer } from './MarkdownRenderer';
import { McqSection } from './McqSection';
import { MermaidDiagram } from './MermaidDiagram';
import { PracticalSection } from './PracticalSection';
import { VisualGallery } from './VisualGallery';

interface SubsectionViewProps {
  chapter: ChapterData;
  subsection: Subsection;
  isDark: boolean;
  onPrev: (() => void) | null;
  onNext: (() => void) | null;
  prevLabel?: string;
  nextLabel?: string;
  onOpenChapterTest?: () => void;
  chapterTestResult?: ChapterTestResult;
}

type TabMode = 'overview' | 'mcqs' | 'practical';

export function SubsectionView({
  chapter,
  subsection,
  isDark,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  onOpenChapterTest,
  chapterTestResult,
}: SubsectionViewProps) {
  const [tab, setTab] = useState<TabMode>('overview');

  useEffect(() => {
    setTab('overview');
  }, [subsection.id]);

  const hasPractical = Boolean(subsection.practical && subsection.practical.length > 0);
  const ov = subsection.overview;
  const isLastInChapter =
    chapter.subsections[chapter.subsections.length - 1]?.id === subsection.id;
  const totalChapterMcqs = chapter.subsections.reduce((acc, s) => acc + s.mcqs.length, 0);

  const switchTab = (nextTab: TabMode) => {
    setTab(nextTab);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="max-w-[68ch] mx-auto px-8 pt-12 pb-24">
      {/* Editorial Header */}
      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted mb-2">
          <span className="font-mono tabular-nums text-highlight font-medium">
            {subsection.id}
          </span>
          <span>{chapter.part}</span>
          <span className="font-mono tabular-nums">
            pp. {subsection.page_range.book}
          </span>
        </div>

        <h1 className="text-[28px] font-semibold leading-[1.22] tracking-[-0.02em] text-ink">
          {subsection.title}
        </h1>

        <p className="mt-2 text-[13px] text-muted">{subsection.exam_domain}</p>

        {/* Hairline Section Switcher */}
        <div className="mt-6 flex items-center gap-6 border-b border-line">
          <button
            type="button"
            onClick={() => switchTab('overview')}
            className={`pb-2.5 text-[13.5px] font-medium border-b-2 -mb-px transition-colors ${
              tab === 'overview'
                ? 'border-accent text-ink'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            Theory Overview
          </button>

          <button
            type="button"
            onClick={() => switchTab('mcqs')}
            className={`pb-2.5 text-[13.5px] font-medium border-b-2 -mb-px transition-colors ${
              tab === 'mcqs'
                ? 'border-accent text-ink'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            MCQs ({subsection.mcqs.length})
          </button>

          {hasPractical ? (
            <button
              type="button"
              onClick={() => switchTab('practical')}
              className={`pb-2.5 text-[13.5px] font-medium border-b-2 -mb-px transition-colors ${
                tab === 'practical'
                  ? 'border-highlight text-highlight'
                  : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              Practical CLI ({subsection.practical!.length})
            </button>
          ) : (
            <span className="pb-2.5 text-[13px] text-muted border-b-2 border-transparent -mb-px select-none">
              Practical CLI (Theory Only)
            </span>
          )}
        </div>
      </header>

      {/* Tab 1: Overview */}
      {tab === 'overview' && (
        <div className="space-y-8">
          {/* Technical Definition */}
          <section>
            <h2 className="text-[19px] font-semibold text-ink tracking-tight mb-2.5">
              Technical Definition
            </h2>
            <div className="text-[15.5px] leading-[1.7] text-prose">
              <InlineMarkdown content={ov.what_it_is} />
            </div>
          </section>

          {/* Analogy Callout (3px solid Dark Blue left border, editorial serif prose) */}
          <section className="border-l-[3px] border-accent pl-4 bg-transparent">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-accent mb-1.5">
              Analogy — {ov.analogy.title}
            </div>
            <div className="analogy-serif text-[16px] leading-[1.75] text-prose">
              <InlineMarkdown content={ov.analogy.story} />
            </div>
          </section>

          {/* Dedicated Mermaid Architecture Diagram */}
          {ov.diagram_mermaid && (
            <MermaidDiagram
              chart={ov.diagram_mermaid}
              isDark={isDark}
              caption="Architecture & Packet Flow"
              wide
            />
          )}

          {ov.additional_diagrams_mermaid?.map((diag, idx) => (
            <MermaidDiagram
              key={idx}
              chart={diag}
              isDark={isDark}
              caption={`Supplementary Flow ${idx + 1}`}
              wide
            />
          ))}

          {/* Curated Online Visual Diagrams */}
          {ov.visual_diagrams && ov.visual_diagrams.length > 0 && (
            <VisualGallery diagrams={ov.visual_diagrams} />
          )}

          {/* Deep Dive Markdown */}
          <section>
            <MarkdownRenderer content={ov.deep_dive_markdown} isDark={isDark} />
          </section>

          {/* Exam Traps (Orange 3px left border highlight) */}
          {ov.exam_traps.length > 0 && (
            <section className="pt-4 border-t border-line">
              <h2 className="text-[19px] font-semibold text-highlight tracking-tight mb-3">
                Common Exam Traps
              </h2>
              <div className="border-l-[3px] border-highlight pl-4 bg-transparent">
                <ul className="space-y-2 text-[15px] leading-[1.65] text-prose list-disc pl-4">
                  {ov.exam_traps.map((trap, idx) => (
                    <li key={idx}>
                      <InlineMarkdown content={trap} inline />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Key Takeaways */}
          {ov.key_takeaways.length > 0 && (
            <section className="pt-4 border-t border-line">
              <h2 className="text-[19px] font-semibold text-ink tracking-tight mb-3">
                Key Takeaways
              </h2>
              <ul className="space-y-2 text-[15px] leading-[1.65] text-prose list-disc pl-5">
                {ov.key_takeaways.map((item, idx) => (
                  <li key={idx}>
                    <InlineMarkdown content={item} inline />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* End-of-Reading Jump Bar to MCQs & Practical CLI */}
          <section className="rounded-md border border-line bg-surface p-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13.5px] text-prose">
              Ready to test mastery of <span className="font-mono text-highlight">{subsection.id}</span>?
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => switchTab('mcqs')}
                className="h-8 px-3 rounded-md border border-accent bg-accent-tint text-accent text-[12.5px] font-medium"
              >
                Practice {subsection.mcqs.length} MCQs
              </button>
              {hasPractical && (
                <button
                  type="button"
                  onClick={() => switchTab('practical')}
                  className="h-8 px-3 rounded-md border border-highlight bg-highlight-tint text-highlight text-[12.5px] font-medium"
                >
                  Open {subsection.practical!.length} Practical CLI
                </button>
              )}
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: Active-Recall MCQs */}
      {tab === 'mcqs' && (
        <McqSection key={subsection.id} subsectionId={subsection.id} mcqs={subsection.mcqs} />
      )}

      {/* Tab 3: Practical CLI Labs */}
      {tab === 'practical' && hasPractical && (
        <PracticalSection labs={subsection.practical!} isDark={isDark} />
      )}

      {/* End-of-Chapter Mastery Test Prompt on Final Subsection */}
      {isLastInChapter && onOpenChapterTest && totalChapterMcqs > 0 && (
        <section className="mt-10 rounded-lg border border-accent/50 bg-accent-tint p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">
              End of Chapter {chapter.chapter_id}
            </div>
            <div className="text-[16px] font-semibold text-ink">
              Test Your Knowledge — {chapter.title}
            </div>
            <div className="text-[13px] text-prose">
              {totalChapterMcqs} chapter questions ·{' '}
              {chapterTestResult
                ? `Best score: ${chapterTestResult.bestPct}% (${
                    chapterTestResult.passed ? 'Passed' : 'Keep Reviewing'
                  })`
                : '80% required to master this chapter'}
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenChapterTest}
            className="h-9 px-4 rounded-md border border-accent bg-accent text-white text-[13px] font-semibold hover:opacity-90 transition-opacity shrink-0"
          >
            {chapterTestResult ? 'Retake Chapter Test →' : 'Take Chapter Test →'}
          </button>
        </section>
      )}

      {/* Previous / Next Footer */}
      <footer className="mt-14 pt-6 border-t border-line flex items-center justify-between gap-4">
        {onPrev ? (
          <button
            type="button"
            onClick={onPrev}
            className="text-left group max-w-[46%]"
          >
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
              Previous
            </div>
            <div className="text-[13.5px] font-medium text-ink group-hover:text-accent truncate">
              {prevLabel}
            </div>
          </button>
        ) : (
          <div />
        )}

        {onNext ? (
          <button
            type="button"
            onClick={onNext}
            className="text-right group max-w-[46%]"
          >
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
              Next
            </div>
            <div className="text-[13.5px] font-medium text-ink group-hover:text-accent truncate">
              {nextLabel}
            </div>
          </button>
        ) : (
          <div />
        )}
      </footer>
    </div>
  );
}
