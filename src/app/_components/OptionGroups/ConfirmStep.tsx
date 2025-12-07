'use client';

import { Button } from '@/components/ui';
import { RailsOptions } from '@/types/options';
import { formatCommandMultiline } from '@/lib/command/generator';
import { generateShareUrl } from '@/lib/url/serializer';
import { SKIP_OPTIONS } from '@/lib/options';
import { useClipboard } from '@/hooks/useClipboard';
import styles from './OptionGroups.module.css';

interface ConfirmStepProps {
  options: RailsOptions;
}

export function ConfirmStep({ options }: ConfirmStepProps) {
  const { copied, copy } = useClipboard();
  const command = formatCommandMultiline(options);

  const handleCopyCommand = () => {
    copy(command.replace(/ \\\n/g, ' '));
  };

  const handleCopyShareUrl = () => {
    const url = generateShareUrl(options);
    copy(url);
  };

  // スキップされているオプションを取得
  const skippedOptions = SKIP_OPTIONS.filter(
    (opt) => options[opt.key as keyof RailsOptions] === true
  );

  return (
    <div className={styles.confirmStep}>
      <p className={styles.description}>
        設定が完了しました。以下のコマンドをコピーして実行してください。
      </p>

      <div className={styles.commandSection}>
        <span className={styles.commandLabel}>生成されたコマンド</span>
        <div className={styles.commandBox}>
          <code className={styles.command}>{command}</code>
          <div className={styles.commandActions}>
            <Button variant="primary" size="sm" onClick={handleCopyCommand}>
              {copied ? 'コピーしました!' : 'コマンドをコピー'}
            </Button>
            <Button variant="secondary" size="sm" onClick={handleCopyShareUrl}>
              共有URLをコピー
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.summarySection}>
        <h3 className={styles.summaryTitle}>設定サマリー</h3>
        <div className={styles.summaryList}>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>アプリ名:</span>
            <span className={styles.summaryValue}>{options.appName}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>データベース:</span>
            <span className={styles.summaryValue}>{options.database}</span>
          </div>
          {!options.api && (
            <>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>JavaScript:</span>
                <span className={styles.summaryValue}>{options.javascript}</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>CSS:</span>
                <span className={styles.summaryValue}>{options.css}</span>
              </div>
            </>
          )}
          {options.api && (
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>モード:</span>
              <span className={styles.summaryValue}>API</span>
            </div>
          )}
          {options.minimal && (
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>モード:</span>
              <span className={styles.summaryValue}>最小構成</span>
            </div>
          )}
        </div>

        {skippedOptions.length > 0 && (
          <div>
            <span className={styles.summaryLabel}>スキップ:</span>
            <div className={styles.skippedList}>
              {skippedOptions.map((opt) => (
                <span key={opt.key} className={styles.skippedBadge}>
                  {opt.label}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
