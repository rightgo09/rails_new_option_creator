'use client';

import { useEffect, useCallback, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { RailsOptions } from '@/types/options';
import { serializeOptions, deserializeOptions } from '@/lib/url/serializer';

interface UseUrlSyncOptions {
  /** URL変更時のコールバック */
  onOptionsFromUrl?: (options: Partial<RailsOptions>) => void;
  /** URLの自動更新を有効にするか */
  autoSync?: boolean;
}

export function useUrlSync(
  options: RailsOptions,
  { onOptionsFromUrl, autoSync = true }: UseUrlSyncOptions = {}
) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isInitialized = useRef(false);

  // URLからオプションを復元（初回のみ）
  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    const hasParams = searchParams.toString().length > 0;
    if (hasParams && onOptionsFromUrl) {
      const restoredOptions = deserializeOptions(searchParams);
      onOptionsFromUrl(restoredOptions);
    }
  }, [searchParams, onOptionsFromUrl]);

  // オプション変更時にURLを更新
  const syncToUrl = useCallback(
    (newOptions: RailsOptions) => {
      const params = serializeOptions(newOptions);
      const queryString = params.toString();
      const newUrl = queryString ? `?${queryString}` : window.location.pathname;

      router.replace(newUrl, { scroll: false });
    },
    [router]
  );

  // autoSyncが有効な場合、オプション変更時に自動でURLを更新
  useEffect(() => {
    if (!autoSync || !isInitialized.current) return;

    // デバウンス処理
    const timeoutId = setTimeout(() => {
      syncToUrl(options);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [options, autoSync, syncToUrl]);

  return { syncToUrl };
}
