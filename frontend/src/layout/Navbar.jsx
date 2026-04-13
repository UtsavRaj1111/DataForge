export default function Navbar({ datasetId }) {
  return (
    <div style={{
      height: "60px",
      borderBottom: "1px solid #1e293b",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 20px",
      background: "#020617"
    }}>
      
      {/* Left side */}
      <div style={{ fontSize: "18px", fontWeight: "bold" }}>
        📊 DataForge
      </div>

      {/* Center */}
      <div style={{ color: "#94a3b8" }}>
        {datasetId ? `Dataset ID: ${datasetId.slice(0, 8)}...` : "No dataset loaded"}
      </div>

      {/* Right side */}
      <div>
        <button>Export</button>
      </div>

    </div>
  );
}