'use client';

import { Checkbox, Card } from '@/components/ui';
import { SKIP_OPTIONS, SKIP_CATEGORIES } from '@/lib/options';
import { RailsOptions, SkipOptionCategory } from '@/types/options';
import styles from './OptionGroups.module.css';

interface SkipStepProps {
  options: RailsOptions;
  onToggle: (key: keyof RailsOptions) => void;
}

export function SkipStep({ options, onToggle }: SkipStepProps) {
  const categories: SkipOptionCategory[] = [
    'backend',
    'frontend',
    'testing',
    'devtools',
    'deployment',
    'other',
  ];

  const getOptionsByCategory = (category: SkipOptionCategory) =>
    SKIP_OPTIONS.filter((opt) => opt.category === category);

  return (
    <div className={styles.step}>
      <p className={styles.description}>
        不要なコンポーネントをスキップできます。
        チェックを入れると、そのコンポーネントがインストールされません。
      </p>

      <div className={styles.categories}>
        {categories.map((category) => {
          const categoryOptions = getOptionsByCategory(category);
          const categoryInfo = SKIP_CATEGORIES[category];

          return (
            <Card
              key={category}
              title={categoryInfo.label}
              description={categoryInfo.description}
            >
              <div className={styles.checkboxList}>
                {categoryOptions.map((opt) => (
                  <Checkbox
                    key={opt.key}
                    id={opt.key}
                    label={opt.label}
                    description={opt.description}
                    checked={options[opt.key] as boolean}
                    onChange={() => onToggle(opt.key)}
                    badge={opt.isRails8 ? 'Rails 8+' : undefined}
                  />
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
