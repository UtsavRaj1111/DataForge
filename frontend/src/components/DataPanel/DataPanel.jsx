import React from "react";

export default function DataPanel({ columns }) {
  const onDragStart = (e, col) => {
    e.dataTransfer.setData("field", col);
  };

  return (
    <div className="left-panel">
      <div style={{ padding: "16px", borderBottom: "1px solid var(--border-color)", fontWeight: "600", fontSize: "14px" }}>
        Data Fields
      </div>
      <div style={{ padding: "16px" }}>
        {columns.length === 0 ? (
          <div style={{ fontSize: "13px", color: "var(--text-muted)", textAlign: "center", marginTop: "20px" }}>
            Upload a dataset to see available fields.
          </div>
        ) : (
          <div>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "12px", textTransform: "uppercase", fontWeight: "600", letterSpacing: "0.5px" }}>
              Columns ({columns.length})
            </div>
            {columns.map((col) => (
              <div 
                key={col} 
                className="draggable-item" 
                draggable 
                onDragStart={(e) => onDragStart(e, col)}
              >
                <span style={{ color: "var(--text-muted)" }}>∷</span> {col}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
