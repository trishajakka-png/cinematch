import { useNavigate } from "react-router-dom";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();
  const genres = movie.genres?.split("|").slice(0, 3) || [];

  return (
    <div style={styles.card} onClick={() => navigate(`/movie/${movie.id}`)}>
      <div style={styles.poster}>
        {movie.poster_url ? (
          <img src={movie.poster_url} alt={movie.title} style={styles.img} />
        ) : (
          <div style={styles.placeholder}>🎬</div>
        )}
      </div>
      <div style={styles.info}>
        <h4 style={styles.title}>{movie.title}</h4>
        <p style={styles.year}>{movie.year}</p>
        <div style={styles.genres}>
          {genres.map((g) => (
            <span key={g} style={styles.genre}>{g}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: { background: "#16213e", borderRadius: "10px", overflow: "hidden", cursor: "pointer", transition: "transform 0.2s", width: "160px", flexShrink: 0 },
  poster: { height: "200px", background: "#0f3460", display: "flex", alignItems: "center", justifyContent: "center" },
  img: { width: "100%", height: "100%", objectFit: "cover" },
  placeholder: { fontSize: "3rem" },
  info: { padding: "0.75rem" },
  title: { margin: 0, fontSize: "0.85rem", color: "white", marginBottom: "0.2rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  year: { margin: 0, color: "#aaa", fontSize: "0.75rem", marginBottom: "0.4rem" },
  genres: { display: "flex", flexWrap: "wrap", gap: "0.2rem" },
  genre: { background: "#e94560", color: "white", padding: "0.1rem 0.4rem", borderRadius: "4px", fontSize: "0.65rem" },
};
