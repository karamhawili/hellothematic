import styles from "./Card.module.css";

interface Cardprops {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export default function Card({ title, subtitle, children }: Cardprops) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
