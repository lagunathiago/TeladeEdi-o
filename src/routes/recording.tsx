import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/recording")({
  component: RecordingPage,
});

function RecordingPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-zinc-950 text-white">
      <h1 className="text-2xl font-bold">Tela de Gravação</h1>
    </div>
  );
}
