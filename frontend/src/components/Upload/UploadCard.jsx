import { useState } from "react";
import API from "../../services/api";

export default function UploadCard({ setData, setDatasetId }) {
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      const res = await API.post("/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setDatasetId(res.data.dataset_id);
      setData(res.data.preview);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };
  const handleDragLeave = () => {
    setDragActive(false);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files[0]);
  };
  const handleChange = (e) => {
    handleFile(e.target.files[0]);
  };

  return (
    <div
      className="card"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        border: dragActive ? "2px solid var(--primary)" : "2px dashed var(--border-color)",
        background: dragActive ? "#eff6ff" : "var(--card-bg)",
        transition: "all 0.2s ease",
        cursor: "pointer",
        minHeight: "260px",
        textAlign: "center"
      }}
    >
      <div style={{ fontSize: "32px", marginBottom: "16px", color: "var(--primary)" }}>
        {loading ? "⌛" : "📊"}
      </div>

      <h2 style={{ margin: "0 0 8px 0", fontSize: "18px", fontWeight: "600" }}>
        {loading ? "Processing Data..." : "Upload your dataset"}
      </h2>

      <p style={{ color: "var(--text-muted)", fontSize: "13px", margin: "0 0 24px 0" }}>
        Drag and drop a CSV file to begin analysis
      </p>

      <input
        type="file"
        accept=".csv"
        onChange={handleChange}
        style={{ display: "none" }}
        id="fileUpload"
      />

      <label
        htmlFor="fileUpload"
        style={{
          padding: "8px 20px",
          background: "var(--primary)",
          color: "white",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "500",
          fontSize: "14px"
        }}
      >
        Select File
      </label>
    </div>
  );
}