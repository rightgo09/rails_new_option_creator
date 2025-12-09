import { Quiz } from '@/types/quiz';

export const QUIZZES: Quiz[] = [
  // Easy
  {
    id: 'api-basic',
    title: 'シンプルなAPIサーバー',
    description:
      'フロントエンドはReactで別途開発します。バックエンドのAPIサーバーをRailsで構築してください。データベースはデフォルトのままでOKです。',
    difficulty: 'easy',
    hints: ['APIモードを使います', 'フロントエンド関連は不要です'],
    answer: {
      api: true,
    },
  },
  {
    id: 'postgresql-basic',
    title: 'PostgreSQLを使ったWebアプリ',
    description:
      'Herokuにデプロイ予定のWebアプリケーションです。HerokuではPostgreSQLが標準なので、データベースをPostgreSQLに設定してください。それ以外はデフォルトでOKです。',
    difficulty: 'easy',
    hints: ['データベースの設定だけ変更します'],
    answer: {
      database: 'postgresql',
    },
  },
  {
    id: 'minimal-learning',
    title: 'Rails学習用の最小構成',
    description:
      'Railsを学習するために、余計な機能を省いた最小構成のアプリを作りたいです。',
    difficulty: 'easy',
    hints: ['最小構成用のオプションがあります'],
    answer: {
      minimal: true,
    },
  },

  // Medium
  {
    id: 'modern-fullstack',
    title: 'モダンなフルスタックアプリ',
    description:
      '本番環境を見据えたモダンな構成のアプリを作ります。データベースはPostgreSQL、JavaScriptはesbuildでバンドル、CSSはTailwindを使用します。',
    difficulty: 'medium',
    hints: [
      'データベース、JavaScript、CSSそれぞれ設定が必要です',
      'esbuildは高速なバンドラーです',
    ],
    answer: {
      database: 'postgresql',
      javascript: 'esbuild',
      css: 'tailwind',
    },
  },
  {
    id: 'api-postgresql',
    title: 'PostgreSQL APIサーバー',
    description:
      'Next.jsフロントエンドと連携するAPIサーバーを構築します。データベースはPostgreSQLを使用し、APIモードで作成してください。',
    difficulty: 'medium',
    hints: ['APIモードとデータベース設定の組み合わせ'],
    answer: {
      api: true,
      database: 'postgresql',
    },
  },
  {
    id: 'no-test-rspec',
    title: 'RSpec使用予定のアプリ',
    description:
      'テストフレームワークにRSpecを使う予定なので、デフォルトのMinitestは不要です。テスト関連ファイルをスキップしてください。データベースはPostgreSQLです。',
    difficulty: 'medium',
    hints: ['テストをスキップするオプションがあります'],
    answer: {
      database: 'postgresql',
      skipTest: true,
    },
  },
  {
    id: 'lightweight-app',
    title: '軽量ブログアプリ',
    description:
      'シンプルなブログアプリを作ります。メール機能、Action Cable（WebSocket）、Active Storage（ファイルアップロード）、Action Text（リッチテキスト）は使いません。',
    difficulty: 'medium',
    hints: ['不要な機能をスキップします', '4つの機能をスキップ'],
    answer: {
      skipActionMailer: true,
      skipActionCable: true,
      skipActiveStorage: true,
      skipActionText: true,
    },
  },

  // Hard
  {
    id: 'microservice',
    title: 'マイクロサービス用API',
    description:
      'マイクロサービスアーキテクチャの一部として動作するAPIサービスです。PostgreSQLを使用し、APIモードで作成。メール、ジョブキュー、WebSocketは不要。Dockerfileも自前で用意するのでスキップしてください。',
    difficulty: 'hard',
    hints: [
      'APIモード + PostgreSQL',
      '不要な機能を複数スキップ',
      'Dockerもスキップ',
    ],
    answer: {
      api: true,
      database: 'postgresql',
      skipActionMailer: true,
      skipActiveJob: true,
      skipActionCable: true,
      skipDocker: true,
    },
  },
  {
    id: 'enterprise-app',
    title: 'エンタープライズWebアプリ',
    description:
      '大規模なエンタープライズ向けWebアプリケーションです。PostgreSQL、esbuild、Bootstrapを使用。Hotwireは使わずReactを後から導入予定。RSpecを使うのでテストはスキップ。CIは独自で設定するのでスキップ。',
    difficulty: 'hard',
    hints: [
      'データベース、JS、CSSを設定',
      'Hotwire、テスト、CIをスキップ',
    ],
    answer: {
      database: 'postgresql',
      javascript: 'esbuild',
      css: 'bootstrap',
      skipHotwire: true,
      skipTest: true,
      skipCi: true,
    },
  },
  {
    id: 'static-site-generator',
    title: '静的サイトジェネレーター補助',
    description:
      'データベースを使わない静的サイト生成の補助ツールです。Active Recordは不要。メール、ジョブ、ストレージ、Action Cableも不要。最低限の構成で作成してください。',
    difficulty: 'hard',
    hints: [
      'データベースなしで作成',
      'バックエンド機能を複数スキップ',
    ],
    answer: {
      skipActiveRecord: true,
      skipActionMailer: true,
      skipActiveJob: true,
      skipActiveStorage: true,
      skipActionCable: true,
    },
  },
];

export function getQuizzesByDifficulty(difficulty: Quiz['difficulty']): Quiz[] {
  return QUIZZES.filter((q) => q.difficulty === difficulty);
}

export function getRandomQuiz(difficulty?: Quiz['difficulty']): Quiz {
  const quizzes = difficulty ? getQuizzesByDifficulty(difficulty) : QUIZZES;
  return quizzes[Math.floor(Math.random() * quizzes.length)];
}
