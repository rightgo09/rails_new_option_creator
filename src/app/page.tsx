'use client';

import { Suspense, useCallback, useState } from 'react';
import { useRailsOptions } from '@/hooks/useRailsOptions';
import { useWizard } from '@/hooks/useWizard';
import { useUrlSync } from '@/hooks/useUrlSync';
import { Wizard } from './_components/Wizard';
import { CommandPreview } from './_components/CommandPreview';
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
import { RailsOptions } from '@/types/options';
import styles from './page.module.css';

function HomeContent() {
  const { options, setOption, applyPreset, toggleSkip, setAll } = useRailsOptions();
  const wizard = useWizard();
  const [selectedPreset, setSelectedPreset] = useState('default');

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

  // URL同期
  useUrlSync(options, { onOptionsFromUrl: handleOptionsFromUrl });

  // プリセット変更ハンドラ
  const handlePresetChange = (presetId: string) => {
    setSelectedPreset(presetId);
    applyPreset(presetId);
  };

  // 現在のステップに応じたコンテンツをレンダリング
  const renderStepContent = () => {
    switch (wizard.currentStep) {
      case 1:
        return (
          <AppNameStep
            value={options.appName}
            onChange={(value) => setOption('appName', value)}
          />
        );
      case 2:
        return (
          <PresetStep
            value={selectedPreset}
            onChange={handlePresetChange}
          />
        );
      case 3:
        return (
          <DatabaseStep
            value={options.database}
            onChange={(value) => setOption('database', value)}
          />
        );
      case 4:
        return (
          <JavaScriptStep
            value={options.javascript}
            onChange={(value) => setOption('javascript', value)}
            isApiMode={options.api}
          />
        );
      case 5:
        return (
          <CSSStep
            value={options.css}
            onChange={(value) => setOption('css', value)}
            isApiMode={options.api}
          />
        );
      case 6:
        return (
          <SkipStep
            options={options}
            onToggle={toggleSkip}
          />
        );
      case 7:
        return (
          <AdvancedStep
            template={options.template}
            devMode={options.devMode}
            onTemplateChange={(value) => setOption('template', value)}
            onDevModeChange={(value) => setOption('devMode', value)}
          />
        );
      case 8:
        return <ConfirmStep options={options} />;
      default:
        return null;
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Rails New Option Creator</h1>
        <p className={styles.subtitle}>
          Ruby on Rails 8.1 の rails new コマンドオプションをウィザード形式で選択
        </p>
      </header>

      <main className={styles.main}>
        <Wizard
          currentStep={wizard.currentStep}
          onNext={wizard.next}
          onPrev={wizard.prev}
          onGoTo={wizard.goTo}
          isFirst={wizard.isFirst}
          isLast={wizard.isLast}
        >
          {renderStepContent()}
        </Wizard>

        {wizard.currentStep < 8 && <CommandPreview options={options} />}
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
