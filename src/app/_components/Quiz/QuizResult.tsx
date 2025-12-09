'use client';

import { Button } from '@/components/ui';
import { QuizResult as QuizResultType } from '@/types/quiz';
import { getFieldLabel, formatValue } from '@/lib/quiz';
import { generateCommand } from '@/lib/command/generator';
import { initialOptions } from '@/types/options';
import styles from './Quiz.module.css';

interface QuizResultProps {
  result: QuizResultType;
  onRetry: () => void;
  onNext: () => void;
  onBack: () => void;
}

export function QuizResult({ result, onRetry, onNext, onBack }: QuizResultProps) {
  const { quiz, userAnswer, isCorrect, correctFields, incorrectFields } = result;

  // 正解のコマンドを生成
  const correctOptions = { ...initialOptions, ...quiz.answer };
  const correctCommand = generateCommand(correctOptions);
  const userCommand = generateCommand(userAnswer);

  return (
    <div className={styles.result}>
      <div className={styles.resultHeader}>
        <div className={`${styles.resultIcon} ${isCorrect ? styles.correct : styles.incorrect}`}>
          {isCorrect ? '🎉' : '😢'}
        </div>
        <h2 className={styles.resultTitle}>
          {isCorrect ? '正解！' : '不正解...'}
        </h2>
        <p className={styles.resultSubtitle}>
          {isCorrect
            ? 'お見事！完璧な回答です。'
            : '惜しい！もう一度挑戦してみましょう。'}
        </p>
      </div>

      <div className={styles.resultDetails}>
        {/* 正解のコマンド */}
        <div className={styles.commandSection}>
          <h3 className={styles.commandLabel}>正解のコマンド</h3>
          <code className={styles.commandCode}>{correctCommand}</code>
        </div>

        {/* ユーザーの回答 */}
        {!isCorrect && (
          <div className={styles.commandSection}>
            <h3 className={styles.commandLabel}>あなたの回答</h3>
            <code className={`${styles.commandCode} ${styles.userCommand}`}>
              {userCommand}
            </code>
          </div>
        )}

        {/* 詳細 */}
        {!isCorrect && incorrectFields.length > 0 && (
          <div className={styles.diffSection}>
            <h3 className={styles.diffTitle}>違いの詳細</h3>
            <table className={styles.diffTable}>
              <thead>
                <tr>
                  <th>項目</th>
                  <th>正解</th>
                  <th>あなたの回答</th>
                </tr>
              </thead>
              <tbody>
                {incorrectFields.map(({ field, expected, actual }) => (
                  <tr key={field}>
                    <td>{getFieldLabel(field)}</td>
                    <td className={styles.expected}>{formatValue(expected)}</td>
                    <td className={styles.actual}>{formatValue(actual)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 正解したフィールド */}
        {correctFields.length > 0 && (
          <div className={styles.correctSection}>
            <h4 className={styles.correctTitle}>正解した項目</h4>
            <div className={styles.correctBadges}>
              {correctFields.map((field) => (
                <span key={field} className={styles.correctBadge}>
                  ✓ {getFieldLabel(field)}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className={styles.resultActions}>
        <Button variant="ghost" onClick={onBack}>
          クイズ一覧へ
        </Button>
        {!isCorrect && (
          <Button variant="secondary" onClick={onRetry}>
            もう一度挑戦
          </Button>
        )}
        <Button variant="primary" onClick={onNext}>
          次のクイズへ
        </Button>
      </div>
    </div>
  );
}
