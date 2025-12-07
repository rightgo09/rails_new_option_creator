import { RailsOptions, initialOptions } from '@/types/options';
import { SKIP_OPTIONS } from '@/lib/options';

/**
 * RailsOptionsからrails newコマンドを生成する
 */
export function generateCommand(options: RailsOptions): string {
  const parts: string[] = ['rails new', options.appName];

  // アプリケーションタイプ（先頭に配置）
  if (options.api) {
    parts.push('--api');
  }
  if (options.minimal) {
    parts.push('--minimal');
  }

  // データベース（デフォルト以外の場合）
  if (options.database !== initialOptions.database) {
    parts.push(`--database=${options.database}`);
  }

  // JavaScript（APIモード以外、かつデフォルト以外の場合）
  if (!options.api && options.javascript !== initialOptions.javascript) {
    parts.push(`--javascript=${options.javascript}`);
  }

  // CSS（APIモード以外、かつデフォルト以外の場合、かつnone以外）
  if (!options.api && options.css !== initialOptions.css && options.css !== 'none') {
    parts.push(`--css=${options.css}`);
  }

  // スキップオプション
  const skipFlags = getSkipFlags(options);
  parts.push(...skipFlags);

  // テンプレート
  if (options.template) {
    parts.push(`--template=${options.template}`);
  }

  // 開発モード
  if (options.devMode !== 'stable') {
    switch (options.devMode) {
      case 'dev':
        parts.push('--dev');
        break;
      case 'edge':
        parts.push('--edge');
        break;
      case 'main':
        parts.push('--main');
        break;
    }
  }

  return parts.join(' ');
}

/**
 * 有効なスキップオプションのフラグを取得
 */
function getSkipFlags(options: RailsOptions): string[] {
  const flags: string[] = [];

  for (const skipOption of SKIP_OPTIONS) {
    const key = skipOption.key as keyof RailsOptions;
    if (options[key] === true) {
      // ショートフラグがある場合はショートフラグを使用
      flags.push(skipOption.shortFlag || skipOption.flag);
    }
  }

  // アルファベット順にソート
  return flags.sort();
}

/**
 * コマンドを複数行形式でフォーマット（バックスラッシュ継続）
 */
export function formatCommandMultiline(options: RailsOptions): string {
  const parts: string[] = [];

  // ベースコマンド
  parts.push(`rails new ${options.appName}`);

  // アプリケーションタイプ
  if (options.api) {
    parts.push('  --api');
  }
  if (options.minimal) {
    parts.push('  --minimal');
  }

  // データベース
  if (options.database !== initialOptions.database) {
    parts.push(`  --database=${options.database}`);
  }

  // JavaScript
  if (!options.api && options.javascript !== initialOptions.javascript) {
    parts.push(`  --javascript=${options.javascript}`);
  }

  // CSS
  if (!options.api && options.css !== initialOptions.css && options.css !== 'none') {
    parts.push(`  --css=${options.css}`);
  }

  // スキップオプション
  const skipFlags = getSkipFlags(options);
  for (const flag of skipFlags) {
    parts.push(`  ${flag}`);
  }

  // テンプレート
  if (options.template) {
    parts.push(`  --template=${options.template}`);
  }

  // 開発モード
  if (options.devMode !== 'stable') {
    switch (options.devMode) {
      case 'dev':
        parts.push('  --dev');
        break;
      case 'edge':
        parts.push('  --edge');
        break;
      case 'main':
        parts.push('  --main');
        break;
    }
  }

  // バックスラッシュで連結（最後の行以外）
  if (parts.length === 1) {
    return parts[0];
  }

  return parts
    .map((part, index) => (index < parts.length - 1 ? `${part} \\` : part))
    .join('\n');
}

/**
 * オプションがデフォルトと異なるかチェック
 */
export function hasCustomOptions(options: RailsOptions): boolean {
  // アプリ名以外のオプションを比較
  const keys = Object.keys(initialOptions) as (keyof RailsOptions)[];

  for (const key of keys) {
    if (key === 'appName') continue;
    if (options[key] !== initialOptions[key]) {
      return true;
    }
  }

  return false;
}

/**
 * 変更されたオプションの数を取得
 */
export function getChangedOptionsCount(options: RailsOptions): number {
  const keys = Object.keys(initialOptions) as (keyof RailsOptions)[];
  let count = 0;

  for (const key of keys) {
    if (key === 'appName') continue;
    if (options[key] !== initialOptions[key]) {
      count++;
    }
  }

  return count;
}
