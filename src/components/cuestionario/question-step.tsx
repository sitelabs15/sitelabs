import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import { QuestionDefinition } from "@/lib/cuestionario/types";
import { QuestionOptionCard } from "./question-option-card";
import { cn } from "@/lib/utils";

interface QuestionStepProps {
  question: QuestionDefinition;
  totalSteps: number;
  currentValue: string | string[] | undefined;
  onAnswer: (value: string | string[]) => void;
  onNext: () => void;
  onPrev: () => void;
  canPrev: boolean;
  isLastStep: boolean;
}

export function QuestionStep({
  question,
  totalSteps,
  currentValue,
  onAnswer,
  onNext,
  onPrev,
  canPrev,
  isLastStep,
}: QuestionStepProps) {
  const [errorShake, setErrorShake] = useState(false);

  const selectedList: string[] = Array.isArray(currentValue)
    ? currentValue
    : currentValue
      ? [currentValue]
      : [];

  const handleToggle = (optionId: string) => {
    if (question.type === "single") {
      onAnswer(optionId);
    } else {
      // Multiple selection
      const targetOpt = question.options.find((o) => o.id === optionId);
      if (targetOpt?.exclusive) {
        // If an exclusive option (e.g. "No tengo presencia" / "Ninguna") is clicked
        if (selectedList.includes(optionId)) {
          onAnswer([]);
        } else {
          onAnswer([optionId]);
        }
      } else {
        // Unselect any exclusive options
        const withoutExclusive = selectedList.filter(
          (id) => !question.options.find((o) => o.id === id)?.exclusive,
        );
        if (withoutExclusive.includes(optionId)) {
          onAnswer(withoutExclusive.filter((id) => id !== optionId));
        } else {
          onAnswer([...withoutExclusive, optionId]);
        }
      }
    }
  };

  const handleContinue = () => {
    if (selectedList.length === 0) {
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 600);
      return;
    }
    onNext();
  };

  const progressPercent = Math.round((question.stepNumber / totalSteps) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="mx-auto w-full max-w-3xl"
    >
      {/* Step & Progress Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs sm:text-sm font-medium">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <Sparkles className="h-4 w-4" />
            <span>Diagnóstico Digital</span>
          </div>
          <span className="text-muted-foreground font-mono">
            Paso {question.stepNumber} de {totalSteps}
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface border border-border/60">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-orange-400 rounded-full shadow-sm shadow-primary/50"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Question Title & Subtitle */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary mb-3">
          {question.type === "multiple" ? "Selección múltiple" : "Selección única"}
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl leading-tight">
          {question.title}
        </h2>
        {question.subtitle && (
          <p className="mt-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {question.subtitle}
          </p>
        )}
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {question.options.map((opt) => {
          const isSelected = selectedList.includes(opt.id);
          return (
            <QuestionOptionCard
              key={opt.id}
              option={opt}
              selected={isSelected}
              isMultiple={question.type === "multiple"}
              onToggle={() => handleToggle(opt.id)}
            />
          );
        })}
      </div>

      {/* Error alert if tried to advance without selection */}
      {errorShake && selectedList.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-xs sm:text-sm text-destructive"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>Por favor selecciona al menos una opción para continuar con tu diagnóstico.</span>
        </motion.div>
      )}

      {/* Footer Navigation Controls */}
      <div className="mt-10 flex items-center justify-between border-t border-border/60 pt-6">
        <div>
          {canPrev ? (
            <button
              type="button"
              onClick={onPrev}
              className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2.5 text-xs sm:text-sm font-medium text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:text-foreground cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Anterior</span>
            </button>
          ) : (
            <div />
          )}
        </div>

        <div className="flex items-center gap-3">
          {question.type === "multiple" && (
            <span className="hidden text-xs text-muted-foreground sm:inline-block">
              {selectedList.length}{" "}
              {selectedList.length === 1 ? "opción seleccionada" : "opciones seleccionadas"}
            </span>
          )}

          <button
            type="button"
            onClick={handleContinue}
            disabled={selectedList.length === 0}
            className={cn(
              "flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold transition-all duration-250 cursor-pointer shadow-lg",
              selectedList.length > 0
                ? "bg-primary text-primary-foreground shadow-primary/25 hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98]"
                : "bg-surface text-muted-foreground/50 border border-border cursor-not-allowed opacity-60",
            )}
          >
            <span>{isLastStep ? "Ver Mi Diagnóstico Personalizado" : "Continuar"}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
