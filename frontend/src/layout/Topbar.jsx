import API from "../services/api";

export default function Topbar({ sheets, storyMode, setStoryMode }) {

  const saveDashboard = async () => {
    if (!sheets || sheets.every(s => s.charts.length === 0)) {
      alert("No charts to save");
      return;
    }
    try {
      const res = await API.post("/dashboard/save", { sheets: sheets });
      alert(`Dashboard saved! ID: ${res.data.dashboard_id}`);
    } catch (err) {
      console.error(err);
      alert("Save failed");
    }
  };

  const exportCSV = () => {
    alert("Export CSV must be done from individual table view.");
  };

  return (
    <div className="topbar">
      <div style={{ fontWeight: "600", fontSize: "16px", display: "flex", alignItems: "center", gap: "10px" }}>
        <span>DataForge</span>
        <span style={{ color: "var(--text-muted)", fontSize: "14px", fontWeight: "400" }}>/ {storyMode ? "Dashboard Story Mode" : "Active Workspace"}</span>
      </div>

      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        
        <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "500", color: "var(--text-muted)", cursor: "pointer", marginRight: "10px" }}>
          <input 
            type="checkbox" 
            checked={storyMode}
            onChange={(e) => setStoryMode(e.target.checked)}
            style={{ width: "16px", height: "16px", cursor: "pointer" }}
          />
          View Story Mode
        </label>

        {!storyMode && (
          <button onClick={exportCSV}>
            Export CSV
          </button>
        )}
        <button className="primary" onClick={saveDashboard}>
          Save Dashboard
        </button>
      </div>
    </div>
  );
}