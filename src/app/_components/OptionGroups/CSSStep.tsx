'use client';

import { RadioGroup } from '@/components/ui';
import { CSS_OPTIONS } from '@/lib/options';
import { CSSType } from '@/types/options';
import styles from './OptionGroups.module.css';

interface CSSStepProps {
  value: CSSType;
  onChange: (value: CSSType) => void;
  isApiMode: boolean;
}

export function CSSStep({ value, onChange, isApiMode }: CSSStepProps) {
  if (isApiMode) {
    return (
      <div className={styles.step}>
        <div className={styles.notice}>
          <p>
            <strong>APIモードが選択されています</strong>
          </p>
          <p>
            APIモードではCSSの設定は不要です。
            フロントエンドは別途構築してください。
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.step}>
      <p className={styles.description}>
        CSSフレームワークを選択してください。
        Rails 8 では Tailwind CSS がデフォルトです。
      </p>

      <RadioGroup
        name="css"
        options={CSS_OPTIONS}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
