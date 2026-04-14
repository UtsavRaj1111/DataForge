import React from "react";
import ChartGrid from "./Charts/ChartGrid";

export default function StoryView({ sheets }) {

  if (!sheets || sheets.length === 0 || sheets.every(s => s.charts.length === 0)) {
    return (
      <div style={{ padding: "40px", textAlign: "center", color: "var(--text-muted)" }}>
        <h3>Your Story is Empty</h3>
        <p>Return to the workspace to build charts in your sheets before viewing the dashboard.</p>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, padding: "30px", overflowY: "auto", background: "var(--bg-color)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h1 style={{ color: "var(--text-main)", fontWeight: "700", margin: "0 0 10px 0" }}>Data Analytics Dashboard</h1>
          <p style={{ color: "var(--text-muted)" }}>Executive Summary View</p>
        </div>

        {sheets.map((sheet, index) => {
          if (sheet.charts.length === 0) return null;

          return (
            <div key={sheet.id} style={{ marginBottom: "50px" }}>
              <div style={{ 
                borderBottom: "2px solid var(--border-color)", 
                marginBottom: "20px", 
                paddingBottom: "10px",
                display: "flex",
                alignItems: "baseline",
                gap: "10px"
              }}>
                <h2 style={{ margin: 0, color: "var(--primary)", fontWeight: "600" }}>{sheet.name}</h2>
                <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>Section {index + 1}</span>
              </div>
              
              <div className="card" style={{ background: "transparent", border: "none", boxShadow: "none", padding: 0 }}>
                 <ChartGrid 
                    charts={sheet.charts} 
                    setCharts={() => {}} // Disabled editing in story mode
                  />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
