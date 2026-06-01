import Image from "next/image";
import styles from "./page.module.css";
import Logo from "./components/Logo/Logo";
import Nav from "./components/Nav/Nav";

export default function Home() {
  return (
    <div className={styles.page}>
      <Nav />
      <main className={styles.main}></main>
    </div>
  );
}
