import { useEffect, useMemo, useRef, useState } from 'react';

interface ScribbleLayerProps {
  pageKey: string;
  isDark: boolean;
}

interface ScribblePoint {
  x: number;
  y: number;
}

interface ScribbleStroke {
  id: string;
  tool: 'pen' | 'highlighter';
  color: string;
  width: number;
  points: ScribblePoint[];
}

type ScribbleStore = Record<string, ScribbleStroke[]>;
type ActiveTool = 'pen' | 'highlighter' | 'eraser';
type FingerMode = 'scroll' | 'draw';

const STORAGE_KEY = 'tj-scribbles-v1';

const COLOR_SWATCHES: { id: string; label: string; hex: string }[] = [
  { id: '#f97316', label: 'Orange', hex: '#f97316' },
  { id: '#3b82f6', label: 'Blue', hex: '#3b82f6' },
  { id: '#eab308', label: 'Yellow', hex: '#eab308' },
  { id: '#22c55e', label: 'Green', hex: '#22c55e' },
  { id: '#f43f5e', label: 'Rose', hex: '#f43f5e' },
  { id: 'ink', label: 'Ink', hex: 'ink' },
];

const SIZE_OPTIONS: { label: string; width: number }[] = [
  { label: 'S', width: 2.5 },
  { label: 'M', width: 4.5 },
  { label: 'L', width: 8 },
];

function loadStore(): ScribbleStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as ScribbleStore) : {};
  } catch {
    return {};
  }
}

