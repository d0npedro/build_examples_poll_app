import { Check } from "lucide-react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { PollOption } from "@/lib/poll-store";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

type OptionRowProps = {
  option: PollOption;
  index: number;
  percent: number;
  showResults: boolean;
  selected: boolean;
  disabled: boolean;
  isLead: boolean;
  onVote: (id: string) => void;
};

export function OptionRow({
  option,
  index,
  percent,
  showResults,
  selected,
  disabled,
  isLead,
  onVote,
}: OptionRowProps) {
  const letter = LETTERS[index] ?? String(index + 1);

  return (
    <button
      type="button"
      className="option-row"
      data-selected={selected ? "true" : "false"}
      data-disabled={disabled ? "true" : "false"}
      data-lead={isLead ? "true" : "false"}
      disabled={disabled}
      aria-pressed={selected}
      aria-label={
        showResults
          ? `${option.label}, ${percent} percent, ${option.votes} votes${selected ? ", your vote" : ""}`
          : `Vote for ${option.label}`
      }
      onClick={() => onVote(option.id)}
    >
      <span
        className="option-bar"
        style={
          {
            "--bar-scale": showResults ? percent / 100 : 0,
          } as CSSProperties
        }
        aria-hidden="true"
      />
      <span className="relative z-10 flex min-h-14 items-center gap-3 px-4 py-3">
        <span
          className={cn(
            "relative flex size-8 shrink-0 items-center justify-center rounded-sm text-xs font-medium",
            selected
              ? "bg-primary text-primary-fg"
              : disabled
                ? "bg-elevated text-subtle"
                : "bg-elevated text-muted",
          )}
        >
          <span
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-[opacity,transform,filter] duration-[var(--motion-fast)] ease-[var(--ease-in-out)]",
              selected
                ? "scale-100 opacity-100 blur-none"
                : "scale-[0.25] opacity-0 blur-[4px]",
            )}
            aria-hidden="true"
          >
            <Check className="size-4" strokeWidth={2.25} />
          </span>
          <span
            className={cn(
              "transition-[opacity,transform,filter] duration-[var(--motion-fast)] ease-[var(--ease-in-out)]",
              selected
                ? "scale-[0.25] opacity-0 blur-[4px]"
                : "scale-100 opacity-100 blur-none",
            )}
          >
            {letter}
          </span>
        </span>
        <span className="min-w-0 flex-1 truncate text-left font-medium leading-snug">
          {option.label}
        </span>
        <span
          className={cn(
            "hidden shrink-0 items-center gap-1 text-xs font-medium text-primary sm:flex",
            selected ? "opacity-100" : "opacity-0",
          )}
          aria-hidden={!selected}
        >
          Your vote
        </span>
        <span
          className={cn(
            "flex min-w-12 shrink-0 flex-col items-end justify-center gap-0.5",
            showResults ? "text-fg" : "text-transparent",
          )}
        >
          <span className="font-medium tabular-nums leading-none">
            {showResults ? `${percent}%` : "0%"}
          </span>
          <span
            className={cn(
              "text-xs tabular-nums leading-none",
              showResults ? "text-muted" : "text-transparent",
            )}
          >
            {showResults ? option.votes : 0}
          </span>
        </span>
      </span>
    </button>
  );
}
