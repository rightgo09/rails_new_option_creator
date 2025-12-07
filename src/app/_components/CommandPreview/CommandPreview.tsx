'use client';

import { RailsOptions } from '@/types/options';
import { generateCommand, getChangedOptionsCount } from '@/lib/command/generator';
import { useClipboard } from '@/hooks/useClipboard';
import styles from './CommandPreview.module.css';

interface CommandPreviewProps {
  options: RailsOptions;
}

export function CommandPreview({ options }: CommandPreviewProps) {
  const { copied, copy } = useClipboard();
  const command = generateCommand(options);
  const changedCount = getChangedOptionsCount(options);

  const handleCopy = () => {
    copy(command);
  };

  return (
    <div className={styles.preview}>
      <div className={styles.header}>
        <span className={styles.title}>コマンドプレビュー</span>
        {changedCount > 0 && (
          <span className={styles.badge}>{changedCount} 変更</span>
        )}
      </div>
      <div className={styles.commandWrapper}>
        <code className={styles.command}>{command}</code>
        <button
          className={styles.copyButton}
          onClick={handleCopy}
          title="コピー"
        >
          {copied ? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.5 4.5L6 12L2.5 8.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="5"
                y="5"
                width="8"
                height="8"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M3 11V3C3 2.44772 3.44772 2 4 2H11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
