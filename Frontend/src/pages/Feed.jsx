import React, { useState } from "react";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  return (
    <section className="feed-section">
      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="post">
            <img src={post.imageUrl} alt="Post" />
            <p>{post.caption}</p>
          </div>
        ))
      )}
    </section>
  );
};

export default Feed;
