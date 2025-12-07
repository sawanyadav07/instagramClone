import Sidebar from "../components/Sidebar";

const Messages = () => {
  const users = ["Emma", "Alex", "Riya", "Karan", "Sam"];

  return (
    <div style={styles.container}>
      <Sidebar />

      <div style={styles.chatContainer}>
        
        {/* Left User List */}
        <div style={styles.userList}>
          <h3>Messages</h3>
          {users.map((name, i) => (
            <div key={i} style={styles.userItem}>
              <div style={styles.userImage}></div>
              <p>{name}</p>
            </div>
          ))}
        </div>

        {/* Chat Box */}
        <div style={styles.chatBox}>
          <div style={styles.chatHeader}>Chat with Emma</div>

          <div style={styles.messagesArea}>
            <p style={styles.msgLeft}>Hi there!</p>
            <p style={styles.msgRight}>Hello 👋</p>
            <p style={styles.msgLeft}>How are you?</p>
          </div>

          <div style={styles.inputArea}>
            <input placeholder="Type a message..." style={styles.input} />
            <button style={styles.sendBtn}>Send</button>
          </div>
        </div>

      </div>
    </div>
  );
};

const styles = {
  container: { display: "flex" },
  chatContainer: { display: "flex", marginLeft: "260px", width: "100%" },
  userList: {
    width: "300px",
    borderRight: "1px solid #ddd",
    padding: "20px",
  },
  userItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 0",
    cursor: "pointer",
  },
  userImage: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#ccc",
  },
  chatBox: { width: "100%" },
  chatHeader: {
    padding: "15px",
    borderBottom: "1px solid #ddd",
    fontWeight: "bold",
  },
  messagesArea: {
    height: "60vh",
    padding: "20px",
    overflowY: "auto",
  },
  msgLeft: {
    background: "#eee",
    padding: "10px",
    width: "fit-content",
    borderRadius: "10px",
    marginBottom: "10px",
  },
  msgRight: {
    background: "#aee1ff",
    padding: "10px",
    width: "fit-content",
    borderRadius: "10px",
    marginBottom: "10px",
    marginLeft: "auto",
  },
  inputArea: {
    display: "flex",
    borderTop: "1px solid #ddd",
    padding: "10px",
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  sendBtn: {
    padding: "10px 20px",
    marginLeft: "10px",
    background: "black",
    color: "white",
    borderRadius: "6px",
  },
};

export default Messages;
