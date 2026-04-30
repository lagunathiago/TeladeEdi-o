import { Circle } from "lucide-react";
import webcamImg from "@/assets/webcam-presenter.jpg";

const slideText = {
  titleOne: "Teste",
  titleTwo: "de",
  titleThree: "Aceitação",
  functionTitle: "Função",
  functionText:
    "O Teste de Aceitação é realizado para validar se o software atende aos requisitos do cliente e às expectativas do usuário final.",
  acceptanceTitle: "Aceitação",
  acceptanceText:
    "Geralmente, é realizado por profissionais de QA em colaboração com stakeholders e usuários finais.",
  objectiveTitle: "Objetivo",
  objectiveText:
    "O objetivo é garantir que o software esteja em conformidade com os critérios de aceitação e que seja satisfatório para os usuários finais.",
};

export function PreviewStage() {
  return (
    <div className="flex flex-1 items-center justify-center overflow-hidden bg-[var(--editor-bg)] p-3">
      <div className="flex h-full w-full max-w-7xl items-center gap-5">
        <div className="w-[32%] max-w-[340px] overflow-hidden rounded-lg shadow-lg ring-2 ring-[var(--editor-danger)]">
          <div className="relative aspect-video bg-black">
            <img
              src={webcamImg}
              alt="Câmera do apresentador"
              loading="lazy"
              width={512}
              height={512}
              className="h-full w-full object-cover"
            />

            <div className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 backdrop-blur-sm">
              <Circle className="h-2 w-2 animate-pulse fill-[var(--editor-danger)] text-[var(--editor-danger)]" />
              <span className="text-[9px] font-semibold uppercase tracking-wider text-white">
                REC
              </span>
            </div>
          </div>
        </div>

        <div className="relative aspect-video flex-1 rounded-lg bg-[#2a1f2e] shadow-xl ring-1 ring-[var(--editor-border)]">
          <div className="absolute right-3 top-2 flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--editor-danger)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--editor-accent)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--editor-success)]" />
          </div>

          <div className="px-8 pt-8">
            <h2 className="font-mono text-2xl text-[var(--editor-fg)]">
              {slideText.titleOne} <span className="text-pink-300">{slideText.titleTwo}</span>{" "}
              <span className="text-purple-300">{slideText.titleThree}</span>
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-5 p-8 pt-6 font-mono text-[10px] leading-relaxed text-[var(--editor-fg)]">
            <div>
              <p className="mb-2 text-xs text-[var(--editor-danger)]">{slideText.functionTitle}</p>
              <p>{slideText.functionText}</p>
            </div>

            <div className="pt-5">
              <p className="mb-2 text-xs text-teal-300">{slideText.acceptanceTitle}</p>
              <p>{slideText.acceptanceText}</p>
            </div>

            <div>
              <p className="mb-2 text-xs text-[var(--editor-accent)]">{slideText.objectiveTitle}</p>
              <p>{slideText.objectiveText}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
