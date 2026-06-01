import Link from "next/link";
import styles from "./Nav.module.css";
import Logo from "../Logo/Logo";
import Button from "../Button/Button";

const links: Array<{
  id: string;
  label: string;
  to: string;
}> = [
  {
    id: "for-you",
    label: "For You",
    to: "",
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
  return (
    <nav className={styles.nav}>
      <div className={styles.left}>
        <Link href="/" className={styles.name}>
          <Logo width="15.2rem" />
        </Link>
        <Button label="Upgrade Plan" size="lg" />
        <Button label="Upgrade Plan" size="lg" type="outline" />
        <input placeholder="Search" />
      </div>
      <div className={styles.right}>
        {links.map((link) => (
          <Link href={link.to} className={styles.navLink}>
            For You
          </Link>
        ))}
        <div className={styles.profileMenu}></div>
      </div>
    </nav>
  );
}
