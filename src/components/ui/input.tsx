import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 rounded-md border border-border bg-elevated px-3 text-sm text-fg",
        "placeholder:text-subtle",
        "outline-none transition-[border-color,box-shadow] duration-[var(--motion-quick)] ease-[var(--ease-out)]",
        "focus-visible:border-primary/50 focus-visible:ring-2 focus-visible:ring-primary/30",
        "disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
