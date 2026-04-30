import { Play, SkipBack, SkipForward, Volume2, Maximize2 } from "lucide-react";
import { IconButton } from "./IconButton";

export function PlayerControls() {
  return (
    <div className="border-t border-[var(--editor-border)] bg-[var(--editor-panel)]">
      {/* progress bar */}
      <div className="relative h-1 w-full bg-[var(--editor-panel-2)]">
        <div className="absolute inset-y-0 left-0 w-[55%] bg-[var(--editor-danger)]" />
        <div className="absolute -top-1 left-[55%] h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--editor-danger)]" />
      </div>

      <div className="flex h-10 items-center justify-between px-3">
        <div className="flex items-center gap-1">
          <IconButton label="Anterior" icon={<SkipBack className="h-3.5 w-3.5" />} />
          <IconButton label="Play" icon={<Play className="h-4 w-4 fill-current" />} />
          <IconButton label="Próximo" icon={<SkipForward className="h-3.5 w-3.5" />} />
        </div>
        <div className="truncate text-xs text-[var(--editor-muted)]">
          Teste de Aceitação.PNG
        </div>
        <div className="flex items-center gap-2">
          <Volume2 className="h-3.5 w-3.5 text-[var(--editor-danger)]" />
          <div className="relative h-1 w-20 rounded-full bg-[var(--editor-panel-2)]">
            <div className="absolute inset-y-0 left-0 w-2/3 rounded-full bg-[var(--editor-danger)]" />
          </div>
          <IconButton label="Tela cheia" icon={<Maximize2 className="h-3.5 w-3.5" />} />
          <span className="font-mono text-[11px] text-[var(--editor-muted)]">
            00:07 / 00:14
          </span>
        </div>
      </div>
    </div>
  );
}
