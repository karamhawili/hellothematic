import Link from "next/link";
import Logo from "../Logo/Logo";
import styles from "./Footer.module.css";
import { footerLinks } from "./footerLinks";

export default function Footer() {
  return (
    <div className={styles.main}>
      <div className={styles.top}>
        <div className={styles.left}>
          <Link href={"/"}>
            <Logo theme="dark" width="18.5rem" />
          </Link>
          <p className={styles.desc}>
            Trending Music for Creators
            <br />
            Free & Copyright-Safe
          </p>
        </div>
        <div className={styles.right}>
          <div className={styles.links}>
            {footerLinks.top.map((link) => (
              <Link key={link.id} href={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className={styles.links}>
            {footerLinks.bottom.map((link) => (
              <Link key={link.id} href={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.separator}></div>
      <div className={styles.bottom}>
        <p>© 2026 Thematic. All rights reserved.</p>
        <Link href={"/terms-of-use-privacy-policy"}>
          Terms of Use & Privacy Policy
        </Link>
      </div>
    </div>
  );
}
