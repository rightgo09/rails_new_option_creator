import { Quiz, QuizResult } from '@/types/quiz';
import { RailsOptions, initialOptions } from '@/types/options';

/**
 * ユーザーの回答をクイズの正解と比較して結果を返す
 */
export function checkQuizAnswer(quiz: Quiz, userAnswer: RailsOptions): QuizResult {
  const correctFields: string[] = [];
  const incorrectFields: { field: string; expected: unknown; actual: unknown }[] = [];

  // 正解に含まれるフィールドをチェック
  for (const [key, expectedValue] of Object.entries(quiz.answer)) {
    const actualValue = userAnswer[key as keyof RailsOptions];

    if (actualValue === expectedValue) {
      correctFields.push(key);
    } else {
      incorrectFields.push({
        field: key,
        expected: expectedValue,
        actual: actualValue,
      });
    }
  }

  // 正解に含まれないが、ユーザーがデフォルトから変更したフィールドをチェック
  // （余計な変更がないか確認）
  for (const [key, value] of Object.entries(userAnswer)) {
    if (key === 'appName') continue; // アプリ名は無視

    const expectedValue = quiz.answer[key as keyof RailsOptions];
    const defaultValue = initialOptions[key as keyof RailsOptions];

    // 正解に含まれていないフィールドで、デフォルトから変更されている場合
    if (expectedValue === undefined && value !== defaultValue) {
      incorrectFields.push({
        field: key,
        expected: defaultValue,
        actual: value,
      });
    }
  }

  const isCorrect = incorrectFields.length === 0;

  return {
    quiz,
    userAnswer,
    isCorrect,
    correctFields,
    incorrectFields,
  };
}

/**
 * フィールド名を日本語に変換
 */
export function getFieldLabel(field: string): string {
  const labels: Record<string, string> = {
    database: 'データベース',
    javascript: 'JavaScript',
    css: 'CSS',
    api: 'APIモード',
    minimal: '最小構成',
    skipActiveRecord: 'Active Record スキップ',
    skipTest: 'テスト スキップ',
    skipSystemTest: 'システムテスト スキップ',
    skipJavascript: 'JavaScript スキップ',
    skipGit: 'Git スキップ',
    skipAssetPipeline: 'アセットパイプライン スキップ',
    skipActionMailer: 'Action Mailer スキップ',
    skipActionMailbox: 'Action Mailbox スキップ',
    skipActionText: 'Action Text スキップ',
    skipActionCable: 'Action Cable スキップ',
    skipActiveStorage: 'Active Storage スキップ',
    skipActiveJob: 'Active Job スキップ',
    skipHotwire: 'Hotwire スキップ',
    skipJbuilder: 'Jbuilder スキップ',
    skipBootsnap: 'Bootsnap スキップ',
    skipDevGems: '開発gem スキップ',
    skipDocker: 'Docker スキップ',
    skipKeeps: '.keep スキップ',
    skipBundle: 'Bundle スキップ',
    skipDecryptedDiffs: '復号diff スキップ',
    skipThruster: 'Thruster スキップ',
    skipKamal: 'Kamal スキップ',
    skipRubocop: 'RuboCop スキップ',
    skipBrakeman: 'Brakeman スキップ',
    skipCi: 'CI スキップ',
    skipSolid: 'Solid スキップ',
    skipBundlerAudit: 'Bundler Audit スキップ',
  };

  return labels[field] || field;
}

/**
 * 値を表示用に変換
 */
export function formatValue(value: unknown): string {
  if (typeof value === 'boolean') {
    return value ? 'ON' : 'OFF';
  }
  return String(value);
}
