import React, { useState } from "react";
import { AnimatePresence } from "motion/react";
import { QUESTIONNAIRE_STEPS } from "@/lib/cuestionario/questions-data";
import { QuestionnaireAnswers, RecommendationResult } from "@/lib/cuestionario/types";
import { calculateDiagnosticResult } from "@/lib/cuestionario/diagnostic-engine";
import { QuestionStep } from "./question-step";
import { DiagnosticResult } from "./diagnostic-result";

interface QuestionnaireContainerProps {
  onResetToWelcome?: () => void;
}

export function QuestionnaireContainer({ onResetToWelcome }: QuestionnaireContainerProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({});
  const [result, setResult] = useState<RecommendationResult | null>(null);

  const totalSteps = QUESTIONNAIRE_STEPS.length;
  const currentQuestion = QUESTIONNAIRE_STEPS[currentStepIndex];

  const handleAnswer = (value: string | string[]) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const handleNext = () => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex((prev) => prev + 1);
      // Smooth scroll to top of questionnaire
      window.scrollTo({ top: 80, behavior: "smooth" });
    } else {
      // Calculate diagnostic results
      const diagResult = calculateDiagnosticResult(answers);
      setResult(diagResult);
      window.scrollTo({ top: 80, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
      window.scrollTo({ top: 80, behavior: "smooth" });
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentStepIndex(0);
    setResult(null);
    if (onResetToWelcome) {
      onResetToWelcome();
    } else {
      window.scrollTo({ top: 80, behavior: "smooth" });
    }
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-4 sm:px-6 lg:px-8">
      <AnimatePresence mode="wait">
        {result ? (
          <DiagnosticResult key="result" result={result} onRestart={handleRestart} />
        ) : (
          <QuestionStep
            key={currentQuestion.id}
            question={currentQuestion}
            totalSteps={totalSteps}
            currentValue={answers[currentQuestion.id]}
            onAnswer={handleAnswer}
            onNext={handleNext}
            onPrev={handlePrev}
            canPrev={currentStepIndex > 0}
            isLastStep={currentStepIndex === totalSteps - 1}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
