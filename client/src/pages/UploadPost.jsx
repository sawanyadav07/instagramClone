// src/pages/UploadPost.jsx
import React, { useState } from "react";

export default function UploadPost() {
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");

  return (
    <div style={{ padding: 40 }}>
      <h2>Create a Post</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <textarea
        placeholder="Write a caption..."
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />

      <button style={{ marginTop: 10 }}>Upload</button>
    </div>
  );
}
