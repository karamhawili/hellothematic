import styles from "./Button.module.css";

interface ButtonProps {
  label?: string;
  size?: "sm" | "md" | "lg";
  type?: "filled" | "outline";
  onClick?: () => void;
}

export default function Button({
  label = "",
  size = "md",
  type = "filled",
  onClick,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`${styles.button} ${styles[size]} ${styles[type]}`}
    >
      {label}
    </button>
  );
}
