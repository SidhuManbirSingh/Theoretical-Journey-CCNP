import { legacyWirelessContent } from '../data/loader';
import { MarkdownRenderer } from './MarkdownRenderer';

interface LegacyWirelessViewProps {
  isDark: boolean;
  onPrev: (() => void) | null;
  prevLabel?: string;
}

export function LegacyWirelessView({ isDark, onPrev, prevLabel }: LegacyWirelessViewProps) {
  return (
    <div className="max-w-[68ch] mx-auto px-8 pt-12 pb-24">
      <div className="mb-6 flex items-center gap-3 text-[12px] text-muted">
        <span className="font-mono text-accent font-medium">Ch 17–21</span>
        <span>Legacy ENCOR v1.0 Archive (Removed in v1.2)</span>
      </div>

      <MarkdownRenderer content={legacyWirelessContent} isDark={isDark} />

      {onPrev && (
        <footer className="mt-14 pt-6 border-t border-line flex items-center justify-between">
          <button type="button" onClick={onPrev} className="text-left group">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
              Previous
            </div>
            <div className="text-[13.5px] font-medium text-ink group-hover:text-accent">
              {prevLabel}
            </div>
          </button>
        </footer>
      )}
    </div>
  );
}
