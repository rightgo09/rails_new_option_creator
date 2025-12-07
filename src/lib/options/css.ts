import { OptionDefinition, CSSType } from '@/types/options';

export const CSS_OPTIONS: OptionDefinition<CSSType>[] = [
  {
    value: 'tailwind',
    label: 'Tailwind CSS',
    description: 'デフォルト。ユーティリティファーストのCSSフレームワーク。高いカスタマイズ性。',
    flag: '--css=tailwind',
    isDefault: true,
  },
  {
    value: 'bootstrap',
    label: 'Bootstrap',
    description: '人気のCSSフレームワーク。豊富なコンポーネント。',
    flag: '--css=bootstrap',
  },
  {
    value: 'bulma',
    label: 'Bulma',
    description: 'モダンなCSSフレームワーク。Flexboxベース。JSなし。',
    flag: '--css=bulma',
  },
  {
    value: 'postcss',
    label: 'PostCSS',
    description: 'CSSプロセッサ。プラグインで機能拡張可能。',
    flag: '--css=postcss',
  },
  {
    value: 'sass',
    label: 'Sass',
    description: 'CSSプリプロセッサ。変数、ネスト、ミックスインが使用可能。',
    flag: '--css=sass',
  },
  {
    value: 'none',
    label: 'なし',
    description: 'CSSフレームワークを使用しない。素のCSSのみ。',
    flag: '',
  },
];
