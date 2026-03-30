import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isRegister) {
        await register(form.username, form.email, form.password);
      } else {
        await login(form.username, form.password);
      }
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.detail || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.logo}>🎬 CineMatch</h1>
        <h2 style={styles.title}>{isRegister ? "Create Account" : "Welcome Back"}</h2>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.form}>
          <input
            style={styles.input}
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          {isRegister && (
            <input
              style={styles.input}
              placeholder="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          )}
          <input
            style={styles.input}
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button style={styles.btn} onClick={handle} disabled={loading}>
            {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
          </button>
        </div>

        <p style={styles.toggle}>
          {isRegister ? "Already have an account? " : "Don't have an account? "}
          <span style={styles.link} onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Login" : "Register"}
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f0f1a" },
  card: { background: "#1a1a2e", padding: "2.5rem", borderRadius: "16px", width: "360px", textAlign: "center" },
  logo: { color: "#e94560", margin: 0, marginBottom: "0.5rem" },
  title: { color: "white", marginBottom: "1.5rem", fontWeight: 400 },
  form: { display: "flex", flexDirection: "column", gap: "1rem" },
  input: { padding: "0.75rem 1rem", borderRadius: "8px", border: "1px solid #333", background: "#0f0f1a", color: "white", fontSize: "1rem" },
  btn: { padding: "0.85rem", background: "#e94560", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "1rem", fontWeight: "bold" },
  error: { color: "#e94560", background: "#2a0a0a", padding: "0.5rem", borderRadius: "6px", fontSize: "0.9rem" },
  toggle: { color: "#aaa", marginTop: "1.5rem" },
  link: { color: "#e94560", cursor: "pointer" },
};
