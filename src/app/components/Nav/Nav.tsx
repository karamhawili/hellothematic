"use client";

import Link from "next/link";
import styles from "./Nav.module.css";
import Logo from "../Logo/Logo";
import Button from "../Button/Button";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { navLinks } from "./navLinks";
import { User } from "@/app/api/user";

interface NavProps {
  user: User | null;
}

export default function Nav({ user }: NavProps) {
  const [query, setQuery] = useState("");
  const pathname = usePathname();

  return (
    <nav className={styles.nav}>
      <div className={styles.left}>
        <Link href="/" className={styles.name}>
          <Logo width="15.2rem" />
        </Link>
        <span className={styles.upgradeButton}>
          <Button label="Upgrade Plan" size="lg" />
        </span>
        <span className={styles.menuButton}>
          <span className="material-symbols-outlined">menu</span>
        </span>
        <div className={styles.inputWrapper}>
          <input
            className={styles.input}
            placeholder="Search"
            onChange={(e) => setQuery(e.target.value)}
            value={query}
          />
          <div className={styles.line}></div>
          <Link href={"/discover"}>
            <span className="material-symbols-outlined">explore</span>
          </Link>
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
        <div className={styles.points}>
          <span className="material-symbols-outlined fill">kid_star</span>
          {user?.points || 0} Points
        </div>
        <div className={styles.notifications}>
          <span className="material-symbols-outlined">notifications</span>
        </div>
        <div className={styles.profileMenu}>
          <img src={user?.profile_image_url} alt="User Image" />
        </div>
      </div>
    </nav>
  );
}
