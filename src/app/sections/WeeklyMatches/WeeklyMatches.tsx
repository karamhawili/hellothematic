import SongItem from "@/app/components/SongItem/SongItem";
import { getWeeklyMatches } from "../../api/songs";
import Card from "../../components/Card/Card";
import { useFetch } from "../../hooks/useFetch";
import styles from "./WeeklyMatches.module.css";

export default function WeeklyMatches() {
  const { data: matches, loading, error } = useFetch(getWeeklyMatches);

  console.log(loading, matches);

  const print = () => {
    new Array(5)
      .fill(0)
      .map((_, index) =>
        console.log("<SongItem key={index} loading={loading} />"),
      );
  };

  print();
  return (
    <Card
      title="Weekly Matches Just for You"
      subtitle="The best songs matched to your video themes and favorite types of music. Updated every week ✌️"
    >
      <div className={styles.content}>
        <div className={styles.left}>
          {loading &&
            Array(5)
              .fill(0)
              .map((_, index) => <SongItem key={index} loading={loading} />)}
          {!loading &&
            matches
              ?.slice(0, 5)
              .map(
                (match) => match && <SongItem key={match.id} song={match} />,
              )}
        </div>
        {((matches?.length ?? 0) > 5 || loading) && (
          <div className={styles.right}>
            {loading &&
              Array(5)
                .fill(0)
                .map((_, index) => <SongItem key={index} loading={loading} />)}
            {!loading &&
              matches
                ?.slice(5, 10)
                .map(
                  (match) => match && <SongItem key={match.id} song={match} />,
                )}
          </div>
        )}
      </div>
    </Card>
  );
}
