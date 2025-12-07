import React from "react";

const Stories = () => {
  const users = ["John", "Emma", "Alex", "Riya", "Sam", "Kiran"];

  return (
    <div style={styles.container}>
      {users.map((name, index) => (
        <div key={index} style={styles.story}>
          <div style={styles.circle}></div>
          <p>{name}</p>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
    padding: "10px",
    overflowX: "auto",
  },
  story: {
    textAlign: "center",
  },
  circle: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background: "linear-gradient(45deg, #ff004f, #ff9900)",
    border: "3px solid white",
    marginBottom: "5px",
  },
};

export default Stories;
