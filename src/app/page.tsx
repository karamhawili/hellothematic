import styles from "./page.module.css";
import Nav from "./components/Nav/Nav";
import Footer from "./components/Footer/Footer";

export default function Home() {
  return (
    <div className={styles.page}>
      <Nav />
      <main className={styles.main}></main>
      <Footer />
    </div>
  );
}
