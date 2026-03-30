import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import api from "../api/axios";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [recs, setRecs] = useState([]);
  const [message, setMessage] = useState("");
  const [myRatings, setMyRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    Promise.all([
      api.get("/recommend/"),
      api.get("/ratings/my"),
    ]).then(([recRes, ratingRes]) => {
      setRecs(recRes.data.recommendations);
      setMessage(recRes.data.message);
      setMyRatings(ratingRes.data);
    }).finally(() => setLoading(false));
  }, [user]);

  if (loading) return <div style={styles.center}>Loading...</div>;

  return (
    <div style={styles.page}>
      <section style={styles.section}>
        <h2 style={styles.heading}>🎯 {message}</h2>
        {recs.length === 0 ? (
          <p style={styles.sub}>No recommendations yet. Go rate some movies!</p>
        ) : (
          <div style={styles.row}>
            {recs.map((m) => <MovieCard key={m.id} movie={m} />)}
          </div>
        )}
      </section>

      {myRatings.length > 0 && (
        <section style={styles.section}>
          <h2 style={styles.heading}>⭐ My Ratings</h2>
          <div style={styles.ratingList}>
            {myRatings.map((r) => (
              <div key={r.movie_id} style={styles.ratingItem}>
                <span style={styles.movieTitle} onClick={() => navigate(`/movie/${r.movie_id}`)}>{r.movie_title}</span>
                <span style={styles.stars}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

const styles = {
  page: { padding: "2rem", background: "#0f0f1a", minHeight: "100vh", color: "white" },
  section: { marginBottom: "3rem" },
  heading: { color: "white", marginBottom: "1.5rem" },
  sub: { color: "#aaa" },
  row: { display: "flex", gap: "1rem", flexWrap: "wrap" },
  center: { display: "flex", justifyContent: "center", padding: "4rem", color: "white", background: "#0f0f1a", minHeight: "100vh" },
  ratingList: { display: "flex", flexDirection: "column", gap: "0.5rem" },
  ratingItem: { display: "flex", justifyContent: "space-between", alignItems: "center", background: "#16213e", padding: "0.75rem 1rem", borderRadius: "8px", maxWidth: "500px" },
  movieTitle: { color: "#e94560", cursor: "pointer", fontWeight: 500 },
  stars: { color: "#f5c518", letterSpacing: "2px" },
};
