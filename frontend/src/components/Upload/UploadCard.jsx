import { useState } from "react";
import API from "../../services/api";
import "./UploadCard.css";

export default function UploadCard({ setData, setDatasetId }) {
  const [loadingType, setLoadingType] = useState(null);

  const handleFile = async (file, type) => {
    if (!file) return;

    setLoadingType(type);
    
    // Mock for JSON and XML as requested
    if (type === "json" || type === "xml") {
      setTimeout(() => {
        setDatasetId(`mock-${type}-dataset-123`);
        // Mocking some simple grid data based on Tableau image structure
        setData([
          { "Factory": "Daikibo Factory Meiyo", "Job Role": "C-Level", "Equality Score": -25, "Equality Class": "Highly Discriminative" },
          { "Factory": "Daikibo Factory Meiyo", "Job Role": "VP", "Equality Score": -26, "Equality Class": "Highly Discriminative" },
          { "Factory": "Daikibo Factory Meiyo", "Job Role": "Director", "Equality Score": -19, "Equality Class": "Unfair" },
          { "Factory": "Daikibo Factory Meiyo", "Job Role": "Sr. Manager", "Equality Score": -15, "Equality Class": "Unfair" }
        ]);
        setLoadingType(null);
      }, 1000);
      return;
    }

    // CSV Logic interacting with actual backend
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await API.post("/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setDatasetId(res.data.dataset_id);
      setData(res.data.preview);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoadingType(null);
    }
  };

  const uploadOptions = [
    { type: "csv", title: "Upload CSV", desc: "Standard comma-separated values", icon: "📊", accept: ".csv" },
    { type: "json", title: "Upload JSON", desc: "Structured hierarchical data", icon: "{} ", accept: ".json" },
    { type: "xml", title: "Upload XML", desc: "Extensible markup format", icon: "</>", accept: ".xml" }
  ];

  return (
    <div className="upload-container">
      <div className="upload-header">
        <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '8px' }}>Select Data Source</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '32px' }}>
          Choose your file format to begin connecting your data.
        </p>
      </div>

      <div className="upload-cards-grid">
        {uploadOptions.map((opt) => (
          <div key={opt.type} className="upload-card">
            <div className="upload-icon">
              {loadingType === opt.type ? "⌛" : opt.icon}
            </div>
            
            <h3 className="upload-title">
              {loadingType === opt.type ? "Processing..." : opt.title}
            </h3>
            
            <p className="upload-desc">{opt.desc}</p>
            
            <input
              type="file"
              accept={opt.accept}
              onChange={(e) => handleFile(e.target.files[0], opt.type)}
              style={{ display: "none" }}
              id={`fileUpload-${opt.type}`}
            />
            
            <label htmlFor={`fileUpload-${opt.type}`} className="upload-btn">
              Select File
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}