'use client';

import { Button, Card } from '@/components/ui';
import { Quiz } from '@/types/quiz';
import { QUIZZES, getQuizzesByDifficulty } from '@/lib/quiz';
import styles from './Quiz.module.css';

interface QuizSelectionProps {
  onSelectQuiz: (quiz: Quiz) => void;
  onRandomQuiz: (difficulty?: Quiz['difficulty']) => void;
}

const DIFFICULTY_LABELS = {
  easy: { label: '初級', color: '#22c55e' },
  medium: { label: '中級', color: '#f59e0b' },
  hard: { label: '上級', color: '#ef4444' },
};

export function QuizSelection({ onSelectQuiz, onRandomQuiz }: QuizSelectionProps) {
  const difficulties: Quiz['difficulty'][] = ['easy', 'medium', 'hard'];

  return (
    <div className={styles.selection}>
      <div className={styles.intro}>
        <h2 className={styles.introTitle}>クイズに挑戦</h2>
        <p className={styles.introDescription}>
          お題に合った <code>rails new</code> コマンドを作成してください。
          ウィザードを使ってオプションを選択し、正解を目指しましょう！
        </p>
      </div>

      <div className={styles.randomSection}>
        <h3 className={styles.sectionTitle}>ランダム出題</h3>
        <div className={styles.randomButtons}>
          {difficulties.map((difficulty) => (
            <Button
              key={difficulty}
              variant="secondary"
              onClick={() => onRandomQuiz(difficulty)}
            >
              {DIFFICULTY_LABELS[difficulty].label}からランダム
            </Button>
          ))}
          <Button variant="primary" onClick={() => onRandomQuiz()}>
            全レベルからランダム
          </Button>
        </div>
      </div>

      <div className={styles.quizList}>
        {difficulties.map((difficulty) => {
          const quizzes = getQuizzesByDifficulty(difficulty);
          const { label, color } = DIFFICULTY_LABELS[difficulty];

          return (
            <div key={difficulty} className={styles.difficultySection}>
              <h3 className={styles.sectionTitle}>
                <span
                  className={styles.difficultyBadge}
                  style={{ backgroundColor: color }}
                >
                  {label}
                </span>
                <span className={styles.quizCount}>{quizzes.length}問</span>
              </h3>
              <div className={styles.quizGrid}>
                {quizzes.map((quiz) => (
                  <Card key={quiz.id} className={styles.quizCard}>
                    <div className={styles.quizCardContent}>
                      <h4 className={styles.quizTitle}>{quiz.title}</h4>
                      <p className={styles.quizDescription}>{quiz.description}</p>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onSelectQuiz(quiz)}
                      >
                        挑戦する
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
