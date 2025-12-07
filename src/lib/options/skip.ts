import { SkipOptionDefinition } from '@/types/options';

export const SKIP_OPTIONS: SkipOptionDefinition[] = [
  // Backend
  {
    key: 'skipActiveRecord',
    label: 'Active Record',
    shortFlag: '-O',
    flag: '--skip-active-record',
    description: 'ORMを除外。データベースを使わないアプリ向け。',
    category: 'backend',
  },
  {
    key: 'skipActiveStorage',
    label: 'Active Storage',
    flag: '--skip-active-storage',
    description: 'ファイルアップロード機能を除外。',
    category: 'backend',
  },
  {
    key: 'skipActiveJob',
    label: 'Active Job',
    flag: '--skip-active-job',
    description: 'バックグラウンドジョブ機能を除外。',
    category: 'backend',
  },
  {
    key: 'skipActionMailer',
    label: 'Action Mailer',
    shortFlag: '-M',
    flag: '--skip-action-mailer',
    description: 'メール送信機能を除外。',
    category: 'backend',
  },
  {
    key: 'skipActionMailbox',
    label: 'Action Mailbox',
    flag: '--skip-action-mailbox',
    description: 'メール受信処理機能を除外。',
    category: 'backend',
  },
  {
    key: 'skipActionText',
    label: 'Action Text',
    flag: '--skip-action-text',
    description: 'リッチテキストエディタ（Trix）を除外。',
    category: 'backend',
  },
  {
    key: 'skipActionCable',
    label: 'Action Cable',
    flag: '--skip-action-cable',
    description: 'WebSocket機能を除外。リアルタイム通信が不要な場合。',
    category: 'backend',
  },
  {
    key: 'skipSolid',
    label: 'Solid (Cache/Queue/Cable)',
    flag: '--skip-solid',
    description: 'Solid Cache, Solid Queue, Solid Cableを除外。Rails 8.1の新機能。',
    category: 'backend',
    isRails8: true,
  },

  // Frontend
  {
    key: 'skipJavascript',
    label: 'JavaScript',
    shortFlag: '-J',
    flag: '--skip-javascript',
    description: 'JavaScript関連ファイルを除外。APIのみの場合。',
    category: 'frontend',
  },
  {
    key: 'skipAssetPipeline',
    label: 'Asset Pipeline',
    shortFlag: '-A',
    flag: '--skip-asset-pipeline',
    description: 'アセットパイプライン（Sprockets）を除外。',
    category: 'frontend',
  },
  {
    key: 'skipHotwire',
    label: 'Hotwire',
    flag: '--skip-hotwire',
    description: 'Turbo + Stimulusを除外。SPAフレームワーク使用時。',
    category: 'frontend',
  },
  {
    key: 'skipJbuilder',
    label: 'Jbuilder',
    flag: '--skip-jbuilder',
    description: 'JSON生成DSLを除外。素のRubyでJSON生成する場合。',
    category: 'frontend',
  },

  // Testing
  {
    key: 'skipTest',
    label: 'Test',
    shortFlag: '-T',
    flag: '--skip-test',
    description: 'テストファイルを除外。RSpecなど別のテストフレームワーク使用時。',
    category: 'testing',
  },
  {
    key: 'skipSystemTest',
    label: 'System Test',
    flag: '--skip-system-test',
    description: 'システムテスト（Capybara）を除外。',
    category: 'testing',
  },

  // DevTools
  {
    key: 'skipBootsnap',
    label: 'Bootsnap',
    flag: '--skip-bootsnap',
    description: '起動高速化gemを除外。Dockerでは不要な場合も。',
    category: 'devtools',
  },
  {
    key: 'skipDevGems',
    label: 'Dev Gems',
    flag: '--skip-dev-gems',
    description: '開発用gem（web-console等）を除外。',
    category: 'devtools',
  },
  {
    key: 'skipRubocop',
    label: 'RuboCop',
    flag: '--skip-rubocop',
    description: 'Rubyリンターを除外。別のリンター使用時。',
    category: 'devtools',
    isRails8: true,
  },
  {
    key: 'skipBrakeman',
    label: 'Brakeman',
    flag: '--skip-brakeman',
    description: 'セキュリティスキャナーを除外。',
    category: 'devtools',
    isRails8: true,
  },
  {
    key: 'skipBundlerAudit',
    label: 'Bundler Audit',
    flag: '--skip-bundler-audit',
    description: 'gem脆弱性チェックを除外。',
    category: 'devtools',
    isRails8: true,
  },

  // Deployment
  {
    key: 'skipDocker',
    label: 'Docker',
    flag: '--skip-docker',
    description: 'Dockerfileと.dockerignoreを除外。',
    category: 'deployment',
  },
  {
    key: 'skipKamal',
    label: 'Kamal',
    flag: '--skip-kamal',
    description: 'デプロイツールKamalの設定を除外。',
    category: 'deployment',
    isRails8: true,
  },
  {
    key: 'skipThruster',
    label: 'Thruster',
    flag: '--skip-thruster',
    description: 'HTTP/2プロキシを除外。',
    category: 'deployment',
    isRails8: true,
  },
  {
    key: 'skipCi',
    label: 'CI',
    flag: '--skip-ci',
    description: 'GitHub Actions CI設定を除外。',
    category: 'deployment',
    isRails8: true,
  },

  // Other
  {
    key: 'skipGit',
    label: 'Git',
    shortFlag: '-G',
    flag: '--skip-git',
    description: 'Gitリポジトリの初期化をスキップ。',
    category: 'other',
  },
  {
    key: 'skipKeeps',
    label: '.keep files',
    flag: '--skip-keeps',
    description: '空ディレクトリ用の.keepファイルを除外。',
    category: 'other',
  },
  {
    key: 'skipBundle',
    label: 'Bundle Install',
    shortFlag: '-B',
    flag: '--skip-bundle',
    description: 'bundle installを実行しない。後で手動実行。',
    category: 'other',
  },
  {
    key: 'skipDecryptedDiffs',
    label: 'Decrypted Diffs',
    flag: '--skip-decrypted-diffs',
    description: '暗号化ファイルの復号diff設定を除外。',
    category: 'other',
  },
];

export const SKIP_CATEGORIES = {
  backend: {
    label: 'バックエンド',
    description: 'データベース、メール、ジョブなど',
  },
  frontend: {
    label: 'フロントエンド',
    description: 'JavaScript、CSS、アセット関連',
  },
  testing: {
    label: 'テスト',
    description: 'テストフレームワーク関連',
  },
  devtools: {
    label: '開発ツール',
    description: 'リンター、セキュリティスキャナーなど',
  },
  deployment: {
    label: 'デプロイ',
    description: 'Docker、CI/CD関連',
  },
  other: {
    label: 'その他',
    description: 'Git、バンドルなど',
  },
} as const;
