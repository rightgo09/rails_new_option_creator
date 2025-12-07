'use client';

import { RadioGroup } from '@/components/ui';
import { PRESETS } from '@/lib/presets';
import styles from './OptionGroups.module.css';

interface PresetStepProps {
  value: string;
  onChange: (presetId: string) => void;
}

export function PresetStep({ value, onChange }: PresetStepProps) {
  const options = PRESETS.map((preset) => ({
    value: preset.id,
    label: preset.name,
    description: preset.description,
  }));

  return (
    <div className={styles.step}>
      <p className={styles.description}>
        プリセットを選択すると、一般的な設定が自動で適用されます。
        カスタムを選択すると、全てのオプションを自由に設定できます。
      </p>

      <RadioGroup
        name="preset"
        options={options}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
