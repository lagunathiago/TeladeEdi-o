import { useState } from "react";
import { Plus, X, Pencil, Check } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export interface Chapter {
  id: string;
  name: string;
  start: string;
  end: string;
  active?: boolean;
}

interface Props {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  chapters: Chapter[];
}

export function ChaptersDrawer({ open, onOpenChange, chapters }: Props) {
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);

  function toggleChapterSelection(chapterId: string) {
    setSelectedChapters((currentSelected) =>
      currentSelected.includes(chapterId)
        ? currentSelected.filter((id) => id !== chapterId)
        : [...currentSelected, chapterId],
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="flex w-80 flex-col bg-zinc-900 text-white">
        <SheetHeader className="border-b border-zinc-800 pb-3">
          <SheetTitle className="text-white">Lista de capítulos</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto">
          {chapters.map((chapter) => {
            const isSelected = selectedChapters.includes(chapter.id);

            return (
              <div
                key={chapter.id}
                className={`group flex cursor-pointer items-center gap-2 border-l-2 px-3 py-3 text-sm transition-colors ${
                  isSelected
                    ? "border-orange-500 bg-zinc-800"
                    : "border-transparent hover:border-orange-500 hover:bg-zinc-800"
                }`}
              >
                <button
                  type="button"
                  title="Selecionar capítulo"
                  onClick={() => toggleChapterSelection(chapter.id)}
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all duration-200 ${
                    isSelected
                      ? "border-orange-500 bg-orange-500 opacity-100"
                      : "border-zinc-500 bg-zinc-900 opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {isSelected && <Check className="h-3 w-3 text-white" />}
                </button>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-white">{chapter.name}</p>
                  <p className="text-xs text-green-400">
                    {chapter.start} - {chapter.end}
                  </p>
                </div>

                <button
                  type="button"
                  title="Editar capítulo"
                  className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Pencil className="h-4 w-4 text-zinc-300 hover:text-white" />
                </button>

                <button
                  type="button"
                  title="Remover capítulo"
                  className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <X className="h-4 w-4 text-zinc-300 hover:text-red-400" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="space-y-1.5 border-t border-zinc-800 p-2">
          <Button className="h-7 w-full rounded-sm border border-zinc-700 bg-zinc-800 text-xs text-white hover:bg-zinc-700">
            <Plus className="h-3.5 w-3.5" />
            Adicionar capítulo
          </Button>

          <Button className="h-7 w-full rounded-sm border border-zinc-700 bg-zinc-800 text-xs text-zinc-300 hover:bg-zinc-700">
            Mesclar capítulos
          </Button>

          <Button className="h-7 w-full rounded-sm border border-zinc-700 bg-zinc-800 text-xs text-red-400 hover:bg-red-500/10">
            Remover selecionados
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
