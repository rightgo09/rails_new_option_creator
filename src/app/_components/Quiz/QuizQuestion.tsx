'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import { Quiz } from '@/types/quiz';
import styles from './Quiz.module.css';

interface QuizQuestionProps {
  quiz: Quiz;
  onBack: () => void;
}

const DIFFICULTY_LABELS = {
  easy: { label: '初級', color: '#22c55e' },
  medium: { label: '中級', color: '#f59e0b' },
  hard: { label: '上級', color: '#ef4444' },
};

export function QuizQuestion({ quiz, onBack }: QuizQuestionProps) {
  const [showHints, setShowHints] = useState(false);
  const { label, color } = DIFFICULTY_LABELS[quiz.difficulty];

  return (
    <div className={styles.question}>
      <div className={styles.questionHeader}>
        <Button variant="ghost" size="sm" onClick={onBack}>
          ← クイズ一覧に戻る
        </Button>
      </div>

      <div className={styles.questionContent}>
        <div className={styles.questionMeta}>
          <span
            className={styles.difficultyBadge}
            style={{ backgroundColor: color }}
          >
            {label}
          </span>
        </div>

        <h2 className={styles.questionTitle}>{quiz.title}</h2>
        <p className={styles.questionDescription}>{quiz.description}</p>

        {quiz.hints && quiz.hints.length > 0 && (
          <div className={styles.hintsSection}>
            <button
              className={styles.hintsToggle}
              onClick={() => setShowHints(!showHints)}
            >
              {showHints ? 'ヒントを隠す' : 'ヒントを表示'}
            </button>
            {showHints && (
              <ul className={styles.hintsList}>
                {quiz.hints.map((hint, index) => (
                  <li key={index} className={styles.hintItem}>
                    {hint}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className={styles.questionFooter}>
        <p className={styles.instruction}>
          下のウィザードを使って、お題に合ったオプションを選択してください。
          選択が完了したら「回答を確定」ボタンを押してください。
        </p>
      </div>
    </div>
  );
}
