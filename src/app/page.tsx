"use client";

import styles from "./page.module.css";
import Nav from "./components/Nav/Nav";
import Footer from "./components/Footer/Footer";
import { useFetch } from "./hooks/useFetch";
import { getUser } from "./api/user";
import Image from "next/image";
import Card from "./components/Card/Card";
import WeeklyMatches from "./sections/WeeklyMatches/WeeklyMatches";
import Perks from "./sections/Perks/Perks";
import PlaylistsForYou from "./sections/PlaylistsForYou/PlaylistsForYou";

export default function Home() {
  const {
    data: user,
    loading: userLoading,
    error: userError,
  } = useFetch(getUser);

  return (
    <div className={styles.page}>
      <Nav user={user} />
      <main className={styles.main}>
        <h1 className={styles.title}>
          <span>Made for</span>
          <Image
            width={94.5}
            height={104.3}
            src="/made-for-you.png"
            alt="3D Star"
            className={styles.image}
          />
          <span>{user?.profile_name}</span>
        </h1>
        <div className={styles.content}>
          <div className={styles.mainContent}>
            <WeeklyMatches />
          </div>
          <div className={styles.sideContent}>
            <Perks />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
