'use client';

import { useState, useCallback } from 'react';

interface UseClipboardResult {
  copied: boolean;
  copy: (text: string) => Promise<void>;
  error: Error | null;
}

export function useClipboard(resetDelay: number = 2000): UseClipboardResult {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setError(null);

        // 一定時間後にリセット
        setTimeout(() => {
          setCopied(false);
        }, resetDelay);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('コピーに失敗しました'));
        setCopied(false);
      }
    },
    [resetDelay]
  );

  return { copied, copy, error };
}
