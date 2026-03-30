import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import StarRating from "../components/StarRating";
import { useAuth } from "../AuthContext";

export default function MovieDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [myRating, setMyRating] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get(`/movies/${id}`).then((res) => setMovie(res.data));
    if (user) {
      api.get("/ratings/my").then((res) => {
        const found = res.data.find((r) => r.movie_id === parseInt(id));
        if (found) setMyRating(found.rating);
      });
    }
  }, [id, user]);

  const handleRate = async (val) => {
    setMyRating(val);
    setSaved(false);
    await api.post("/ratings/", { movie_id: parseInt(id), rating: val });
    setSaved(true);
    // Refresh movie stats
    const res = await api.get(`/movies/${id}`);
    setMovie(res.data);
  };

  if (!movie) return <div style={styles.center}>Loading...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.poster}>
          {movie.poster_url ? (
            <img src={movie.poster_url} alt={movie.title} style={styles.img} />
          ) : (
            <div style={styles.placeholder}>🎬</div>
          )}
        </div>
        <div style={styles.details}>
          <h1 style={styles.title}>{movie.title}</h1>
          <p style={styles.year}>{movie.year}</p>
          <div style={styles.genres}>
            {movie.genres?.split("|").map((g) => (
              <span key={g} style={styles.genre}>{g}</span>
            ))}
          </div>
          <div style={styles.stats}>
            <span>⭐ {movie.avg_rating ?? "No ratings"} avg</span>
            <span>({movie.total_ratings} ratings)</span>
          </div>

          {user && (
            <div style={styles.rateBox}>
              <h3 style={styles.rateTitle}>Your Rating</h3>
              <StarRating value={myRating} onChange={handleRate} />
              {saved && <p style={styles.saved}>✅ Rating saved!</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: "2rem", background: "#0f0f1a", minHeight: "100vh", color: "white" },
  center: { display: "flex", justifyContent: "center", padding: "4rem", color: "white", background: "#0f0f1a", minHeight: "100vh" },
  card: { display: "flex", gap: "2rem", background: "#16213e", borderRadius: "16px", padding: "2rem", maxWidth: "800px", flexWrap: "wrap" },
  poster: { width: "200px", height: "280px", background: "#0f3460", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  img: { width: "100%", height: "100%", objectFit: "cover", borderRadius: "10px" },
  placeholder: { fontSize: "4rem" },
  details: { flex: 1 },
  title: { margin: 0, marginBottom: "0.5rem", fontSize: "1.8rem" },
  year: { color: "#aaa", margin: 0, marginBottom: "1rem" },
  genres: { display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1rem" },
  genre: { background: "#e94560", color: "white", padding: "0.2rem 0.6rem", borderRadius: "4px", fontSize: "0.8rem" },
  stats: { display: "flex", gap: "0.5rem", color: "#f5c518", marginBottom: "1.5rem", fontSize: "1rem" },
  rateBox: { background: "#0f0f1a", padding: "1rem", borderRadius: "10px" },
  rateTitle: { margin: 0, marginBottom: "0.75rem", color: "#aaa", fontWeight: 400 },
  saved: { color: "#4caf50", marginTop: "0.5rem" },
};
