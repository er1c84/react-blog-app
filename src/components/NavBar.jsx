import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const navStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
    backgroundColor: theme === "dark" ? "#333" : "#d9d9d9",
    padding: "10px 16px",
    borderRadius: "8px",
    marginBottom: "20px",
  };

  const linkStyle = {
    textDecoration: "none",
    color: theme === "dark" ? "#f9fafb" : "#111827",
    fontWeight: 600,
  };

  const buttonStyle = {
    padding: "6px 12px",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    fontSize: "0.9rem",
  };

  const handleAuthClick = () => {
    if (isAuthenticated) {
      logout();
      navigate("/");
    } else {
      navigate("/login");
    }
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>
        Home
      </Link>
      <Link to="/posts" style={linkStyle}>
        Blog
      </Link>
      <Link to="/contact" style={linkStyle}>
        Contact
      </Link>

      <button onClick={toggleTheme} style={buttonStyle}>
        Toggle {theme === "dark" ? "Light" : "Dark"} Mode
      </button>

      <button onClick={handleAuthClick} style={buttonStyle}>
        {isAuthenticated ? `Logout (${user.username})` : "Login"}
      </button>
    </nav>
  );
}

export default Navbar;
