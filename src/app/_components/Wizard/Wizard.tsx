'use client';

import { Button } from '@/components/ui';
import { WIZARD_STEPS } from '@/hooks/useWizard';
import styles from './Wizard.module.css';

interface WizardProps {
  currentStep: number;
  onNext: () => void;
  onPrev: () => void;
  onGoTo: (step: number) => void;
  isFirst: boolean;
  isLast: boolean;
  children: React.ReactNode;
}

export function Wizard({
  currentStep,
  onNext,
  onPrev,
  onGoTo,
  isFirst,
  isLast,
  children,
}: WizardProps) {
  const currentStepInfo = WIZARD_STEPS.find((s) => s.id === currentStep);

  return (
    <div className={styles.wizard}>
      {/* Progress Bar */}
      <div className={styles.progress}>
        <div className={styles.steps}>
          {WIZARD_STEPS.map((step) => (
            <button
              key={step.id}
              className={`${styles.step} ${
                step.id === currentStep
                  ? styles.active
                  : step.id < currentStep
                    ? styles.completed
                    : ''
              }`}
              onClick={() => onGoTo(step.id)}
              title={step.title}
            >
              <span className={styles.stepNumber}>{step.id}</span>
              <span className={styles.stepTitle}>{step.title}</span>
            </button>
          ))}
        </div>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{
              width: `${((currentStep - 1) / (WIZARD_STEPS.length - 1)) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Step Header */}
      <div className={styles.header}>
        <span className={styles.stepIndicator}>
          Step {currentStep} / {WIZARD_STEPS.length}
        </span>
        <h2 className={styles.title}>{currentStepInfo?.title}</h2>
      </div>

      {/* Step Content */}
      <div className={styles.content}>{children}</div>

      {/* Navigation */}
      <div className={styles.navigation}>
        <Button
          variant="secondary"
          onClick={onPrev}
          disabled={isFirst}
        >
          戻る
        </Button>
        <Button
          variant="primary"
          onClick={onNext}
          disabled={isLast}
        >
          {isLast ? '完了' : '次へ'}
        </Button>
      </div>
    </div>
  );
}
