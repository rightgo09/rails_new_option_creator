'use client';

import { RadioGroup } from '@/components/ui';
import { DATABASE_OPTIONS } from '@/lib/options';
import { DatabaseType } from '@/types/options';
import styles from './OptionGroups.module.css';

interface DatabaseStepProps {
  value: DatabaseType;
  onChange: (value: DatabaseType) => void;
}

export function DatabaseStep({ value, onChange }: DatabaseStepProps) {
  // よく使うデータベースを上位に表示
  const popularDatabases = ['sqlite3', 'postgresql', 'mysql', 'trilogy', 'none'];
  const popularOptions = DATABASE_OPTIONS.filter((db) =>
    popularDatabases.includes(db.value)
  );
  const otherOptions = DATABASE_OPTIONS.filter(
    (db) => !popularDatabases.includes(db.value)
  );

  return (
    <div className={styles.step}>
      <p className={styles.description}>
        使用するデータベースを選択してください。
        本番環境では PostgreSQL が推奨されます。
      </p>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>よく使用されるデータベース</h3>
        <RadioGroup
          name="database"
          options={popularOptions}
          value={value}
          onChange={onChange}
        />
      </div>

      {otherOptions.length > 0 && (
        <details className={styles.details}>
          <summary className={styles.summary}>その他のデータベース</summary>
          <div className={styles.detailsContent}>
            <RadioGroup
              name="database-other"
              options={otherOptions}
              value={value}
              onChange={onChange}
            />
          </div>
        </details>
      )}
    </div>
  );
}
