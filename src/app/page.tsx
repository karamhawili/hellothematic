"use client";

import styles from "./page.module.css";
import Nav from "./components/Nav/Nav";
import Footer from "./components/Footer/Footer";
import { useFetch } from "./hooks/useFetch";
import { getUser } from "./api/user";

export default function Home() {
  const {
    data: user,
    loading: userLoading,
    error: userError,
  } = useFetch(getUser);

  return (
    <div className={styles.page}>
      <Nav user={user} />
      <main className={styles.main}></main>
      <Footer />
    </div>
  );
}
