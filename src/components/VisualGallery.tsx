import { useEffect, useState } from 'react';
import { resolveExhibitImage } from '../data/loader';
import type { VisualDiagram } from '../types/study';

interface VisualGalleryProps {
  diagrams: VisualDiagram[];
}

export function VisualGallery({ diagrams }: VisualGalleryProps) {
  const [active, setActive] = useState<VisualDiagram | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active]);

  const resolvedItems = diagrams
    .map((d) => ({ ...d, resolvedSrc: resolveExhibitImage(d.image) ?? d.image }))
    .filter((d) => Boolean(d.resolvedSrc));

  if (resolvedItems.length === 0) return null;

  return (
    <section aria-label="Visual Diagrams & Comparisons" className="my-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[19px] font-semibold text-ink tracking-tight">
          Visual Diagrams &amp; Comparisons
        </h2>
        <span className="font-mono text-[11px] text-muted">
          Click any diagram to zoom
        </span>
      </div>

      <div
        className={`grid gap-4 ${
          resolvedItems.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
        }`}
      >
        {resolvedItems.map((item, idx) => (
          <figure
            key={`${item.image}-${idx}`}
            className="rounded-lg border border-line bg-surface p-4 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="text-[14px] font-semibold text-ink mb-2">
                {item.title}
              </div>

              <button
                type="button"
                onClick={() => setActive(item)}
                className="w-full rounded-md bg-white p-2.5 border border-line/60 hover:border-accent transition-colors cursor-zoom-in block"
                title="Click to enlarge diagram"
              >
                <img
                  src={item.resolvedSrc}
                  alt={item.title}
                  loading="lazy"
                  className="max-h-[300px] w-auto max-w-full mx-auto object-contain"
                />
              </button>

              {item.caption && (
                <figcaption className="mt-2.5 text-[13px] leading-[1.55] text-prose">
                  {item.caption}
                </figcaption>
              )}
            </div>

            {item.source_url && (
              <div className="pt-2 border-t border-line/70 flex items-center justify-between text-[11.5px] font-mono text-muted">
                <a
                  href={item.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent hover:underline truncate"
                >
                  Source: {item.source_name || 'Reference'}
                </a>
                <button
                  type="button"
                  onClick={() => setActive(item)}
                  className="text-muted hover:text-ink shrink-0 ml-2"
                >
                  Zoom ↗
                </button>
              </div>
            )}
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full max-h-[92vh] rounded-lg border border-line bg-surface p-5 flex flex-col gap-3 overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
              <div className="text-[16px] font-semibold text-ink truncate">
                {active.title}
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="h-7 px-2.5 rounded border border-line bg-canvas text-[12px] font-mono text-ink hover:border-accent shrink-0"
              >
                Close (Esc)
              </button>
            </div>

            <div className="flex-1 overflow-auto rounded-md bg-white p-4 flex items-center justify-center">
              <img
                src={resolveExhibitImage(active.image) ?? active.image}
                alt={active.title}
                className="max-w-full max-h-[70vh] object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-prose pt-1">
              <span>{active.caption}</span>
              {active.source_url && (
                <a
                  href={active.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[12px] text-accent hover:underline shrink-0"
                >
                  Source: {active.source_name || 'Reference'} ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
