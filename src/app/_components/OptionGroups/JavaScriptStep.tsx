'use client';

import { RadioGroup } from '@/components/ui';
import { JAVASCRIPT_OPTIONS } from '@/lib/options';
import { JavaScriptType } from '@/types/options';
import styles from './OptionGroups.module.css';

interface JavaScriptStepProps {
  value: JavaScriptType;
  onChange: (value: JavaScriptType) => void;
  isApiMode: boolean;
}

export function JavaScriptStep({ value, onChange, isApiMode }: JavaScriptStepProps) {
  if (isApiMode) {
    return (
      <div className={styles.step}>
        <div className={styles.notice}>
          <p>
            <strong>APIモードが選択されています</strong>
          </p>
          <p>
            APIモードではJavaScriptの設定は不要です。
            フロントエンドは別途構築してください。
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.step}>
      <p className={styles.description}>
        JavaScriptの管理方法を選択してください。
        シンプルなアプリには Import Maps、npm パッケージを使う場合は esbuild が推奨です。
      </p>

      <RadioGroup
        name="javascript"
        options={JAVASCRIPT_OPTIONS}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
