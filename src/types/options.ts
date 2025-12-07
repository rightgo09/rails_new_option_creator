// Rails new コマンドのオプション型定義

export interface RailsOptions {
  // アプリ名
  appName: string;

  // 選択オプション
  database: DatabaseType;
  javascript: JavaScriptType;
  css: CSSType;

  // アプリケーションタイプ
  api: boolean;
  minimal: boolean;

  // スキップオプション（Rails標準）
  skipActiveRecord: boolean;
  skipTest: boolean;
  skipSystemTest: boolean;
  skipJavascript: boolean;
  skipGit: boolean;
  skipAssetPipeline: boolean;
  skipActionMailer: boolean;
  skipActionMailbox: boolean;
  skipActionText: boolean;
  skipActionCable: boolean;
  skipActiveStorage: boolean;
  skipActiveJob: boolean;
  skipHotwire: boolean;
  skipJbuilder: boolean;
  skipBootsnap: boolean;
  skipDevGems: boolean;
  skipDocker: boolean;
  skipKeeps: boolean;
  skipBundle: boolean;
  skipDecryptedDiffs: boolean;

  // Rails 8+ 新オプション
  skipThruster: boolean;
  skipKamal: boolean;
  skipRubocop: boolean;
  skipBrakeman: boolean;
  skipCi: boolean;
  skipSolid: boolean;
  skipBundlerAudit: boolean;

  // その他
  template: string;
  devMode: DevModeType;
}

export type DatabaseType =
  | 'sqlite3'
  | 'postgresql'
  | 'mysql'
  | 'trilogy'
  | 'mariadb-mysql'
  | 'mariadb-trilogy'
  | 'oracle'
  | 'sqlserver'
  | 'jdbcmysql'
  | 'jdbcsqlite3'
  | 'jdbcpostgresql'
  | 'jdbc'
  | 'none';

export type JavaScriptType =
  | 'importmap'
  | 'bun'
  | 'webpack'
  | 'esbuild'
  | 'rollup';

export type CSSType =
  | 'tailwind'
  | 'bootstrap'
  | 'bulma'
  | 'postcss'
  | 'sass'
  | 'none';

export type DevModeType = 'stable' | 'dev' | 'edge' | 'main';

// オプション定義用の型
export interface OptionDefinition<T extends string = string> {
  value: T;
  label: string;
  description: string;
  flag: string;
  isDefault?: boolean;
}

export interface SkipOptionDefinition {
  key: keyof RailsOptions;
  label: string;
  shortFlag?: string;
  flag: string;
  description: string;
  category: SkipOptionCategory;
  isRails8?: boolean;
}

export type SkipOptionCategory =
  | 'backend'
  | 'frontend'
  | 'testing'
  | 'devtools'
  | 'deployment'
  | 'other';

// プリセット型
export interface Preset {
  id: string;
  name: string;
  description: string;
  options: Partial<RailsOptions>;
}

// 初期オプション
export const initialOptions: RailsOptions = {
  appName: 'myapp',
  database: 'sqlite3',
  javascript: 'importmap',
  css: 'tailwind',
  api: false,
  minimal: false,
  skipActiveRecord: false,
  skipTest: false,
  skipSystemTest: false,
  skipJavascript: false,
  skipGit: false,
  skipAssetPipeline: false,
  skipActionMailer: false,
  skipActionMailbox: false,
  skipActionText: false,
  skipActionCable: false,
  skipActiveStorage: false,
  skipActiveJob: false,
  skipHotwire: false,
  skipJbuilder: false,
  skipBootsnap: false,
  skipDevGems: false,
  skipDocker: false,
  skipKeeps: false,
  skipBundle: false,
  skipDecryptedDiffs: false,
  skipThruster: false,
  skipKamal: false,
  skipRubocop: false,
  skipBrakeman: false,
  skipCi: false,
  skipSolid: false,
  skipBundlerAudit: false,
  template: '',
  devMode: 'stable',
};
