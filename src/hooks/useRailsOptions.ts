'use client';

import { useReducer, useCallback } from 'react';
import { RailsOptions, initialOptions } from '@/types/options';
import { PRESETS } from '@/lib/presets';

// アクション型定義
type Action =
  | { type: 'SET_OPTION'; key: keyof RailsOptions; value: RailsOptions[keyof RailsOptions] }
  | { type: 'APPLY_PRESET'; presetId: string }
  | { type: 'RESET' }
  | { type: 'SET_ALL'; options: Partial<RailsOptions> };

// Reducer
function optionsReducer(state: RailsOptions, action: Action): RailsOptions {
  switch (action.type) {
    case 'SET_OPTION':
      return {
        ...state,
        [action.key]: action.value,
      };

    case 'APPLY_PRESET': {
      const preset = PRESETS.find((p) => p.id === action.presetId);
      if (!preset) return state;

      // プリセットがカスタムの場合は現在の状態を維持
      if (preset.id === 'custom') {
        return state;
      }

      // 初期値にプリセットのオプションをマージ
      return {
        ...initialOptions,
        appName: state.appName, // アプリ名は維持
        ...preset.options,
      };
    }

    case 'RESET':
      return {
        ...initialOptions,
        appName: state.appName, // アプリ名は維持
      };

    case 'SET_ALL':
      return {
        ...state,
        ...action.options,
      };

    default:
      return state;
  }
}

export function useRailsOptions(initial?: Partial<RailsOptions>) {
  const [options, dispatch] = useReducer(
    optionsReducer,
    initial ? { ...initialOptions, ...initial } : initialOptions
  );

  // オプションを設定
  const setOption = useCallback(
    <K extends keyof RailsOptions>(key: K, value: RailsOptions[K]) => {
      dispatch({ type: 'SET_OPTION', key, value });
    },
    []
  );

  // プリセットを適用
  const applyPreset = useCallback((presetId: string) => {
    dispatch({ type: 'APPLY_PRESET', presetId });
  }, []);

  // リセット
  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  // 複数オプションを一括設定
  const setAll = useCallback((newOptions: Partial<RailsOptions>) => {
    dispatch({ type: 'SET_ALL', options: newOptions });
  }, []);

  // スキップオプションをトグル
  const toggleSkip = useCallback(
    (key: keyof RailsOptions) => {
      if (typeof options[key] === 'boolean') {
        dispatch({ type: 'SET_OPTION', key, value: !options[key] });
      }
    },
    [options]
  );

  return {
    options,
    setOption,
    applyPreset,
    reset,
    setAll,
    toggleSkip,
  };
}
