import { Scissors, Undo2, Redo2, Film, LogOut, ZoomIn, ZoomOut } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { IconButton } from "./IconButton";
import { Separator } from "@/components/ui/separator";

interface Props {
  onZoomIn?: () => void;
  onZoomOut?: () => void;
}

export function EditorToolbar({ onZoomIn, onZoomOut }: Props) {
  const [tab, setTab] = useState<"gravacao" | "edicao">("edicao");
  const navigate = useNavigate();

  return (
    <div className="flex h-10 items-center justify-between border-t border-[var(--editor-border)] bg-[var(--editor-panel)] px-2">
      <div className="flex items-center gap-1">
        <TabBtn
          active={tab === "gravacao"}
          onClick={() => {
            setTab("gravacao");
            navigate({ to: "/recording" });
          }}
        >
          Gravação
        </TabBtn>

        <TabBtn active={tab === "edicao"} onClick={() => setTab("edicao")}>
          Edição
        </TabBtn>

        <Separator orientation="vertical" className="mx-1 h-4 bg-[var(--editor-border)]" />

        <IconButton label="Cortar" icon={<Scissors className="h-3.5 w-3.5" />} />
        <IconButton label="Desfazer" icon={<Undo2 className="h-3.5 w-3.5" />} />
        <IconButton label="Refazer" icon={<Redo2 className="h-3.5 w-3.5" />} />
        <IconButton label="Renderizar" icon={<Film className="h-3.5 w-3.5" />} />

        <Separator orientation="vertical" className="mx-1 h-4 bg-[var(--editor-border)]" />

        <IconButton
          label="Diminuir zoom"
          icon={<ZoomOut className="h-3.5 w-3.5" />}
          onClick={onZoomOut}
        />

        <IconButton
          label="Aumentar zoom"
          icon={<ZoomIn className="h-3.5 w-3.5" />}
          onClick={onZoomIn}
        />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="inline-flex h-7 items-center gap-1.5 rounded-md bg-[var(--editor-danger)] px-2.5 text-xs font-medium text-white transition hover:opacity-90"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sair
        </button>
      </div>
    </div>
  );
}

type TabBtnProps = {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
};

function TabBtn({ active, onClick, children }: TabBtnProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-7 rounded-md px-2.5 text-xs font-medium transition ${
        active
          ? "bg-[var(--editor-accent)]/15 text-[var(--editor-accent)]"
          : "text-[var(--editor-muted)] hover:bg-[var(--editor-hover)] hover:text-[var(--editor-fg)]"
      }`}
    >
      {children}
    </button>
  );
}
