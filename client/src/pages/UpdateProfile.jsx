// src/pages/UpdateProfile.jsx
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function UpdateProfile() {
  const { user, updateUser } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser({ name, email });
    alert("Profile Updated Successfully!");
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>Update Profile</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#1d1d1f",
          width: "350px",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "20px",
        }}
      >
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <button type="submit" style={btnStyle}>
          Save Changes
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "6px",
  border: "1px solid #444",
};

const btnStyle = {
  width: "100%",
  padding: "12px",
  background: "#2563eb",
  border: "none",
  color: "white",
  fontSize: "16px",
  borderRadius: "6px",
  marginTop: "10px",
  cursor: "pointer",
};
