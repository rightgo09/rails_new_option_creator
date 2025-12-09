'use client';

import { Suspense, useCallback, useState } from 'react';
import { useRailsOptions } from '@/hooks/useRailsOptions';
import { useWizard } from '@/hooks/useWizard';
import { useUrlSync } from '@/hooks/useUrlSync';
import { useQuiz } from '@/hooks/useQuiz';
import { Wizard } from './_components/Wizard';
import { CommandPreview } from './_components/CommandPreview';
import { ModeSwitch, AppMode } from './_components/ModeSwitch';
import { QuizSelection, QuizQuestion, QuizResult } from './_components/Quiz';
import {
  AppNameStep,
  PresetStep,
  DatabaseStep,
  JavaScriptStep,
  CSSStep,
  SkipStep,
  AdvancedStep,
  ConfirmStep,
} from './_components/OptionGroups';
import { Button } from '@/components/ui';
import { RailsOptions, initialOptions } from '@/types/options';
import styles from './page.module.css';

function HomeContent() {
  const [appMode, setAppMode] = useState<AppMode>('creator');
  const { options, setOption, applyPreset, toggleSkip, setAll, reset } = useRailsOptions();
  const wizard = useWizard();
  const [selectedPreset, setSelectedPreset] = useState('default');

  // クイズ用の状態
  const quiz = useQuiz();

  // URLからオプションを復元
  const handleOptionsFromUrl = useCallback(
    (urlOptions: Partial<RailsOptions>) => {
      setAll(urlOptions);
      if (urlOptions.api) {
        setSelectedPreset('api');
      } else if (urlOptions.minimal) {
        setSelectedPreset('minimal');
      } else {
        setSelectedPreset('custom');
      }
    },
    [setAll]
  );

  // URL同期（クリエイターモードのみ）
  useUrlSync(options, {
    onOptionsFromUrl: handleOptionsFromUrl,
    autoSync: appMode === 'creator',
  });

  // プリセット変更ハンドラ
  const handlePresetChange = (presetId: string) => {
    setSelectedPreset(presetId);
    applyPreset(presetId);
  };

  // クイズモードでのオプション変更
  const handleQuizOptionChange = useCallback(
    <K extends keyof RailsOptions>(key: K, value: RailsOptions[K]) => {
      quiz.setUserOptions((prev) => ({ ...prev, [key]: value }));
    },
    [quiz]
  );

  // クイズモードでのトグル
  const handleQuizToggle = useCallback(
    (key: keyof RailsOptions) => {
      quiz.setUserOptions((prev) => ({
        ...prev,
        [key]: !prev[key],
      }));
    },
    [quiz]
  );

  // 現在のステップに応じたコンテンツをレンダリング
  const renderStepContent = (currentOptions: RailsOptions, isQuizMode: boolean) => {
    const handleChange = isQuizMode
      ? handleQuizOptionChange
      : <K extends keyof RailsOptions>(key: K, value: RailsOptions[K]) => setOption(key, value);
    const handleToggleSkip = isQuizMode ? handleQuizToggle : toggleSkip;

    switch (wizard.currentStep) {
      case 1:
        return (
          <AppNameStep
            value={currentOptions.appName}
            onChange={(value) => handleChange('appName', value)}
          />
        );
      case 2:
        if (isQuizMode) {
          // クイズモードではプリセットをスキップ
          return (
            <div className={styles.quizSkipStep}>
              <p>クイズモードではプリセットは使用しません。「次へ」を押してオプションを選択してください。</p>
            </div>
          );
        }
        return (
          <PresetStep
            value={selectedPreset}
            onChange={handlePresetChange}
          />
        );
      case 3:
        return (
          <DatabaseStep
            value={currentOptions.database}
            onChange={(value) => handleChange('database', value)}
          />
        );
      case 4:
        return (
          <JavaScriptStep
            value={currentOptions.javascript}
            onChange={(value) => handleChange('javascript', value)}
            isApiMode={currentOptions.api}
          />
        );
      case 5:
        return (
          <CSSStep
            value={currentOptions.css}
            onChange={(value) => handleChange('css', value)}
            isApiMode={currentOptions.api}
          />
        );
      case 6:
        return (
          <SkipStep
            options={currentOptions}
            onToggle={handleToggleSkip}
          />
        );
      case 7:
        return (
          <AdvancedStep
            template={currentOptions.template}
            devMode={currentOptions.devMode}
            apiMode={isQuizMode ? currentOptions.api : undefined}
            minimalMode={isQuizMode ? currentOptions.minimal : undefined}
            onTemplateChange={(value) => handleChange('template', value)}
            onDevModeChange={(value) => handleChange('devMode', value)}
            onApiModeChange={isQuizMode ? (value) => handleChange('api', value) : undefined}
            onMinimalModeChange={isQuizMode ? (value) => handleChange('minimal', value) : undefined}
          />
        );
      case 8:
        if (isQuizMode) {
          return (
            <div className={styles.quizSubmitStep}>
              <p>回答の準備ができたら「回答を確定」ボタンを押してください。</p>
              <Button variant="primary" size="lg" onClick={quiz.submitAnswer}>
                回答を確定
              </Button>
            </div>
          );
        }
        return <ConfirmStep options={currentOptions} />;
      default:
        return null;
    }
  };

  // クリエイターモード
  const renderCreatorMode = () => (
    <>
      <Wizard
        currentStep={wizard.currentStep}
        onNext={wizard.next}
        onPrev={wizard.prev}
        onGoTo={wizard.goTo}
        isFirst={wizard.isFirst}
        isLast={wizard.isLast}
      >
        {renderStepContent(options, false)}
      </Wizard>

      {wizard.currentStep < 8 && <CommandPreview options={options} />}
    </>
  );

  // クイズモード
  const renderQuizMode = () => {
    if (quiz.quizState === 'selecting') {
      return (
        <QuizSelection
          onSelectQuiz={quiz.startQuiz}
          onRandomQuiz={quiz.startRandomQuiz}
        />
      );
    }

    if (quiz.quizState === 'result' && quiz.result) {
      return (
        <QuizResult
          result={quiz.result}
          onRetry={quiz.retryQuiz}
          onNext={quiz.nextQuiz}
          onBack={quiz.backToSelection}
        />
      );
    }

    // 回答中
    return (
      <>
        {quiz.currentQuiz && (
          <QuizQuestion
            quiz={quiz.currentQuiz}
            onBack={quiz.backToSelection}
          />
        )}

        <Wizard
          currentStep={wizard.currentStep}
          onNext={wizard.next}
          onPrev={wizard.prev}
          onGoTo={wizard.goTo}
          isFirst={wizard.isFirst}
          isLast={wizard.isLast}
        >
          {renderStepContent(quiz.userOptions, true)}
        </Wizard>

        {wizard.currentStep < 8 && <CommandPreview options={quiz.userOptions} />}
      </>
    );
  };

  // モード切替時の処理
  const handleModeChange = (mode: AppMode) => {
    setAppMode(mode);
    wizard.goTo(1);
    if (mode === 'creator') {
      reset();
      setSelectedPreset('default');
    } else {
      quiz.backToSelection();
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Rails New Option Creator</h1>
        <p className={styles.subtitle}>
          Ruby on Rails 8.1 の rails new コマンドオプションをウィザード形式で選択
        </p>
        <div className={styles.modeSwitch}>
          <ModeSwitch mode={appMode} onChange={handleModeChange} />
        </div>
      </header>

      <main className={styles.main}>
        {appMode === 'creator' ? renderCreatorMode() : renderQuizMode()}
      </main>

      <footer className={styles.footer}>
        <p>
          Rails 8.1.1 対応 |{' '}
          <a
            href="https://guides.rubyonrails.org/command_line.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Rails ガイド
          </a>
        </p>
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className={styles.loading}>読み込み中...</div>}>
      <HomeContent />
    </Suspense>
  );
}
