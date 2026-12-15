interface TopBarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onGoHome: () => void;
  onOpenChapter?: () => void;
  chapterLabel?: string;
  breadcrumb: string;
  pageBadge?: string;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

export function TopBar({
  sidebarOpen,
  onToggleSidebar,
  onGoHome,
  onOpenChapter,
  chapterLabel,
  breadcrumb,
  pageBadge,
  isCompleted,
  onToggleComplete,
}: TopBarProps) {
  return (
    <header className="h-12 px-4 sm:px-6 border-b border-line bg-canvas flex items-center justify-between gap-4 sticky top-0 z-10 shadow-none">
      <div className="flex items-center gap-2.5 min-w-0">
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
          onClick={onGoHome}
          className="text-[12.5px] text-muted hover:text-accent transition-colors shrink-0"
        >
          Chapters
        </button>
        {onOpenChapter && chapterLabel && (
          <>
            <span className="text-muted text-[12px] shrink-0">/</span>
            <button
              type="button"
              onClick={onOpenChapter}
              className="text-[12.5px] text-ink hover:text-accent transition-colors truncate"
            >
              {chapterLabel}
            </button>
          </>
        )}
        {!onOpenChapter && (
          <>
            <span className="text-muted text-[12px] shrink-0">/</span>
            <span className="text-[12.5px] text-muted truncate">{breadcrumb}</span>
          </>
        )}
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {pageBadge && (
          <span className="font-mono text-[11.5px] text-muted tabular-nums hidden sm:inline">
            {pageBadge}
          </span>
        )}
        {onToggleComplete && (
          <button
            type="button"
            onClick={onToggleComplete}
            className={`h-7 px-2.5 rounded-md border text-[12px] font-medium transition-colors ${
              isCompleted
                ? 'border-accent bg-accent-tint text-accent'
                : 'border-line bg-surface text-ink hover:border-accent'
            }`}
          >
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>
        )}
      </div>
    </header>
  );
}
