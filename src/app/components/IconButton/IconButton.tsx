import styles from "./IconButton.module.css";

interface IconButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
}

export default function IconButton({ onClick, children }: IconButtonProps) {
  return (
    <button onClick={onClick} className={styles.button}>
      {children}
    </button>
  );
}
