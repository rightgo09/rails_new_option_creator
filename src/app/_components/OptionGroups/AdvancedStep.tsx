'use client';

import { TextInput, RadioGroup, Checkbox } from '@/components/ui';
import { DevModeType } from '@/types/options';
import styles from './OptionGroups.module.css';

interface AdvancedStepProps {
  template: string;
  devMode: DevModeType;
  apiMode?: boolean;
  minimalMode?: boolean;
  onTemplateChange: (value: string) => void;
  onDevModeChange: (value: DevModeType) => void;
  onApiModeChange?: (value: boolean) => void;
  onMinimalModeChange?: (value: boolean) => void;
}

const DEV_MODE_OPTIONS = [
  {
    value: 'stable' as DevModeType,
    label: '安定版',
    description: 'リリース済みの安定バージョンを使用（推奨）',
    isDefault: true,
  },
  {
    value: 'edge' as DevModeType,
    label: 'Edge',
    description: 'Rails 8-0-stable ブランチを使用',
  },
  {
    value: 'main' as DevModeType,
    label: 'Main',
    description: 'Rails main ブランチを使用（最新の開発版）',
  },
  {
    value: 'dev' as DevModeType,
    label: 'Dev',
    description: 'ローカルの Rails チェックアウトを使用',
  },
];

export function AdvancedStep({
  template,
  devMode,
  apiMode,
  minimalMode,
  onTemplateChange,
  onDevModeChange,
  onApiModeChange,
  onMinimalModeChange,
}: AdvancedStepProps) {
  return (
    <div className={styles.step}>
      <p className={styles.description}>
        詳細な設定を行えます。通常は変更する必要はありません。
      </p>

      {onApiModeChange && onMinimalModeChange && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>アプリケーションタイプ</h3>
          <p className={styles.sectionDescription}>
            特殊なアプリケーション構成を選択できます。
          </p>
          <div className={styles.checkboxGroup}>
            <Checkbox
              id="apiMode"
              label="APIモード"
              description="API専用アプリ。View/Asset関連を除外し、軽量なAPIサーバーを構築します。"
              checked={apiMode || false}
              onChange={(checked) => onApiModeChange(checked)}
            />
            <Checkbox
              id="minimalMode"
              label="最小構成"
              description="最小限のRailsアプリ。不要なコンポーネントをすべて除外します。"
              checked={minimalMode || false}
              onChange={(checked) => onMinimalModeChange(checked)}
            />
          </div>
        </div>
      )}

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>アプリケーションテンプレート</h3>
        <p className={styles.sectionDescription}>
          カスタムテンプレートを使用してアプリを生成できます。
          URLまたはローカルファイルパスを指定できます。
        </p>
        <TextInput
          id="template"
          label="テンプレートURL/パス"
          value={template}
          onChange={(e) => onTemplateChange(e.target.value)}
          placeholder="https://example.com/template.rb"
          hint="空欄の場合はデフォルトのテンプレートを使用"
        />
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Rails バージョン</h3>
        <p className={styles.sectionDescription}>
          使用する Rails のバージョンを選択できます。
          通常は安定版を使用してください。
        </p>
        <RadioGroup
          name="devMode"
          options={DEV_MODE_OPTIONS}
          value={devMode}
          onChange={onDevModeChange}
        />
      </div>
    </div>
  );
}
