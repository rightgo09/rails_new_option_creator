'use client';

import { useState, useCallback, useMemo } from 'react';

export interface WizardStep {
  id: number;
  key: string;
  title: string;
}

export const WIZARD_STEPS: WizardStep[] = [
  { id: 1, key: 'appName', title: 'アプリ名' },
  { id: 2, key: 'preset', title: 'プリセット' },
  { id: 3, key: 'database', title: 'データベース' },
  { id: 4, key: 'javascript', title: 'JavaScript' },
  { id: 5, key: 'css', title: 'CSS' },
  { id: 6, key: 'skip', title: 'スキップオプション' },
  { id: 7, key: 'advanced', title: '詳細設定' },
  { id: 8, key: 'confirm', title: '確認・生成' },
];

export function useWizard(totalSteps: number = WIZARD_STEPS.length) {
  const [currentStep, setCurrentStep] = useState(1);

  const next = useCallback(() => {
    setCurrentStep((s) => Math.min(s + 1, totalSteps));
  }, [totalSteps]);

  const prev = useCallback(() => {
    setCurrentStep((s) => Math.max(s - 1, 1));
  }, []);

  const goTo = useCallback(
    (step: number) => {
      if (step >= 1 && step <= totalSteps) {
        setCurrentStep(step);
      }
    },
    [totalSteps]
  );

  const isFirst = currentStep === 1;
  const isLast = currentStep === totalSteps;

  const currentStepInfo = useMemo(() => {
    return WIZARD_STEPS.find((s) => s.id === currentStep);
  }, [currentStep]);

  const progress = useMemo(() => {
    return Math.round((currentStep / totalSteps) * 100);
  }, [currentStep, totalSteps]);

  return {
    currentStep,
    next,
    prev,
    goTo,
    isFirst,
    isLast,
    currentStepInfo,
    progress,
    totalSteps,
  };
}
