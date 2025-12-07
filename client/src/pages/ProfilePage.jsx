import Sidebar from "../components/Sidebar";

const ProfilePage = () => {
  return (
    <div style={styles.container}>
      <Sidebar />

      <div style={styles.content}>
        {/* Top section */}
        <div style={styles.profileHeader}>
          <div style={styles.profilePic}></div>

          <div>
            <h2>john_doe</h2>
            <div style={styles.stats}>
              <p><b>20</b> posts</p>
              <p><b>540</b> followers</p>
              <p><b>320</b> following</p>
            </div>
            <button style={styles.editBtn}>Edit Profile</button>
          </div>
        </div>

        {/* Posts Grid */}
        <h3 style={{ marginTop: "20px" }}>Posts</h3>
        <div style={styles.grid}>
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div key={num} style={styles.postBox}></div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
  },
  content: {
    marginLeft: "260px",
    padding: "20px",
    width: "60%",
  },
  profileHeader: {
    display: "flex",
    gap: "40px",
    alignItems: "center",
  },
  profilePic: {
    width: "130px",
    height: "130px",
    borderRadius: "50%",
    background: "#ccc",
  },
  stats: {
    display: "flex",
    gap: "20px",
  },
  editBtn: {
    marginTop: "10px",
    padding: "6px 12px",
    background: "#eee",
    border: "1px solid #ccc",
    borderRadius: "6px",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "10px",
  },
  postBox: {
    width: "100%",
    height: "200px",
    background: "#ddd",
  },
};

export default ProfilePage;
