import { useState, useEffect, useCallback } from "react";
import api from "../api/axios";
import MovieCard from "../components/MovieCard";

export default function Search() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [genres, setGenres] = useState([]);
  const [movies, setMovies] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/movies/genres/all").then((res) => setGenres(res.data));
  }, []);

  const search = useCallback(async (p = 1) => {
    setLoading(true);
    const res = await api.get("/movies/", { params: { search: query, genre, page: p, limit: 20 } });
    setMovies(res.data.movies);
    setTotal(res.data.total);
    setPage(p);
    setLoading(false);
  }, [query, genre]);

  useEffect(() => {
    const timer = setTimeout(() => search(1), 400);
    return () => clearTimeout(timer);
  }, [query, genre]);

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>🔍 Search Movies</h2>
      <div style={styles.filters}>
        <input
          style={styles.input}
          placeholder="Search by title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select style={styles.select} value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">All Genres</option>
          {genres.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      <p style={styles.count}>{total} movies found</p>

      {loading ? (
        <p style={styles.sub}>Searching...</p>
      ) : (
        <div style={styles.grid}>
          {movies.map((m) => <MovieCard key={m.id} movie={m} />)}
        </div>
      )}

      {total > 20 && (
        <div style={styles.pagination}>
          <button style={styles.pgBtn} disabled={page === 1} onClick={() => search(page - 1)}>← Prev</button>
          <span style={styles.pgInfo}>Page {page} of {Math.ceil(total / 20)}</span>
          <button style={styles.pgBtn} disabled={page >= Math.ceil(total / 20)} onClick={() => search(page + 1)}>Next →</button>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding: "2rem", background: "#0f0f1a", minHeight: "100vh", color: "white" },
  heading: { color: "white", marginBottom: "1.5rem" },
  filters: { display: "flex", gap: "1rem", marginBottom: "1rem", flexWrap: "wrap" },
  input: { padding: "0.75rem 1rem", borderRadius: "8px", border: "1px solid #333", background: "#1a1a2e", color: "white", fontSize: "1rem", minWidth: "280px" },
  select: { padding: "0.75rem 1rem", borderRadius: "8px", border: "1px solid #333", background: "#1a1a2e", color: "white", fontSize: "1rem" },
  count: { color: "#aaa", marginBottom: "1.5rem", fontSize: "0.9rem" },
  sub: { color: "#aaa" },
  grid: { display: "flex", flexWrap: "wrap", gap: "1rem" },
  pagination: { display: "flex", alignItems: "center", gap: "1rem", marginTop: "2rem", justifyContent: "center" },
  pgBtn: { background: "#e94560", color: "white", border: "none", padding: "0.5rem 1.2rem", borderRadius: "6px", cursor: "pointer" },
  pgInfo: { color: "#aaa" },
};
