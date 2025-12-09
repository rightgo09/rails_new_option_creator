'use client';

import styles from './ModeSwitch.module.css';

export type AppMode = 'creator' | 'quiz';

interface ModeSwitchProps {
  mode: AppMode;
  onChange: (mode: AppMode) => void;
}

export function ModeSwitch({ mode, onChange }: ModeSwitchProps) {
  return (
    <div className={styles.switch}>
      <button
        className={`${styles.option} ${mode === 'creator' ? styles.active : ''}`}
        onClick={() => onChange('creator')}
      >
        コマンド作成
      </button>
      <button
        className={`${styles.option} ${mode === 'quiz' ? styles.active : ''}`}
        onClick={() => onChange('quiz')}
      >
        クイズ
      </button>
    </div>
  );
}
