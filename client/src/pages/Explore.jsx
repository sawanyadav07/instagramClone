import Sidebar from "../components/Sidebar";

const Explore = () => {
  return (
    <div style={styles.container}>
      <Sidebar />

      <div style={styles.content}>
        <input
          placeholder="Search users or posts..."
          style={styles.search}
        />

        <div style={styles.grid}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <div key={i} style={styles.box}></div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { display: "flex" },
  content: {
    marginLeft: "260px",
    padding: "20px",
    width: "70%",
  },
  search: {
    padding: "10px",
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "10px",
  },
  box: {
    width: "100%",
    height: "250px",
    background: "#ddd",
  },
};

export default Explore;
