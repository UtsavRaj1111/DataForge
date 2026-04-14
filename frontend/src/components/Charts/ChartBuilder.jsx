import { useState } from "react";
import API from "../../services/api";

export default function ChartBuilder({ datasetId, addChart }) {
  const [xCol, setXCol] = useState(null);
  const [yCol, setYCol] = useState(null);
  const [chartType, setChartType] = useState("bar");

  // Drag handlers
  const onDragOver = (e) => { e.preventDefault(); };

  const onDropX = (e) => {
    e.preventDefault();
    const field = e.dataTransfer.getData("field");
    if (field) setXCol(field);
  };

  const onDropY = (e) => {
    e.preventDefault();
    const field = e.dataTransfer.getData("field");
    if (field) setYCol(field);
  };

  const generateChart = async () => {
    if (!xCol || !yCol) return alert("Please drop fields into X and Y Axis.");

    try {
      const res = await API.post(`/chart/${chartType}`, {
        dataset_id: datasetId,
        x_column: xCol,
        y_column: yCol,
      });

      addChart({
        type: chartType,
        data: res.data,
      });
      
      // Reset after add
      setXCol(null);
      setYCol(null);
    } catch (err) {
      console.error(err);
      alert("Failed to generate chart.");
    }
  };

  return (
    <div className="right-panel">
      <div style={{ padding: "16px", borderBottom: "1px solid var(--border-color)", fontWeight: "600", fontSize: "14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span>Visualizations</span>
        <select value={chartType} onChange={(e) => setChartType(e.target.value)} style={{ padding: "4px 8px", fontSize: "12px", border: "1px solid var(--border-color)", borderRadius: "4px" }}>
          <option value="bar">Bar Chart</option>
          <option value="line">Line Chart</option>
        </select>
      </div>

      <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "20px", flex: 1 }}>
        <div>
          <div style={{ fontSize: "12px", fontWeight: "600", color: "var(--text-muted)", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            X-Axis
          </div>
          <div 
            className={`drop-zone ${xCol ? 'active' : ''}`}
            onDragOver={onDragOver}
            onDrop={onDropX}
          >
            {xCol ? <span className="dropped-item">{xCol} <span style={{cursor: "pointer", marginLeft: "4px"}} onClick={(e) => { e.stopPropagation(); setXCol(null); }}>✕</span></span> : "Drop field here"}
          </div>
        </div>

        <div>
           <div style={{ fontSize: "12px", fontWeight: "600", color: "var(--text-muted)", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Y-Axis
          </div>
          <div 
            className={`drop-zone ${yCol ? 'active' : ''}`}
            onDragOver={onDragOver}
            onDrop={onDropY}
          >
            {yCol ? <span className="dropped-item">{yCol} <span style={{cursor: "pointer", marginLeft: "4px"}} onClick={(e) => { e.stopPropagation(); setYCol(null); }}>✕</span></span> : "Drop field here"}
          </div>
        </div>

        <button className="primary" onClick={generateChart} style={{ marginTop: "auto" }}>
          Generate Chart
        </button>
      </div>
    </div>
  );
}