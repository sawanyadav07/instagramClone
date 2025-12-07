// src/pages/UserList.jsx
import React from "react";

const dummyUsers = [
  { id: 1, name: "Sawan", email: "sawan@example.com" },
  { id: 2, name: "Rahul", email: "rahul@example.com" },
  { id: 3, name: "Pooja", email: "pooja@example.com" },
];

export default function UserList() {
  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>All Users</h1>

      <div style={{ marginTop: "20px" }}>
        {dummyUsers.map((u) => (
          <div
            key={u.id}
            style={{
              background: "#1d1d1f",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
              width: "350px",
            }}
          >
            <strong>{u.name}</strong>
            <p style={{ margin: "5px 0" }}>{u.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
