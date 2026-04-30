import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon: ReactNode;
  tone?: "default" | "danger" | "accent";
}

export const IconButton = forwardRef<HTMLButtonElement, Props>(
  ({ label, icon, tone = "default", className, ...rest }, ref) => {
    const toneCls =
      tone === "danger"
        ? "text-[var(--editor-danger)] hover:bg-[var(--editor-danger)]/15"
        : tone === "accent"
        ? "text-[var(--editor-accent)] hover:bg-[var(--editor-accent)]/15"
        : "text-[var(--editor-fg)] hover:bg-[var(--editor-hover)]";
    return (
      <Tooltip delayDuration={150}>
        <TooltipTrigger asChild>
          <button
            ref={ref}
            type="button"
            aria-label={label}
            className={cn(
              "inline-flex h-7 w-7 items-center justify-center rounded-md transition",
              toneCls,
              className,
            )}
            {...rest}
          >
            {icon}
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-[11px]">
          {label}
        </TooltipContent>
      </Tooltip>
    );
  },
);
IconButton.displayName = "IconButton";
