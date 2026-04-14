export default function UploadStats({ data }) {
  const rowCount = data ? data.length : 0;
  const colCount = data && data.length > 0 ? Object.keys(data[0]).length : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px", height: "100%" }}>
      <div className="card" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <h4 style={{ color: "var(--text-muted)", marginBottom: "5px" }}>Total Rows</h4>
        <div className="text-gradient" style={{ fontSize: "36px", fontWeight: "700" }}>
          {rowCount}
        </div>
      </div>

      <div className="card" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <h4 style={{ color: "var(--text-muted)", marginBottom: "5px" }}>Total Columns</h4>
        <div className="text-gradient" style={{ fontSize: "36px", fontWeight: "700" }}>
          {colCount}
        </div>
      </div>
    </div>
  );
}