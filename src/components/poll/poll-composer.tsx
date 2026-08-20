import { Plus, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const MAX_OPTIONS = 6;
const MIN_OPTIONS = 2;

type PollComposerProps = {
  onStart: (question: string, options: string[]) => void;
  onCancel: () => void;
};

export function PollComposer({ onStart, onCancel }: PollComposerProps) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", ""]);
  const [error, setError] = useState<string | null>(null);

  const filled = options.map((o) => o.trim()).filter(Boolean);
  const canStart = question.trim().length > 0 && filled.length >= MIN_OPTIONS;

  function updateOption(index: number, value: string) {
    setOptions((prev) => prev.map((o, i) => (i === index ? value : o)));
    setError(null);
  }

  function addOption() {
    if (options.length >= MAX_OPTIONS) return;
    setOptions((prev) => [...prev, ""]);
  }

  function removeOption(index: number) {
    if (options.length <= MIN_OPTIONS) return;
    setOptions((prev) => prev.filter((_, i) => i !== index));
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!question.trim()) {
      setError("Write a question first.");
      return;
    }
    if (filled.length < MIN_OPTIONS) {
      setError("Add at least two choices.");
      return;
    }
    onStart(question, filled);
  }

  return (
    <form
      onSubmit={submit}
      className="view-enter mx-auto flex w-full max-w-xl flex-col gap-8"
    >
      <header className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-widest text-muted uppercase">
          New poll
        </p>
        <h1 className="font-display text-3xl leading-tight tracking-tight text-fg sm:text-4xl">
          Open the floor
        </h1>
        <p className="max-w-md text-sm leading-normal text-muted">
          One question, a handful of choices. Everyone votes once. Results move
          as the room answers.
        </p>
      </header>

      <div className="flex flex-col gap-3">
        <Label htmlFor="poll-question">Question</Label>
        <textarea
          id="poll-question"
          value={question}
          onChange={(e) => {
            setQuestion(e.target.value);
            setError(null);
          }}
          rows={2}
          maxLength={140}
          placeholder="What should we decide?"
          className={cn(
            "min-h-20 w-full resize-none rounded-lg border border-border bg-elevated px-4 py-3",
            "font-display text-xl leading-snug tracking-tight text-fg",
            "placeholder:text-subtle",
            "outline-none transition-[border-color,box-shadow] duration-[var(--motion-quick)] ease-[var(--ease-out)]",
            "focus-visible:border-primary/50 focus-visible:ring-2 focus-visible:ring-primary/30",
          )}
        />
        <p className="text-right text-xs tabular-nums text-subtle">
          {question.length}/140
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <Label>Choices</Label>
        <ul className="flex flex-col gap-2">
          {options.map((option, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-elevated text-xs font-medium text-muted">
                {String.fromCharCode(65 + index)}
              </span>
              <Input
                value={option}
                maxLength={80}
                placeholder={`Choice ${index + 1}`}
                aria-label={`Choice ${index + 1}`}
                onChange={(e) => updateOption(index, e.target.value)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="shrink-0 text-subtle hover:text-fg"
                disabled={options.length <= MIN_OPTIONS}
                aria-label={`Remove choice ${index + 1}`}
                onClick={() => removeOption(index)}
              >
                <X className="size-4" />
              </Button>
            </li>
          ))}
        </ul>
        {options.length < MAX_OPTIONS ? (
          <Button
            type="button"
            variant="ghost"
            className="self-start text-muted"
            onClick={addOption}
          >
            <Plus className="size-4" />
            Add a choice
          </Button>
        ) : null}
      </div>

      {error ? (
        <p className="text-sm text-fg" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!canStart} size="lg">
          Start poll
        </Button>
      </div>
    </form>
  );
}
