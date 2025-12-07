'use client';

import { TextInput } from '@/components/ui';
import styles from './OptionGroups.module.css';

interface AppNameStepProps {
  value: string;
  onChange: (value: string) => void;
}

export function AppNameStep({ value, onChange }: AppNameStepProps) {
  const isValid = /^[a-z][a-z0-9_]*$/.test(value);
  const error = value && !isValid
    ? 'アプリ名は小文字で始まり、小文字・数字・アンダースコアのみ使用可能です'
    : '';

  return (
    <div className={styles.step}>
      <p className={styles.description}>
        作成するRailsアプリケーションの名前を入力してください。
        この名前はディレクトリ名やモジュール名として使用されます。
      </p>

      <div className={styles.inputWrapper}>
        <TextInput
          id="appName"
          label="アプリケーション名"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="myapp"
          hint="例: myapp, blog_app, api_server"
          error={error}
        />
      </div>

      <div className={styles.preview}>
        <span className={styles.previewLabel}>プレビュー:</span>
        <code className={styles.previewCode}>rails new {value || 'myapp'}</code>
      </div>
    </div>
  );
}
