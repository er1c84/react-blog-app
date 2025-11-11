import { useState } from "react";

function CommentSection({ postId }) {
  const [comments, setComments] = useState([]); // start empty
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  //handle user comments
  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "" || comment.trim() === "") return;

    const newComment = {
      name: name,
      body: comment,
      postId: postId,
    };

    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newComment),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to post comment");
        return res.json();
      })
      .then((data) => {
        setComments([...comments, data]); 
        setName("");
        setComment("");
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error posting comment:", err);
        setError("Could not post your comment.");
        setLoading(false);
      });
  };

  const sectionStyle = {
    backgroundColor: "#f8fbff",
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 -4px 10px rgba(0, 0, 0, 0.1)",
    marginTop: "20px",
  };

  return (
    <div style={sectionStyle}>
      <h3 style={{ color: "#1a4f8b" }}>Comments</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "30%",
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
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #1a4f8b",
            marginRight: "10px",
          }}
        />
        <button
          type="submit"
          disabled={loading}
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
          {loading ? "Posting..." : "Submit"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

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
  );
}

export default CommentSection;
