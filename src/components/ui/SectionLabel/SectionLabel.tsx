import styles from "./SectionLabel.module.css";

type SectionLabelProps = {
  children: React.ReactNode;
};

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className={styles.label}>
      <span className={styles.line} aria-hidden="true" />
      {children}
    </p>
  );
}