import { useContext, useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function LoginPage() {
  const { login, isAuthenticated } = useContext(AuthContext);
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // If already logged in, don't show login form again
  if (isAuthenticated) {
    return <Navigate to="/posts" replace />;
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.username.trim() || !form.password.trim()) {
      setError("Please enter both a username and password.");
      return;
    }

    const success = login(form.username, form.password);
    if (success) {
      navigate("/posts");
    } else {
      setError("Login failed. Please try again.");
    }
  };

  const containerStyle = {
    maxWidth: "400px",
    margin: "0 auto",
    textAlign: "left",
    padding: "30px 20px",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "1rem",
  };

  const buttonStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#1a4f8b",
    color: "white",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
  };

  const errorStyle = {
    color: "#b91c1c",
    fontSize: "0.9rem",
  };

  return (
    <div style={containerStyle}>
      <h2>Login</h2>
      <p>Use any username and password to log in for this demo.</p>
      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          style={inputStyle}
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />
        <input
          style={inputStyle}
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        {error && <p style={errorStyle}>{error}</p>}
        <button type="submit" style={buttonStyle}>
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
