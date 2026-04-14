import React from "react";
import API from "../services/api";

const CleaningPanel = ({ datasetId, refreshData }) => {

  const removeNulls = async () => {
    try {
      await API.post("/clean/remove-null", { dataset_id: datasetId });
      refreshData();
    } catch(e) {
      console.error(e);
      alert("Failed to remove nulls");
    }
  };

  const removeDuplicates = async () => {
    try {
      await API.post("/clean/remove-duplicates", { dataset_id: datasetId });
      refreshData();
    } catch(e) {
      console.error(e);
      alert("Failed to remove duplicates");
    }
  };

  return (
    <div className="card" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <h3 className="text-gradient">Data Cleansing</h3>
      <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "20px" }}>
        Sanitize your dataset by removing null values or resolving duplicated rows. Ensure accuracy before generating charts.
      </p>

      <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
        <button 
          onClick={removeNulls} 
          style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid var(--glass-border)", color: "var(--accent-cyan)" }}
        >
          Remove Nulls
        </button>
        <button 
          onClick={removeDuplicates}
          style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid var(--glass-border)", color: "var(--accent-purple)" }}
        >
          Remove Duplicates
        </button>
      </div>
    </div>
  );
};

export default CleaningPanel;