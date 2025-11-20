import { useParams, Link } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import BlogPost from "../components/BlogPost";
import { AuthContext } from "../context/AuthContext";

function IndividualPostPage() {
  const { id } = useParams();
  const { isAuthenticated } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]); // only user-entered comments
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch post + author
  useEffect(() => {
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((postData) => {
        setPost(postData);
        return fetch(
          `https://jsonplaceholder.typicode.com/users/${postData.userId}`
        );
      })
      .then((res) => res.json())
      .then((userData) => {
        setUser(userData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, [id]);

  // Handle comment submission (only for logged in users)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isAuthenticated) return;

    if (name.trim() === "" || comment.trim() === "") return;

    const newComment = {
      name: name.trim(),
      body: comment.trim(),
      postId: id,
    };

    // POST to API (demo) and then store locally
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newComment),
    })
      .then((res) => res.json())
      .then((data) => {
        setComments((prev) => [...prev, data]);
        setName("");
        setComment("");
      })
      .catch((err) => console.error("Error posting comment:", err));
  };

  if (loading) return <p>Loading post...</p>;
  if (!post) return <p>Post not found.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/posts">← Back to Posts</Link>

      {/* blog post content */}
      <BlogPost
        title={post.title}
        content={post.body}
        author={user ? user.name : "Unknown Author"}
        date={`Post ID: ${post.id}`}
      />

      {/* comment section */}
      <div
        style={{
          backgroundColor: "#f8fbff",
          padding: "15px",
          borderRadius: "8px",
          boxShadow: "0 -4px 10px rgba(0, 0, 0, 0.1)",
          marginTop: "25px",
          textAlign: "left",
        }}
      >
        <h3 style={{ color: "#1a4f8b" }}>Comments</h3>

        {/* Comment form: only if logged in */}
        {isAuthenticated ? (
          <form onSubmit={handleSubmit} style={{ marginBottom: "16px" }}>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: "25%",
                minWidth: "140px",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid #1a4f8b",
                marginRight: "10px",
              }}
            />
            <input
              type="text"
              placeholder="Write a comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              style={{
                width: "45%",
                minWidth: "180px",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid #1a4f8b",
                marginRight: "10px",
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: "#1a4f8b",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Submit
            </button>
          </form>
        ) : (
          <p style={{ marginTop: "8px", color: "#555" }}>
            You must be <strong>logged in</strong> to leave a comment.
          </p>
        )}

        {/* Display user comments */}
        {comments.length === 0 ? (
          <p style={{ marginTop: "10px", color: "#555" }}>
            No comments yet. Be the first to comment!
          </p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, marginTop: "15px" }}>
            {comments.map((c) => (
              <li
                key={c.id}
                style={{
                  backgroundColor: "#e6f0ff",
                  padding: "10px",
                  borderRadius: "6px",
                  margin: "6px 0",
                  border: "1px solid #b3d1ff",
                  color: "#0d2e52",
                }}
              >
                <p style={{ margin: 0 }}>
                  <strong>{c.name}</strong>
                </p>
                <p style={{ margin: "5px 0 0 0" }}>{c.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default IndividualPostPage;
