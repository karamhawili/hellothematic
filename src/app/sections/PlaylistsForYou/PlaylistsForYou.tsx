import { getPlaylists, User } from "@/app/api/user";
import styles from "./PlaylistsForYou.module.css";
import { useFetch } from "@/app/hooks/useFetch";
import Card from "@/app/components/Card/Card";

interface PlaylistsForYouProps {
  user: User | null;
}

export default function PlaylistsForYou({ user }: PlaylistsForYouProps) {
  if (!user?.id) return;

  const {
    data: playlists,
    loading,
    error,
  } = useFetch(() => getPlaylists(`${user.id}`));

  return (
    <Card
      title={`Playlists for ${user.profile_name}`}
      subtitle="Curated playlists based on your video themes"
    >
      <div className={styles.grid}>
        {playlists?.map((item) => (
          <div className={styles.playList}>
            <div className={styles.image}>
              <img
                src={item.thumbnail_art_file_url}
                alt={`Thumbnail of ${item.name}`}
              />
            </div>
            <div className={styles.image}></div>
          </div>
        ))}
      </div>
    </Card>
  );
}
