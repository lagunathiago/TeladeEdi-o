import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { EditorTopbar } from "@/components/editor/EditorTopbar";
import { ChaptersDrawer, type Chapter } from "@/components/editor/ChaptersDrawer";
import { PreviewStage } from "@/components/editor/PreviewStage";
import { PlayerControls } from "@/components/editor/PlayerControls";
import { Timeline, type TimelineHandle } from "@/components/editor/Timeline";
import { EditorToolbar } from "@/components/editor/EditorToolbar";
import { useRef } from "react";

export const Route = createFileRoute("/editor")({
  component: EditorPage,
  head: () => ({
    meta: [
      { title: "Editor — Lector live" },
      { name: "description", content: "Autoria e edição de vídeos com capítulos." },
    ],
  }),
});

const chapters: Chapter[] = [
  { id: "1", name: "Capítulo 1", start: "00:00:00", end: "00:00:05" },
  { id: "2", name: "h1 QA(Garantia de Qualidade)h1.PNG", start: "00:00:05", end: "00:00:06" },
  { id: "3", name: "Teste de Unidade.PNG", start: "00:00:06", end: "00:00:06" },
  { id: "4", name: "Teste de Integração.PNG", start: "00:00:06", end: "00:00:07" },
  { id: "5", name: "Teste de Aceitação.PNG", start: "00:00:07", end: "00:00:09", active: true },
  { id: "6", name: "Teste de Aceitação.PNG", start: "00:00:09", end: "00:00:11" },
  { id: "7", name: "Teste de Aceitação.PNG", start: "00:00:11", end: "00:00:12" },
  { id: "8", name: "h1 QA(Garantia de Qualidade)h1.PNG", start: "00:00:12", end: "00:00:13" },
  { id: "9", name: "Teste de Unidade.PNG", start: "00:00:13", end: "00:00:14" },
];

function EditorPage() {
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const timelineRef = useRef<TimelineHandle>(null);

  return (
    <TooltipProvider>
      <div className="dark flex h-screen w-full flex-col bg-[var(--editor-bg)] text-[var(--editor-fg)]">
        <EditorTopbar onOpenChapters={() => setChaptersOpen(true)} />
        <ChaptersDrawer
          open={chaptersOpen}
          onOpenChange={setChaptersOpen}
          chapters={chapters}
        />
        <PreviewStage />
        <PlayerControls />
        <Timeline ref={timelineRef} />
        <EditorToolbar
          onZoomIn={() => timelineRef.current?.zoomIn()}
          onZoomOut={() => timelineRef.current?.zoomOut()}
        />
      </div>
    </TooltipProvider>
  );
}
