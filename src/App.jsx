import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import Header from "./components/Header";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import BlogPostsPage from "./pages/BlogPostPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import { AuthContext } from "./context/AuthContext";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <Router>
      <Header />
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          {/* Landing page */}
          <Route path="/" element={<HomePage />} />

          {/* Login page */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected blog list */}
          <Route
            path="/posts"
            element={
              <ProtectedRoute>
                <BlogPostsPage />
              </ProtectedRoute>
            }
          />

          {/* Protected individual post */}
          <Route
            path="/post/:id"
            element={
              <ProtectedRoute>
                <IndividualPostPage />
              </ProtectedRoute>
            }
          />

          {/* Contact can be public */}
          <Route path="/contact" element={<ContactPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