function saveStore(store: ScribbleStore): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function pointsToSvgPath(points: ScribblePoint[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) {
    const p = points[0];
    return `M ${p.x} ${p.y} L ${p.x + 0.1} ${p.y + 0.1}`;
  }
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i++) {
    const midX = round1((points[i].x + points[i + 1].x) / 2);
    const midY = round1((points[i].y + points[i + 1].y) / 2);
    d += ` Q ${points[i].x} ${points[i].y} ${midX} ${midY}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

function distToSegmentSq(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): number {
  const dx = bx - ax;
  const dy = by - ay;
  if (dx === 0 && dy === 0) {
    const ex = px - ax;
    const ey = py - ay;
    return ex * ex + ey * ey;
  }
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  const projX = ax + t * dx;
  const projY = ay + t * dy;
  const ex = px - projX;
  const ey = py - projY;
  return ex * ex + ey * ey;
}

function strokeHitTest(stroke: ScribbleStroke, x: number, y: number, threshold = 16): boolean {
  const tSq = threshold * threshold;
  const pts = stroke.points;
  if (pts.length === 0) return false;
  if (pts.length === 1) {
    const dx = x - pts[0].x;
    const dy = y - pts[0].y;
    return dx * dx + dy * dy <= tSq;
  }
  for (let i = 0; i < pts.length - 1; i++) {
    if (distToSegmentSq(x, y, pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y) <= tSq) {
      return true;
    }
  }
  return false;
}

export function ScribbleLayer({ pageKey, isDark }: ScribbleLayerProps) {
  const [store, setStore] = useState<ScribbleStore>(() => loadStore());
  const [drawingActive, setDrawingActive] = useState(false);
  const [showInk, setShowInk] = useState(true);
  const [tool, setTool] = useState<ActiveTool>('pen');
  const [color, setColor] = useState<string>('#f97316');
  const [size, setSize] = useState<number>(4.5);
  const [fingerMode, setFingerMode] = useState<FingerMode>('scroll');

  const [undoByPage, setUndoByPage] = useState<Record<string, ScribbleStroke[][]>>({});
  const [redoByPage, setRedoByPage] = useState<Record<string, ScribbleStroke[][]>>({});
  const [draftStroke, setDraftStroke] = useState<ScribbleStroke | null>(null);
  const [docSize, setDocSize] = useState<{ w: number; h: number }>({ w: 1200, h: 1200 });

  const svgRef = useRef<SVGSVGElement | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const activePointerId = useRef<number | null>(null);
  const draftRef = useRef<ScribbleStroke | null>(null);
  const eraserSnapshotPushed = useRef(false);

  const pageStrokes = useMemo(() => store[pageKey] ?? [], [store, pageKey]);
  const undoStack = undoByPage[pageKey] ?? [];
  const redoStack = redoByPage[pageKey] ?? [];

  // Persist store changes
  useEffect(() => {
    saveStore(store);
  }, [store]);

  // Escape exits drawing mode on desktop
  useEffect(() => {
    if (!drawingActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawingActive(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawingActive]);

  // Track parent document dimensions dynamically
  useEffect(() => {
    const parent = svgRef.current?.parentElement;
    if (!parent) return;

    const measure = () => {
      const w = Math.max(parent.scrollWidth, document.documentElement.clientWidth);
      const h = Math.max(parent.scrollHeight, document.documentElement.clientHeight);
      setDocSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    window.addEventListener('resize', measure);
    const interval = window.setInterval(measure, 1200);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      window.clearInterval(interval);
    };
  }, [pageKey, drawingActive]);

  // Non-passive touchstart / touchmove for iPadOS Apple Pencil (prevents page jiggle while finger still scrolls)
  useEffect(() => {
    const el = svgRef.current;
    if (!el || !drawingActive) return;

    const handleTouch = (e: TouchEvent) => {
      if (fingerMode === 'draw') {
        e.preventDefault();
        return;
      }
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i] as Touch & { touchType?: string };
        if (t.touchType === 'stylus') {
          e.preventDefault();
          return;
        }
      }
    };

    el.addEventListener('touchstart', handleTouch, { passive: false });
    el.addEventListener('touchmove', handleTouch, { passive: false });
    return () => {
      el.removeEventListener('touchstart', handleTouch);
      el.removeEventListener('touchmove', handleTouch);
    };
  }, [drawingActive, fingerMode]);

  const commitPageStrokes = (nextStrokes: ScribbleStroke[], pushUndo = true) => {
    if (pushUndo) {
      setUndoByPage((prev) => ({
        ...prev,
        [pageKey]: [...(prev[pageKey] ?? []).slice(-29), pageStrokes],
      }));
      setRedoByPage((prev) => ({ ...prev, [pageKey]: [] }));
    }
    setStore((prev) => {
      if (nextStrokes.length === 0) {
        const copy = { ...prev };
        delete copy[pageKey];
        return copy;
      }
      return { ...prev, [pageKey]: nextStrokes };
    });
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    setUndoByPage((prev) => ({
      ...prev,
      [pageKey]: undoStack.slice(0, -1),
    }));
    setRedoByPage((prev) => ({
      ...prev,
      [pageKey]: [...redoStack, pageStrokes],
    }));
    commitPageStrokes(previous, false);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoByPage((prev) => ({
      ...prev,
      [pageKey]: redoStack.slice(0, -1),
    }));
    setUndoByPage((prev) => ({
      ...prev,
      [pageKey]: [...undoStack, pageStrokes],
    }));
    commitPageStrokes(next, false);
  };

  const handleClearPage = () => {
    if (pageStrokes.length === 0) return;
    commitPageStrokes([], true);
  };

  const getLocalCoords = (e: React.PointerEvent<SVGSVGElement>): ScribblePoint => {
    const svg = svgRef.current;
    if (!svg) return { x: round1(e.pageX), y: round1(e.pageY) };
    const rect = svg.getBoundingClientRect();
    return {
      x: round1(e.clientX - rect.left),
      y: round1(e.clientY - rect.top),
    };
  };

  const eraseAt = (x: number, y: number) => {
    const remaining = (store[pageKey] ?? []).filter((st) => !strokeHitTest(st, x, y, 16));
    if (remaining.length !== (store[pageKey] ?? []).length) {
      if (!eraserSnapshotPushed.current) {
        eraserSnapshotPushed.current = true;
        commitPageStrokes(remaining, true);
      } else {
        commitPageStrokes(remaining, false);
      }
    }
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawingActive) return;
    if (e.pointerType === 'touch' && fingerMode === 'scroll') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    activePointerId.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }

    const pt = getLocalCoords(e);

    if (tool === 'eraser') {
      eraserSnapshotPushed.current = false;
      eraseAt(pt.x, pt.y);
      return;
    }

    const widthScale =
      e.pointerType === 'pen' && e.pressure > 0 ? 0.8 + e.pressure * 0.45 : 1;

    const stroke: ScribbleStroke = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      tool,
      color,
      width: round1(size * widthScale),
      points: [pt],
    };
    draftRef.current = stroke;
    setDraftStroke(stroke);
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawingActive) return;
    if (activePointerId.current !== e.pointerId) return;
    if (e.pointerType === 'touch' && fingerMode === 'scroll') return;

    const pt = getLocalCoords(e);

    if (tool === 'eraser') {
      eraseAt(pt.x, pt.y);
      return;
    }

    const cur = draftRef.current;
    if (!cur) return;
    const last = cur.points[cur.points.length - 1];
    const dx = pt.x - last.x;
    const dy = pt.y - last.y;
    if (dx * dx + dy * dy < 6.25) return; // >= 2.5px decimation

    const updated: ScribbleStroke = {
      ...cur,
      points: [...cur.points, pt],
    };
    draftRef.current = updated;
    setDraftStroke(updated);
  };

  const finishStroke = (e: React.PointerEvent<SVGSVGElement>) => {
    if (activePointerId.current !== e.pointerId) return;
    activePointerId.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }

    if (tool === 'eraser') {
      eraserSnapshotPushed.current = false;
      return;
    }

    const finished = draftRef.current;
    draftRef.current = null;
    setDraftStroke(null);
    if (finished && finished.points.length > 0) {
      commitPageStrokes([...pageStrokes, finished], true);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ccnp-scribbles-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && typeof parsed === 'object') {
          setStore((prev) => ({ ...prev, ...(parsed as ScribbleStore) }));
        }
      } catch {
        // Ignore invalid JSON
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const resolveStrokeColor = (c: string) =>
    c === 'ink' ? (isDark ? '#f3f4f6' : '#0a0c10') : c;

  const allStrokesToRender = draftStroke ? [...pageStrokes, draftStroke] : pageStrokes;

  return (
    <>
      {/* Document-anchored SVG Scribble Overlay */}
      <svg
        ref={svgRef}
        width={docSize.w}
        height={docSize.h}
        viewBox={`0 0 ${docSize.w} ${docSize.h}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        style={{
          touchAction: drawingActive
            ? fingerMode === 'draw'
              ? 'none'
              : 'pan-y pinch-zoom'
            : 'auto',
        }}
        className={`absolute top-0 left-0 z-30 ${
          drawingActive
            ? `pointer-events-auto scribble-no-select ${
                tool === 'eraser' ? 'cursor-cell' : 'cursor-crosshair'
              }`
            : 'pointer-events-none'
        }`}
        aria-hidden={!drawingActive}
      >
        {showInk &&
          allStrokesToRender.map((st) => {
            const isHi = st.tool === 'highlighter';
            const strokeColor = resolveStrokeColor(st.color);
            return (
              <path
                key={st.id}
                d={pointsToSvgPath(st.points)}
                fill="none"
                stroke={strokeColor}
                strokeWidth={isHi ? st.width * 4 : st.width}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity={isHi ? 0.32 : 0.96}
                style={isHi ? { mixBlendMode: isDark ? 'screen' : 'multiply' } : undefined}
              />
            );
          })}
      </svg>

      {/* Floating Pencil Toggle & Compact Toolbar */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
        {drawingActive && (
          <div className="max-w-[92vw] rounded-xl border border-line bg-surface/95 backdrop-blur-md p-2.5 shadow-lg space-y-2">
            {/* Row 1: Tools + iPad Finger Mode + Done */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['pen', 'Pen'],
                  ['highlighter', 'Highlight'],
                  ['eraser', 'Erase'],
                ] as [ActiveTool, string][]
              ).map(([tKey, tLabel]) => (
                <button
                  key={tKey}
                  type="button"
                  onClick={() => setTool(tKey)}
                  className={`h-7 px-2.5 rounded-md border text-[12px] font-medium transition-colors ${
                    tool === tKey
                      ? 'border-accent bg-accent-tint text-accent'
                      : 'border-line bg-canvas text-muted hover:text-ink'
                  }`}
                >
                  {tLabel}
                </button>
              ))}

              <span className="h-4 w-px bg-line mx-0.5" />

              <button
                type="button"
                onClick={() =>
                  setFingerMode((prev) => (prev === 'scroll' ? 'draw' : 'scroll'))
                }
                title="In Finger: Scroll mode, Apple Pencil & Mouse draw while fingers scroll the page"
                className={`h-7 px-2.5 rounded-md border font-mono text-[11px] transition-colors ${
                  fingerMode === 'scroll'
                    ? 'border-ok bg-ok-tint text-ok'
                    : 'border-highlight bg-highlight-tint text-highlight'
                }`}
              >
                {fingerMode === 'scroll' ? 'Finger: Scroll' : 'Finger: Draw'}
              </button>

              <button
                type="button"
                onClick={() => setDrawingActive(false)}
                className="h-7 px-2.5 rounded-md border border-accent bg-accent text-white text-[12px] font-semibold ml-auto"
              >
                Done
              </button>
            </div>

            {/* Row 2: Colors + Sizes + Actions */}
            <div className="flex flex-wrap items-center gap-2 pt-1.5 border-t border-line">
              {/* Colors */}
              <div className="flex items-center gap-1.5">
                {COLOR_SWATCHES.map((sw) => {
                  const bg = sw.hex === 'ink' ? (isDark ? '#f3f4f6' : '#0a0c10') : sw.hex;
                  const active = color === sw.id && tool !== 'eraser';
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      aria-label={`Color ${sw.label}`}
                      onClick={() => {
                        setColor(sw.id);
                        if (tool === 'eraser') setTool('pen');
                      }}
                      style={{ backgroundColor: bg }}
                      className={`w-5 h-5 rounded-full border transition-transform ${
                        active
                          ? 'scale-110 ring-2 ring-accent ring-offset-1 ring-offset-surface border-white'
                          : 'border-line hover:scale-105'
                      }`}
                    />
                  );
                })}
              </div>

              <span className="h-4 w-px bg-line" />

              {/* Stroke Sizes */}
              <div className="flex items-center gap-1">
                {SIZE_OPTIONS.map((sz) => (
                  <button
                    key={sz.label}
                    type="button"
                    onClick={() => setSize(sz.width)}
                    className={`h-6 w-6 rounded border font-mono text-[11px] ${
                      size === sz.width
                        ? 'border-accent bg-accent-tint text-accent font-semibold'
                        : 'border-line bg-canvas text-muted hover:text-ink'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>

              <span className="h-4 w-px bg-line" />

              {/* Undo / Redo / Eye / Clear / Export */}
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  disabled={undoStack.length === 0}
                  onClick={handleUndo}
                  className="h-6 px-2 rounded border border-line bg-canvas text-[11px] font-mono text-ink disabled:opacity-40"
                >
                  Undo
                </button>
                <button
                  type="button"
                  disabled={redoStack.length === 0}
                  onClick={handleRedo}
                  className="h-6 px-2 rounded border border-line bg-canvas text-[11px] font-mono text-ink disabled:opacity-40"
                >
                  Redo
                </button>
                <button
                  type="button"
                  onClick={() => setShowInk((v) => !v)}
                  className="h-6 px-2 rounded border border-line bg-canvas text-[11px] font-mono text-muted hover:text-ink"
                >
                  {showInk ? 'Hide' : 'Show'}
                </button>
                <button
                  type="button"
                  disabled={pageStrokes.length === 0}
                  onClick={handleClearPage}
                  className="h-6 px-2 rounded border border-line bg-canvas text-[11px] font-mono text-bad disabled:opacity-40"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  title="Export all scribbles to JSON"
                  className="h-6 px-2 rounded border border-line bg-canvas text-[11px] font-mono text-muted hover:text-ink"
                >
                  Export
                </button>
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  title="Import scribbles from JSON"
                  className="h-6 px-2 rounded border border-line bg-canvas text-[11px] font-mono text-muted hover:text-ink"
                >
                  Import
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportJson}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        )}

        {/* Small Floating Pencil Icon Button */}
        <button
          type="button"
          onClick={() => setDrawingActive((v) => !v)}
          aria-label={drawingActive ? 'Exit Scribble Mode' : 'Scribble on Page'}
          title={
            drawingActive
              ? 'Exit Scribble Mode (Esc)'
              : 'Scribble with Apple Pencil or Mouse (fingers still scroll)'
          }
          className={`relative w-11 h-11 rounded-full border shadow-md flex items-center justify-center transition-colors ${
            drawingActive
              ? 'border-accent bg-accent text-white'
              : 'border-line bg-surface text-ink hover:border-accent hover:text-accent'
          }`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
            <path d="m15 5 4 4" />
          </svg>

          {!drawingActive && pageStrokes.length > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-highlight text-white font-mono text-[10px] font-semibold flex items-center justify-center tabular-nums">
              {pageStrokes.length}
            </span>
          )}
        </button>
      </div>
    </>
  );
}
