import Sidebar from "../components/Sidebar";

const Settings = () => {
  return (
    <div style={styles.container}>
      <Sidebar />

      <div style={styles.content}>
        <h2>Settings</h2>

        <div style={styles.card}>
          <label>Username</label>
          <input type="text" placeholder="Enter username" style={styles.input} />

          <label>Email</label>
          <input type="email" placeholder="Enter email" style={styles.input} />

          <label>Password</label>
          <input type="password" placeholder="******" style={styles.input} />

          <button style={styles.saveBtn}>Save Changes</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { display: "flex" },
  content: { marginLeft: "260px", padding: "20px", width: "50%" },
  card: {
    marginTop: "20px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    background: "#fff",
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginBottom: "15px",
  },
  saveBtn: {
    background: "black",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
  },
};

export default Settings;
