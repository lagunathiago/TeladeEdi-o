import { ArrowLeft, Menu } from "lucide-react";

interface Props {
  onOpenChapters: () => void;
}

export function EditorTopbar({ onOpenChapters }: Props) {
  return (
    <header className="flex h-10 items-center justify-between border-b border-[var(--editor-border)] bg-[var(--editor-panel)] px-2">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          className="inline-flex h-7 items-center gap-1.5 rounded-md bg-[var(--editor-accent)] px-2.5 text-xs font-medium text-black transition hover:opacity-90"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar
        </button>
        <button
          type="button"
          onClick={onOpenChapters}
          className="inline-flex h-7 items-center gap-1.5 rounded-md border border-[var(--editor-border)] bg-[var(--editor-panel-2)] px-2.5 text-xs font-medium text-[var(--editor-fg)] transition hover:bg-[var(--editor-hover)]"
        >
          <Menu className="h-3.5 w-3.5" />
          Capítulos
        </button>
      </div>
      <div className="text-xs font-semibold tracking-wide text-[var(--editor-muted)]">
        Lector <span className="text-[var(--editor-accent)]">live</span>
      </div>
    </header>
  );
}
