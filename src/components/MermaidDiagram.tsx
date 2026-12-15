import { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';

interface MermaidDiagramProps {
  chart: string;
  isDark: boolean;
  caption?: string;
  wide?: boolean;
}

function getSvgNaturalWidth(svgMarkup: string): number | null {
  const vbMatch = svgMarkup.match(/viewBox=["'][\d.-]+\s+[\d.-]+\s+([\d.]+)\s+[\d.]+["']/i);
  if (vbMatch) {
    const w = parseFloat(vbMatch[1]);
    if (!Number.isNaN(w) && w > 0) return w;
  }
  const wMatch = svgMarkup.match(/<svg[^>]*\swidth=["']([\d.]+)(?:px)?["']/i);
  if (wMatch) {
    const w = parseFloat(wMatch[1]);
    if (!Number.isNaN(w) && w > 0) return w;
  }
  return null;
}

function prepareSvgMarkup(svgMarkup: string, targetWidthPx: number | null): string {
  // Strip any inline max-width so Mermaid diagrams never squish below readable font size.
  let cleaned = svgMarkup.replace(/style=["'][^"']*max-width:[^"']*["']/gi, '');
  if (targetWidthPx !== null) {
    const rounded = Math.round(targetWidthPx);
    cleaned = cleaned.replace(
      /<svg\b([^>]*)>/i,
      (_full, attrs: string) => {
        const withoutDims = attrs
          .replace(/\swidth=["'][^"']*["']/gi, '')
          .replace(/\sheight=["'][^"']*["']/gi, '');
        return `<svg${withoutDims} width="${rounded}" style="width:${rounded}px;height:auto;min-width:${rounded}px;">`;
      }
    );
  }
  return cleaned;
}

export function MermaidDiagram({
  chart,
  isDark,
  caption,
  wide = true,
}: MermaidDiagramProps) {
  const rawId = useId();
  const safeId = `m-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;
  const [svg, setSvg] = useState<string>('');
  const [naturalWidth, setNaturalWidth] = useState<number | null>(null);
  const [zoom, setZoom] = useState<number>(0.75);
  const [expanded, setExpanded] = useState<boolean>(false);
  const [modalZoom, setModalZoom] = useState<number>(1.35);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
      flowchart: {
        useMaxWidth: false,
        nodeSpacing: 48,
        rankSpacing: 60,
        padding: 16,
        htmlLabels: true,
      },
      sequence: {
        useMaxWidth: false,
        actorFontSize: 14,
        messageFontSize: 14,
        width: 170,
        actorMargin: 45,
      },
      state: {
        useMaxWidth: false,
      },
      themeVariables: isDark
        ? {
            background: '#11141B',
            primaryColor: '#141821',
            primaryTextColor: '#F3F4F6',
            primaryBorderColor: '#3B82F6',
            lineColor: '#F97316',
            secondaryColor: '#0A0C10',
            tertiaryColor: '#141821',
            mainBkg: '#141821',
            nodeBorder: '#3B82F6',
            clusterBkg: '#0A0C10',
            clusterBorder: '#222733',
            edgeLabelBackground: '#11141B',
            actorBkg: '#141821',
            actorBorder: '#3B82F6',
            actorTextColor: '#F3F4F6',
            signalColor: '#F97316',
            signalTextColor: '#F3F4F6',
            labelBoxBkgColor: '#11141B',
            labelBoxBorderColor: '#222733',
            labelTextColor: '#F3F4F6',
            noteBkgColor: '#141821',
            noteBorderColor: '#F97316',
            noteTextColor: '#F3F4F6',
            fontSize: '15px',
          }
        : {
            background: '#FAFAFA',
            primaryColor: '#EFF6FF',
            primaryTextColor: '#0A0C10',
            primaryBorderColor: '#1D4ED8',
            lineColor: '#EA580C',
            secondaryColor: '#F8FAFC',
            tertiaryColor: '#FFFFFF',
            mainBkg: '#FFFFFF',
            nodeBorder: '#1D4ED8',
            clusterBkg: '#FFFFFF',
            clusterBorder: '#E5E7EB',
            edgeLabelBackground: '#FAFAFA',
            actorBkg: '#EFF6FF',
            actorBorder: '#1D4ED8',
            actorTextColor: '#0A0C10',
            signalColor: '#EA580C',
            signalTextColor: '#0A0C10',
            labelBoxBkgColor: '#FFFFFF',
            labelBoxBorderColor: '#E5E7EB',
            labelTextColor: '#0A0C10',
            noteBkgColor: '#EFF6FF',
            noteBorderColor: '#EA580C',
            noteTextColor: '#0A0C10',
            fontSize: '15px',
          },
    });

    const renderId = `${safeId}-inline-${isDark ? 'd' : 'l'}`;
    mermaid
      .render(renderId, chart.trim())
      .then((res) => {
        if (active) {
          setNaturalWidth(getSvgNaturalWidth(res.svg));
          setSvg(res.svg);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Diagram render error');
        }
      });

    return () => {
      active = false;
    };
  }, [chart, isDark, safeId]);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const inlineWidth = naturalWidth ? Math.max(naturalWidth * zoom, 360 * zoom) : null;
  const modalWidth = naturalWidth ? Math.max(naturalWidth * modalZoom, 720 * modalZoom) : null;

  const inlineSvg = svg ? prepareSvgMarkup(svg, inlineWidth) : '';
  const modalSvg = svg ? prepareSvgMarkup(svg, modalWidth) : '';

  const stepZoom = (cur: number, delta: number) =>
    Math.min(2.25, Math.max(0.5, Math.round((cur + delta) * 100) / 100));

  return (
    <>
      <figure
        className={`my-6 rounded-md border border-line bg-surface overflow-hidden shadow-none ${
          wide
            ? 'lg:w-[min(980px,calc(100vw-320px))] lg:relative lg:left-1/2 lg:-translate-x-1/2'
            : ''
        }`}
      >
        <div className="h-[34px] px-3 flex items-center justify-between border-b border-line bg-canvas">
          <span className="font-mono text-[11.5px] text-muted uppercase tracking-tight truncate">
            {caption ?? 'Diagram'}
          </span>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setZoom((z) => stepZoom(z, -0.15))}
              title="Zoom out"
              className="h-6 w-6 rounded border border-line bg-surface font-mono text-[12px] text-muted hover:text-ink hover:border-accent flex items-center justify-center"
            >
              -
            </button>
            <button
              type="button"
              onClick={() => setZoom(0.75)}
              title="Reset zoom"
              className="h-6 px-1.5 rounded border border-line bg-surface font-mono text-[11px] tabular-nums text-muted hover:text-ink hover:border-accent"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => stepZoom(z, 0.15))}
              title="Zoom in"
              className="h-6 w-6 rounded border border-line bg-surface font-mono text-[12px] text-muted hover:text-ink hover:border-accent flex items-center justify-center"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="ml-1 h-6 px-2 rounded border border-line bg-surface font-mono text-[11px] text-ink hover:border-accent"
            >
              Expand
            </button>
          </div>
        </div>

        <div className="p-5 overflow-x-auto">
          {error ? (
            <pre className="font-mono text-[12px] text-muted whitespace-pre-wrap">{chart}</pre>
          ) : (
            <div
              className="min-w-fit mx-auto flex justify-center"
              dangerouslySetInnerHTML={{ __html: inlineSvg }}
            />
          )}
        </div>
      </figure>

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption ?? 'Expanded diagram'}
          className="fixed inset-0 z-50 bg-canvas/95 p-4 sm:p-8 flex flex-col"
        >
          <div className="flex-1 flex flex-col rounded-md border border-line bg-surface overflow-hidden shadow-none">
            <div className="h-[40px] px-4 flex items-center justify-between border-b border-line bg-canvas shrink-0">
              <span className="font-mono text-[12px] text-ink uppercase tracking-tight">
                {caption ?? 'Diagram'}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setModalZoom((z) => stepZoom(z, -0.2))}
                  className="h-7 w-7 rounded border border-line bg-surface font-mono text-[12px] text-muted hover:text-ink hover:border-accent flex items-center justify-center"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => setModalZoom(1.35)}
                  className="h-7 px-2 rounded border border-line bg-surface font-mono text-[11.5px] tabular-nums text-muted hover:text-ink hover:border-accent"
                >
                  {Math.round(modalZoom * 100)}%
                </button>
                <button
                  type="button"
                  onClick={() => setModalZoom((z) => stepZoom(z, 0.2))}
                  className="h-7 w-7 rounded border border-line bg-surface font-mono text-[12px] text-muted hover:text-ink hover:border-accent flex items-center justify-center"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="ml-2 h-7 px-3 rounded border border-line bg-surface font-mono text-[11.5px] text-ink hover:border-accent"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-6 sm:p-10 flex items-start justify-center">
              <div
                className="min-w-fit my-auto"
                dangerouslySetInnerHTML={{ __html: modalSvg }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
