"use client";

import Link from "next/link";
import styles from "./Nav.module.css";
import Logo from "../Logo/Logo";
import Button from "../Button/Button";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { navLinks } from "./navLinks";

export default function Nav() {
  const [query, setQuery] = useState("");
  const pathname = usePathname();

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
        {navLinks.map((link) => {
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
        <div className={styles.notifications}>
          <span className="material-symbols-outlined">notifications</span>
        </div>
        <div className={styles.profileMenu}>
          <img src="" alt="" />
        </div>
      </div>
    </nav>
  );
}
