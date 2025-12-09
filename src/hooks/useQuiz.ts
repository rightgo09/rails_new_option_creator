'use client';

import { useState, useCallback } from 'react';
import { Quiz, QuizResult, QuizState } from '@/types/quiz';
import { RailsOptions, initialOptions } from '@/types/options';
import { checkQuizAnswer, getRandomQuiz } from '@/lib/quiz';

export function useQuiz() {
  const [quizState, setQuizState] = useState<QuizState>('selecting');
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [userOptions, setUserOptions] = useState<RailsOptions>(initialOptions);

  // クイズを開始
  const startQuiz = useCallback((quiz: Quiz) => {
    setCurrentQuiz(quiz);
    setUserOptions(initialOptions);
    setResult(null);
    setQuizState('answering');
  }, []);

  // ランダムなクイズを開始
  const startRandomQuiz = useCallback((difficulty?: Quiz['difficulty']) => {
    const quiz = getRandomQuiz(difficulty);
    startQuiz(quiz);
  }, [startQuiz]);

  // 回答を確定して結果を表示
  const submitAnswer = useCallback(() => {
    if (!currentQuiz) return;

    const quizResult = checkQuizAnswer(currentQuiz, userOptions);
    setResult(quizResult);
    setQuizState('result');
  }, [currentQuiz, userOptions]);

  // クイズ選択画面に戻る
  const backToSelection = useCallback(() => {
    setCurrentQuiz(null);
    setResult(null);
    setUserOptions(initialOptions);
    setQuizState('selecting');
  }, []);

  // 同じクイズをやり直す
  const retryQuiz = useCallback(() => {
    setUserOptions(initialOptions);
    setResult(null);
    setQuizState('answering');
  }, []);

  // 次のクイズへ（同じ難易度）
  const nextQuiz = useCallback(() => {
    if (!currentQuiz) return;
    startRandomQuiz(currentQuiz.difficulty);
  }, [currentQuiz, startRandomQuiz]);

  return {
    quizState,
    currentQuiz,
    result,
    userOptions,
    setUserOptions,
    startQuiz,
    startRandomQuiz,
    submitAnswer,
    backToSelection,
    retryQuiz,
    nextQuiz,
  };
}
