import { OptionDefinition, JavaScriptType } from '@/types/options';

export const JAVASCRIPT_OPTIONS: OptionDefinition<JavaScriptType>[] = [
  {
    value: 'importmap',
    label: 'Import Maps',
    description: 'デフォルト。ビルド不要でESモジュールを直接使用。シンプルで高速。',
    flag: '--javascript=importmap',
    isDefault: true,
  },
  {
    value: 'esbuild',
    label: 'esbuild',
    description: '超高速なJavaScriptバンドラー。npmパッケージを使いたい場合に最適。',
    flag: '--javascript=esbuild',
  },
  {
    value: 'bun',
    label: 'Bun',
    description: '高速なJavaScriptランタイム兼バンドラー。Node.js互換。',
    flag: '--javascript=bun',
  },
  {
    value: 'webpack',
    label: 'Webpack',
    description: '成熟したバンドラー。複雑な設定が可能。大規模プロジェクト向け。',
    flag: '--javascript=webpack',
  },
  {
    value: 'rollup',
    label: 'Rollup',
    description: 'ライブラリ向けバンドラー。Tree-shakingに優れる。',
    flag: '--javascript=rollup',
  },
];
