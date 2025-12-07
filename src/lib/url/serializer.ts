import { RailsOptions, initialOptions, DatabaseType, JavaScriptType, CSSType } from '@/types/options';

// 短縮マッピング
const DB_SHORT_MAP: Record<DatabaseType, string> = {
  sqlite3: 'sqlite',
  postgresql: 'pg',
  mysql: 'mysql',
  trilogy: 'trilogy',
  'mariadb-mysql': 'maria-m',
  'mariadb-trilogy': 'maria-t',
  oracle: 'oracle',
  sqlserver: 'mssql',
  jdbcmysql: 'jdbc-m',
  jdbcsqlite3: 'jdbc-s',
  jdbcpostgresql: 'jdbc-p',
  jdbc: 'jdbc',
  none: 'none',
};

const JS_SHORT_MAP: Record<JavaScriptType, string> = {
  importmap: 'im',
  bun: 'bun',
  webpack: 'wp',
  esbuild: 'es',
  rollup: 'ru',
};

const CSS_SHORT_MAP: Record<CSSType, string> = {
  tailwind: 'tw',
  bootstrap: 'bs',
  bulma: 'bu',
  postcss: 'pc',
  sass: 'sass',
  none: 'none',
};

// スキップオプションの短縮キー
const SKIP_SHORT_MAP: Record<string, string> = {
  skipActiveRecord: 'ar',
  skipTest: 'test',
  skipSystemTest: 'stest',
  skipJavascript: 'js',
  skipGit: 'git',
  skipAssetPipeline: 'asset',
  skipActionMailer: 'mailer',
  skipActionMailbox: 'mailbox',
  skipActionText: 'text',
  skipActionCable: 'cable',
  skipActiveStorage: 'storage',
  skipActiveJob: 'job',
  skipHotwire: 'hotwire',
  skipJbuilder: 'jbuilder',
  skipBootsnap: 'bootsnap',
  skipDevGems: 'devgems',
  skipDocker: 'docker',
  skipKeeps: 'keeps',
  skipBundle: 'bundle',
  skipDecryptedDiffs: 'diffs',
  skipThruster: 'thruster',
  skipKamal: 'kamal',
  skipRubocop: 'rubocop',
  skipBrakeman: 'brakeman',
  skipCi: 'ci',
  skipSolid: 'solid',
  skipBundlerAudit: 'audit',
};

/**
 * RailsOptionsをURLパラメータにシリアライズ
 */
export function serializeOptions(options: RailsOptions): URLSearchParams {
  const params = new URLSearchParams();

  // アプリ名（デフォルト以外）
  if (options.appName !== initialOptions.appName) {
    params.set('name', options.appName);
  }

  // データベース（デフォルト以外）
  if (options.database !== initialOptions.database) {
    params.set('db', DB_SHORT_MAP[options.database]);
  }

  // JavaScript（デフォルト以外）
  if (options.javascript !== initialOptions.javascript) {
    params.set('js', JS_SHORT_MAP[options.javascript]);
  }

  // CSS（デフォルト以外）
  if (options.css !== initialOptions.css) {
    params.set('css', CSS_SHORT_MAP[options.css]);
  }

  // APIモード
  if (options.api) {
    params.set('api', '1');
  }

  // 最小モード
  if (options.minimal) {
    params.set('min', '1');
  }

  // スキップオプション（カンマ区切り）
  const skips: string[] = [];
  for (const [key, shortKey] of Object.entries(SKIP_SHORT_MAP)) {
    if (options[key as keyof RailsOptions] === true) {
      skips.push(shortKey);
    }
  }
  if (skips.length > 0) {
    params.set('skip', skips.join(','));
  }

  // テンプレート
  if (options.template) {
    params.set('tpl', options.template);
  }

  // 開発モード
  if (options.devMode !== 'stable') {
    params.set('mode', options.devMode);
  }

  return params;
}

/**
 * URLパラメータをRailsOptionsにデシリアライズ
 */
export function deserializeOptions(params: URLSearchParams): Partial<RailsOptions> {
  const options: Partial<RailsOptions> = {};

  // アプリ名
  const name = params.get('name');
  if (name) {
    options.appName = name;
  }

  // データベース
  const db = params.get('db');
  if (db) {
    const dbValue = Object.entries(DB_SHORT_MAP).find(([, v]) => v === db)?.[0] as DatabaseType | undefined;
    if (dbValue) {
      options.database = dbValue;
    }
  }

  // JavaScript
  const js = params.get('js');
  if (js) {
    const jsValue = Object.entries(JS_SHORT_MAP).find(([, v]) => v === js)?.[0] as JavaScriptType | undefined;
    if (jsValue) {
      options.javascript = jsValue;
    }
  }

  // CSS
  const css = params.get('css');
  if (css) {
    const cssValue = Object.entries(CSS_SHORT_MAP).find(([, v]) => v === css)?.[0] as CSSType | undefined;
    if (cssValue) {
      options.css = cssValue;
    }
  }

  // APIモード
  if (params.get('api') === '1') {
    options.api = true;
  }

  // 最小モード
  if (params.get('min') === '1') {
    options.minimal = true;
  }

  // スキップオプション
  const skipParam = params.get('skip');
  if (skipParam) {
    const skips = skipParam.split(',');
    for (const skip of skips) {
      const key = Object.entries(SKIP_SHORT_MAP).find(([, v]) => v === skip)?.[0];
      if (key) {
        (options as Record<string, boolean>)[key] = true;
      }
    }
  }

  // テンプレート
  const tpl = params.get('tpl');
  if (tpl) {
    options.template = tpl;
  }

  // 開発モード
  const mode = params.get('mode');
  if (mode && ['dev', 'edge', 'main'].includes(mode)) {
    options.devMode = mode as 'dev' | 'edge' | 'main';
  }

  return options;
}

/**
 * 共有用URLを生成
 */
export function generateShareUrl(options: RailsOptions, baseUrl?: string): string {
  const params = serializeOptions(options);
  const base = baseUrl || (typeof window !== 'undefined' ? window.location.origin : '');
  const queryString = params.toString();

  return queryString ? `${base}?${queryString}` : base;
}
