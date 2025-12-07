import Sidebar from "../components/Sidebar";
import Feed from "./Feed";
import Stories from "../components/Stories";

const Home = () => {
  return (
    <div style={styles.container}>
      
      {/* LEFT SIDEBAR */}
      <div style={styles.sidebarContainer}>
        <Sidebar />
      </div>

      {/* MAIN FEED AREA */}
      <div style={styles.main}>
        <Stories />
        <Feed />
      </div>

      {/* RIGHT SUGGESTION PANEL */}
      <div style={styles.rightPanel}>
        <div style={styles.suggestionBox}>
          <h4 style={styles.title}>Suggestions For You</h4>

          <div style={styles.userItem}>User1</div>
          <div style={styles.userItem}>User2</div>
          <div style={styles.userItem}>User3</div>
        </div>
      </div>

    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    background: "#fafafa",
    width: "100%",
    minHeight: "100vh",
  },

  // to keep sidebar fixed-like layout
  sidebarContainer: {
    width: "250px",
    borderRight: "1px solid #e0e0e0",
    background: "#fff",
    height: "100vh",
    position: "fixed",
    left: 0,
    top: 0,
  },

  main: {
    marginLeft: "260px", // same as sidebar width
    width: "55%",
    padding: "20px 40px",
    boxSizing: "border-box",
  },

  rightPanel: {
    width: "25%",
    paddingTop: "20px",
    position: "fixed",
    right: "20px",
  },

  suggestionBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    border: "1px solid #e6e6e6",
  },

  title: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "15px",
  },

  userItem: {
    fontSize: "14px",
    padding: "8px 0",
    borderBottom: "1px solid #f1f1f1",
    cursor: "pointer",
  },
};

export default Home;
