import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>🎬 CineMatch</Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/search" style={styles.link}>Search</Link>
        {user?.is_admin && <Link to="/admin" style={styles.link}>Admin</Link>}
        {user ? (
          <>
            <span style={styles.username}>👤 {user.username}</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <Link to="/login" style={styles.btn}>Login</Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 2rem", background: "#1a1a2e", color: "white" },
  brand: { color: "#e94560", fontWeight: "bold", fontSize: "1.4rem", textDecoration: "none" },
  links: { display: "flex", alignItems: "center", gap: "1.5rem" },
  link: { color: "white", textDecoration: "none", fontSize: "0.95rem" },
  username: { color: "#aaa", fontSize: "0.9rem" },
  btn: { background: "#e94560", color: "white", border: "none", padding: "0.4rem 1rem", borderRadius: "6px", cursor: "pointer", textDecoration: "none", fontSize: "0.9rem" },
};
