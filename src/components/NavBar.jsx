import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const navStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "20px",
    backgroundColor: theme === "dark" ? "#333" : "#d9d9d9",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "20px",
  };

  const linkStyle = {
    textDecoration: "none",
    color: theme === "dark" ? "#fff" : "#333",
    fontWeight: "bold",
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/contact" style={linkStyle}>Contact</Link>
      <button onClick={toggleTheme}>
        Toggle {theme === "dark" ? "Light" : "Dark"} Mode
      </button>
    </nav>
  );
}

export default Navbar;
