import { Video, Image as ImageIcon, Volume2, Scissors } from "lucide-react";
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  forwardRef,
  type MouseEvent,
  type ReactNode,
} from "react";

const chapterMarks = [0, 5, 6, 7, 9, 11, 12, 13];
const TOTAL_SECONDS = 30;

export interface TimelineHandle {
  zoomIn: () => void;
  zoomOut: () => void;
}

export const Timeline = forwardRef<TimelineHandle>((_, ref) => {
  const [zoom, setZoom] = useState(1);
  const [playhead, setPlayhead] = useState(10);
  const [cutPointer, setCutPointer] = useState(20);
  const [cuts, setCuts] = useState<number[]>([]);

  const trackAreaRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<"playhead" | "cut" | null>(null);

  useImperativeHandle(ref, () => ({
    zoomIn: () => setZoom((z) => Math.min(4, z + 0.25)),
    zoomOut: () => setZoom((z) => Math.max(0.5, z - 0.25)),
  }));

  const contentWidth = `${100 * zoom}%`;
  const ticks = Array.from({ length: TOTAL_SECONDS + 1 }, (_, i) => i);

  function getPercentFromEvent(e: MouseEvent | globalThis.MouseEvent) {
    const el = trackAreaRef.current;
    if (!el) return 0;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left + el.scrollLeft;

    return Math.max(0, Math.min(100, (x / (rect.width * zoom)) * 100));
  }

  function updatePointerFromEvent(e: MouseEvent | globalThis.MouseEvent) {
    const pct = getPercentFromEvent(e);

    if (draggingRef.current === "playhead") {
      setPlayhead(pct);
    }

    if (draggingRef.current === "cut") {
      setCutPointer(pct);
    }
  }

  function handleMouseDown(e: MouseEvent, pointer: "playhead" | "cut") {
    draggingRef.current = pointer;
    updatePointerFromEvent(e);

    const onMove = (ev: globalThis.MouseEvent) => {
      if (draggingRef.current) updatePointerFromEvent(ev);
    };

    const onUp = () => {
      draggingRef.current = null;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }

  const handleSplit = useCallback(() => {
    setCuts((prev) => {
      if (prev.some((cut) => Math.abs(cut - cutPointer) < 0.4)) {
        return prev;
      }

      return [...prev, cutPointer].sort((a, b) => a - b);
    });
  }, [cutPointer]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key.toLowerCase() === "s") {
        handleSplit();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSplit]);

  return (
    <div className="flex flex-col border-t border-[var(--editor-border)] bg-[var(--editor-bg)]">
      <div
        ref={trackAreaRef}
        className="relative max-h-44 overflow-auto"
        style={{ scrollbarGutter: "stable" }}
      >
        <div style={{ width: contentWidth, minWidth: "100%" }} className="relative">
          <div className="sticky top-0 z-10 flex h-6 items-end border-b border-[var(--editor-border)] bg-[var(--editor-panel)] select-none">
            <div className="relative flex h-full w-full items-end justify-between px-1 font-mono text-[9px] text-[var(--editor-muted)]">
              {ticks.map((t) => (
                <span key={t} className="border-l border-[var(--editor-border)] pl-0.5 pb-0.5">
                  {`00:${String(t).padStart(2, "0")}`}
                </span>
              ))}

              {chapterMarks.map((m) => (
                <span
                  key={m}
                  className="absolute top-0 h-3 w-px bg-[var(--editor-success)]"
                  style={{ left: `${(m / TOTAL_SECONDS) * 100}%` }}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1 p-2">
            <Track icon={<Video className="h-3.5 w-3.5" />} label="Vídeo" cuts={cuts} />
            <Track icon={<ImageIcon className="h-3.5 w-3.5" />} label="Slides" cuts={cuts} />
            <Track icon={<Volume2 className="h-3.5 w-3.5" />} label="Áudio" cuts={cuts} />
            <Track icon={<ImageIcon className="h-3.5 w-3.5" />} label="Layout" cuts={cuts} />
          </div>

          <div
            className="absolute top-0 bottom-0 z-30 cursor-col-resize"
            style={{ left: `${cutPointer}%` }}
            onMouseDown={(e) => handleMouseDown(e, "cut")}
            onDoubleClick={handleSplit}
          >
            <div className="absolute -top-0.5 left-1/2 flex -translate-x-1/2 items-center justify-center">
              <div className="flex h-4 w-4 rotate-45 items-center justify-center rounded-sm bg-orange-500 shadow">
                <Scissors className="h-2.5 w-2.5 -rotate-45 text-white" />
              </div>
            </div>
            <div className="h-full w-px bg-orange-500" />
          </div>

          <div
            className="absolute top-0 bottom-0 z-20 cursor-col-resize"
            style={{ left: `${playhead}%` }}
            onMouseDown={(e) => handleMouseDown(e, "playhead")}
          >
            <div className="absolute -top-0.5 left-1/2 -translate-x-1/2">
              <div className="h-3 w-3 rotate-45 rounded-sm bg-cyan-400 shadow" />
            </div>
            <div className="h-full w-px bg-cyan-400" />
          </div>
        </div>
      </div>
    </div>
  );
});

Timeline.displayName = "Timeline";

type TrackProps = {
  icon: ReactNode;
  label: string;
  cuts: number[];
};

function Track({ icon, label, cuts }: TrackProps) {
  const points = [2, ...cuts.filter((cut) => cut > 2 && cut < 98), 98].sort((a, b) => a - b);

  return (
    <div className="flex items-center gap-2">
      <div className="sticky left-0 z-10 flex w-20 shrink-0 items-center gap-1.5 bg-[var(--editor-bg)] pr-1 text-[10px] text-[var(--editor-muted)]">
        {icon}
        <span className="truncate">{label}</span>
      </div>

      <div className="relative h-8 flex-1 overflow-hidden rounded border border-[var(--editor-border)] bg-[var(--editor-panel-2)]">
        {points.slice(0, -1).map((start, index) => {
          const end = points[index + 1];

          return (
            <div
              key={`${label}-${start}-${end}`}
              className="absolute inset-y-0 rounded bg-[var(--editor-panel)] ring-1 ring-[var(--editor-border)]"
              style={{
                left: `${start}%`,
                width: `calc(${end - start}% - 2px)`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
