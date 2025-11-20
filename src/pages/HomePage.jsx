import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 20px" }}>
      <h2>Welcome to Eric&apos;s Blog 📝</h2>
      <p>
        Dive into posts powered by a live API. Browse posts, read details, and
        comment once you&apos;re logged in.
      </p>

      <div style={{ display: "flex", gap: "12px", marginTop: "16px", flexWrap: "wrap" }}>
        <Link to="/login">
          <button
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "none",
              backgroundColor: "#1a4f8b",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Login to Get Started
          </button>
        </Link>

        <Link to="/posts">
          <button
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "none",
              backgroundColor: "#e5e7eb",
              color: "#111827",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Explore Blog
          </button>
        </Link>
      </div>
    </div>
  );
}