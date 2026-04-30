import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-3xl font-bold">Lector live</h1>
        <p className="mb-6 text-muted-foreground">Nova autoria de vídeo</p>
        <Link
          to="/editor"
          className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Abrir editor
        </Link>
      </div>
    </div>
  );
}
