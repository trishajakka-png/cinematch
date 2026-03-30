import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import api from "../api/axios";

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [retraining, setRetraining] = useState(false);
  const [retrained, setRetrained] = useState(false);

  useEffect(() => {
    if (!user?.is_admin) { navigate("/"); return; }
    api.get("/admin/stats").then((res) => setStats(res.data));
    api.get("/admin/users").then((res) => setUsers(res.data));
  }, [user]);

  const retrain = async () => {
    setRetraining(true);
    await api.post("/admin/retrain");
    setRetraining(false);
    setRetrained(true);
    setTimeout(() => setRetrained(false), 3000);
  };

  if (!stats) return <div style={styles.center}>Loading...</div>;

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>🛡️ Admin Dashboard</h2>

      <div style={styles.statsGrid}>
        {[
          { label: "Total Users", value: stats.total_users, icon: "👥" },
          { label: "Total Movies", value: stats.total_movies, icon: "🎬" },
          { label: "Total Ratings", value: stats.total_ratings, icon: "⭐" },
          { label: "Avg Rating", value: stats.avg_rating, icon: "📊" },
        ].map((s) => (
          <div key={s.label} style={styles.statCard}>
            <span style={styles.icon}>{s.icon}</span>
            <span style={styles.statValue}>{s.value}</span>
            <span style={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      <div style={styles.row}>
        <div style={styles.section}>
          <h3 style={styles.subheading}>🔥 Top Rated Movies</h3>
          {stats.top_movies.map((m) => (
            <div key={m.title} style={styles.listItem}>
              <span>{m.title}</span>
              <span style={styles.badge}>{m.count} ratings</span>
            </div>
          ))}
        </div>

        <div style={styles.section}>
          <h3 style={styles.subheading}>🆕 Recent Users</h3>
          {stats.recent_users.map((u) => (
            <div key={u.username} style={styles.listItem}>
              <span>{u.username}</span>
              <span style={styles.date}>{u.joined.split("T")[0]}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.subheading}>🤖 ML Model</h3>
        <button style={styles.trainBtn} onClick={retrain} disabled={retraining}>
          {retraining ? "Training..." : "🔄 Retrain Model"}
        </button>
        {retrained && <span style={styles.success}>✅ Model retrained!</span>}
      </div>

      <div style={styles.section}>
        <h3 style={styles.subheading}>👥 All Users ({users.length})</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Username</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Ratings</th>
              <th style={styles.th}>Admin</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td style={styles.td}>{u.username}</td>
                <td style={styles.td}>{u.email}</td>
                <td style={styles.td}>{u.ratings}</td>
                <td style={styles.td}>{u.is_admin ? "✅" : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: "2rem", background: "#0f0f1a", minHeight: "100vh", color: "white" },
  heading: { color: "white", marginBottom: "2rem" },
  center: { display: "flex", justifyContent: "center", padding: "4rem", color: "white", background: "#0f0f1a", minHeight: "100vh" },
  statsGrid: { display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" },
  statCard: { background: "#16213e", borderRadius: "12px", padding: "1.5rem", display: "flex", flexDirection: "column", alignItems: "center", minWidth: "140px" },
  icon: { fontSize: "2rem", marginBottom: "0.5rem" },
  statValue: { fontSize: "2rem", fontWeight: "bold", color: "#e94560" },
  statLabel: { color: "#aaa", fontSize: "0.85rem" },
  row: { display: "flex", gap: "2rem", flexWrap: "wrap", marginBottom: "2rem" },
  section: { background: "#16213e", borderRadius: "12px", padding: "1.5rem", flex: 1, minWidth: "280px", marginBottom: "1rem" },
  subheading: { color: "white", marginTop: 0, marginBottom: "1rem" },
  listItem: { display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid #1a1a2e" },
  badge: { background: "#e94560", padding: "0.1rem 0.5rem", borderRadius: "4px", fontSize: "0.8rem" },
  date: { color: "#aaa", fontSize: "0.85rem" },
  trainBtn: { background: "#e94560", color: "white", border: "none", padding: "0.75rem 1.5rem", borderRadius: "8px", cursor: "pointer", fontSize: "1rem" },
  success: { color: "#4caf50", marginLeft: "1rem" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", color: "#aaa", padding: "0.5rem", borderBottom: "1px solid #333", fontSize: "0.85rem" },
  td: { padding: "0.6rem 0.5rem", borderBottom: "1px solid #1a1a2e", fontSize: "0.9rem" },
};
