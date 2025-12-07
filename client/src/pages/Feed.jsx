const Feed = () => {
  const posts = [
    {
      username: "john_doe",
      image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
      caption: "A beautiful day outside!",
      likes: 150,
    },
    {
      username: "emma_xo",
      image: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
      caption: "Nature vibes 🌿",
      likes: 230,
    },
  ];

  return (
    <div>
      {posts.map((post, i) => (
        <div key={i} style={styles.card}>
          <div style={styles.header}>
            <div style={styles.profile}></div>
            <b>{post.username}</b>
          </div>

          <img src={post.image} alt="post" style={styles.image} />

          <div style={styles.actions}>
            ❤️  👍  💬  🔗
          </div>

          <p style={styles.likes}>{post.likes} likes</p>
          <p><b>{post.username}</b> {post.caption}</p>
        </div>
      ))}
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    borderRadius: "10px",
    border: "1px solid #ddd",
    marginBottom: "30px",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px",
  },
  profile: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#ddd",
  },
  image: {
    width: "100%",
    borderRadius: "10px",
  },
  actions: {
    padding: "10px",
    fontSize: "22px",
  },
  likes: {
    paddingLeft: "10px",
    fontWeight: "bold",
  },
};

export default Feed;
