import React, { useState } from 'react';

const BlogPost = ({ title, content, author, date }) => {
  const [likes, setLikes] = useState(0);

  return (
    <div className="blog-post">
      <h2>{title}</h2>
      <p>{content}</p>
      <p><strong>By:</strong> {author} | <em>{date}</em></p>

      <button onClick={() => setLikes(likes + 1)}>❤️ Like ({likes})</button>
    </div>
  );
};

export default BlogPost;
