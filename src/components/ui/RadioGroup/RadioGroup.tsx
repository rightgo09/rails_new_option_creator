import styles from './RadioGroup.module.css';

interface RadioOption<T extends string> {
  value: T;
  label: string;
  description?: string;
  isDefault?: boolean;
}

interface RadioGroupProps<T extends string> {
  name: string;
  options: RadioOption<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
}

export function RadioGroup<T extends string>({
  name,
  options,
  value,
  onChange,
  disabled = false,
}: RadioGroupProps<T>) {
  return (
    <div className={styles.group}>
      {options.map((option) => (
        <label
          key={option.value}
          className={`${styles.option} ${value === option.value ? styles.selected : ''} ${disabled ? styles.disabled : ''}`}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            disabled={disabled}
            className={styles.input}
          />
          <span className={styles.radio} />
          <div className={styles.content}>
            <span className={styles.label}>
              {option.label}
              {option.isDefault && (
                <span className={styles.default}>デフォルト</span>
              )}
            </span>
            {option.description && (
              <span className={styles.description}>{option.description}</span>
            )}
          </div>
        </label>
      ))}
    </div>
  );
}
