import styles from "./CountBadge.module.css";

interface CountBadgeProps {
  value: number | string;
  label: string;
  ariaLabel: string;
  busy?: boolean;
  valueHidden?: boolean;
}

/** Bordered "24 Members" counter used in page headers. */
function CountBadge({ value, label, ariaLabel, busy, valueHidden = false }: CountBadgeProps) {
  return (
    <div className={styles.count} role="img" aria-busy={busy} aria-label={ariaLabel}>
      <strong aria-hidden={valueHidden ? "true" : undefined}>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

export default CountBadge;
