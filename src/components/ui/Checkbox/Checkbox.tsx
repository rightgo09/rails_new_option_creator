import styles from './Checkbox.module.css';

interface CheckboxProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  badge?: string;
}

export function Checkbox({
  id,
  label,
  description,
  checked,
  onChange,
  disabled = false,
  badge,
}: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={`${styles.checkbox} ${checked ? styles.checked : ''} ${disabled ? styles.disabled : ''}`}
    >
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className={styles.input}
      />
      <span className={styles.box}>
        {checked && (
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 3L4.5 8.5L2 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <div className={styles.content}>
        <span className={styles.label}>
          {label}
          {badge && <span className={styles.badge}>{badge}</span>}
        </span>
        {description && (
          <span className={styles.description}>{description}</span>
        )}
      </div>
    </label>
  );
}
