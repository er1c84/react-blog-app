import { useParams, Link } from "react-router-dom";
import BlogPost from "../components/BlogPost";
import { useEffect, useState } from "react";

function IndividualPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]); 
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);

  // fetch post and user data dynamicaclly
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((postData) => {
        setPost(postData);

        //fetch author data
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

  //handle comment submission (user input)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "" || comment.trim() === "") return;

    const newComment = {
      name: name,
      body: comment,
      postId: id,
    };

    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newComment),
    })
      .then((res) => res.json())
      .then((data) => {
        setComments([...comments, data]); 
        setName("");
        setComment("");
      })
      .catch((err) => console.error("Error posting comment:", err));
  };

  if (loading) return <p>Loading post...</p>;
  if (!post) return <p>Post not found.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">← Back to Posts</Link>

      {/*blog post content */}
      <BlogPost
        title={post.title}
        content={post.body}
        author={user ? user.name : "Unknown Author"}
        date={`Post ID: ${post.id}`}
      />

      {/*comment section */}
      <div
        style={{
          backgroundColor: "#f8fbff",
          padding: "15px",
          borderRadius: "8px",
          boxShadow: "0 -4px 10px rgba(0, 0, 0, 0.1)",
          marginTop: "25px",
        }}
      >
        <h3 style={{ color: "#1a4f8b" }}>Comments</h3>

        {/*comment form */}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "25%",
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

        {/* display user comments */}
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
