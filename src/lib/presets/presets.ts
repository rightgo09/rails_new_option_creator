import { Preset } from '@/types/options';

export const PRESETS: Preset[] = [
  {
    id: 'default',
    name: 'デフォルト',
    description: 'Rails標準構成。フルスタックWebアプリケーション向け。',
    options: {},
  },
  {
    id: 'api',
    name: 'API専用',
    description: 'API-onlyモード。フロントエンドは別途構築（React, Vue等）。',
    options: {
      api: true,
    },
  },
  {
    id: 'minimal',
    name: '最小構成',
    description: '必要最低限のgem構成。学習用やマイクロサービス向け。',
    options: {
      minimal: true,
    },
  },
  {
    id: 'modern',
    name: 'モダン構成',
    description: 'PostgreSQL + esbuild + Tailwind。本番環境向け推奨構成。',
    options: {
      database: 'postgresql',
      javascript: 'esbuild',
      css: 'tailwind',
    },
  },
  {
    id: 'lightweight',
    name: '軽量構成',
    description: '不要な機能を除外した軽量アプリ。起動が速い。',
    options: {
      skipActionMailbox: true,
      skipActionText: true,
      skipActionCable: true,
      skipActiveStorage: true,
      skipHotwire: true,
      skipJbuilder: true,
    },
  },
  {
    id: 'custom',
    name: 'カスタム',
    description: '全てのオプションを自由に選択。',
    options: {},
  },
];
