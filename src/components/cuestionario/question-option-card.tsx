import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { QuestionOption } from "@/lib/cuestionario/types";
import { DynamicIcon } from "./icon-helper";

interface QuestionOptionCardProps {
  option: QuestionOption;
  selected: boolean;
  isMultiple: boolean;
  onToggle: () => void;
}

export function QuestionOptionCard({
  option,
  selected,
  isMultiple,
  onToggle,
}: QuestionOptionCardProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={selected}
      className={cn(
        "group relative flex w-full items-start gap-4 rounded-2xl border p-4.5 text-left transition-all duration-250 cursor-pointer sm:p-5",
        selected
          ? "border-primary bg-primary/[0.08] shadow-lg shadow-primary/10 ring-1 ring-primary/40 -translate-y-0.5"
          : "border-border/80 bg-card/60 hover:border-primary/40 hover:bg-surface/90 hover:shadow-md hover:shadow-black/20",
      )}
    >
      {/* Glow behind when selected */}
      {selected && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-radial from-primary/15 via-transparent to-transparent opacity-75"
        />
      )}

      {/* Icon box */}
      <div
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-250",
          selected
            ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/30"
            : "border-border bg-surface text-muted-foreground group-hover:border-primary/40 group-hover:text-primary",
        )}
      >
        <DynamicIcon name={option.iconName} className="h-5 w-5" />
      </div>

      {/* Content */}
      <div className="flex-1 pr-6">
        <h4
          className={cn(
            "text-base font-semibold transition-colors duration-200",
            selected
              ? "text-foreground font-bold"
              : "text-foreground/90 group-hover:text-foreground",
          )}
        >
          {option.label}
        </h4>
        {option.sublabel && (
          <p
            className={cn(
              "mt-1 text-xs leading-relaxed transition-colors sm:text-sm",
              selected
                ? "text-muted-foreground/90"
                : "text-muted-foreground group-hover:text-muted-foreground/90",
            )}
          >
            {option.sublabel}
          </p>
        )}
      </div>

      {/* Selector badge (Check for multi, Radio for single) */}
      <div
        className={cn(
          "absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-200 sm:right-5 sm:top-5",
          selected
            ? "border-primary bg-primary text-primary-foreground scale-105"
            : "border-border/80 bg-surface/50 text-transparent group-hover:border-primary/50",
        )}
      >
        {selected ? (
          <Check className="h-3.5 w-3.5 stroke-[3]" />
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-transparent" />
        )}
      </div>
    </button>
  );
}
