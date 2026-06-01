"use client";

import Link from "next/link";
import styles from "./Nav.module.css";
import Logo from "../Logo/Logo";
import Button from "../Button/Button";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links: Array<{
  id: string;
  label: string;
  to: string;
}> = [
  {
    id: "for-you",
    label: "For You",
    to: "/",
  },
  {
    id: "songs",
    label: "Songs",
    to: "/discover/songs",
  },
  {
    id: "playlists",
    label: "Playlists",
    to: "/playlists/all",
  },
];

export default function Nav() {
  const [query, setQuery] = useState("");
  const pathname = usePathname();

  console.log(pathname);

  return (
    <nav className={styles.nav}>
      <div className={styles.left}>
        <Link href="/" className={styles.name}>
          <Logo width="15.2rem" />
        </Link>
        <Button label="Upgrade Plan" size="lg" />
        <div className={styles.inputWrapper}>
          <input
            className={styles.input}
            placeholder="Search"
            onChange={(e) => setQuery(e.target.value)}
            value={query}
          />
          <div className={styles.line}></div>
          <span className="material-symbols-outlined">explore</span>
        </div>
      </div>
      <div className={styles.right}>
        {links.map((link) => {
          const isActive = pathname.startsWith(link.to);

          return (
            <Link
              key={link.id}
              href={link.to}
              className={`${styles.navLink} ${isActive ? styles.active : ""}`}
            >
              {link.label}
            </Link>
          );
        })}
        <div className={styles.profileMenu}></div>
      </div>
    </nav>
  );
}
