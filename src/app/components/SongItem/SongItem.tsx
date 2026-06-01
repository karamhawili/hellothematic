import { Song } from "@/app/api/songs";
import styles from "./SongItem.module.css";
import Link from "next/link";
import Button from "../Button/Button";
import IconButton from "../IconButton/IconButton";

interface SongItemProps {
  song?: Song;
  loading?: boolean;
}

export default function SongItem({ song, loading = false }: SongItemProps) {
  if (loading) return <div className={styles.loadingSkeleton}>loading</div>;

  return (
    <div className={styles.main}>
      <div className={styles.image}>
        <img src={song?.album_art_url} alt={`Thumbnail of ${song?.name}`} />
      </div>
      <div className={styles.info}>
        <Link className={styles.link} href={`/song/${song?.id}`}>
          <p className={styles.title}>{song?.name}</p>
        </Link>
        <Link
          className={styles.link}
          href={`/artist/profile/${song?.artist_id}`}
        >
          <p className={styles.artist}>{song?.artist_name}</p>
        </Link>
      </div>
      <div className={styles.actions}>
        <IconButton>
          <span className="material-symbols-outlined">add</span>
        </IconButton>
        {song?.access_tier === "free" ? (
          <IconButton>
            <span className="material-symbols-outlined">download</span>
          </IconButton>
        ) : (
          <Button size="md" label="Premium" />
        )}
      </div>
    </div>
  );
}
