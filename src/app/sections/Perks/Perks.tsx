import { getPerks } from "@/app/api/perks";
import { useFetch } from "@/app/hooks/useFetch";
import styles from "./Perks.module.css";
import Card from "@/app/components/Card/Card";

export default function Perks() {
  const { data: perks, loading, error } = useFetch(getPerks);

  return (
    <Card title="Perks & Offers for you">
      <div className={styles.perksList}>
        {perks?.map((perk) => (
          <div className={styles.perkItem}>
            <div className={styles.image}>
              <img src={perk.image_url} alt={`Thumbnail of ${perk.title}`} />
            </div>
            <div className={styles.info}>
              <p className={styles.title}>{perk.title}</p>
              <p className={styles.subtitle}>{perk.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
