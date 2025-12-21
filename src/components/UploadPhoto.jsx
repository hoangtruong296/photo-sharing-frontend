import React, { useState } from "react";
import { Dialog, Button, Typography } from "@mui/material";

export default function UploadPhoto({ open, onClose, onUploaded }) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  async function handleUpload() {
    if (!file) {
      setError("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("photo", file);

    const res = await fetch("http://localhost:8081/api/photo/new", {
      method: "POST",
      credentials: "include",
      body: formData,
    });

    if (!res.ok) {
      const er = await res.json();
      setError(er);
      return;
    }

    onUploaded();
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose}>
      <div style={{ padding: 20 }}>
        <Typography variant="h6">Upload Photo</Typography>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <Button onClick={handleUpload}>Upload</Button>
        <Typography color="error">{error}</Typography>
      </div>
    </Dialog>
  );
}
