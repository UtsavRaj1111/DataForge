export default function UploadTable({ data }) {

  if (!data || data.length === 0) {
    return (
      <div className="card" style={{ padding: "40px", textAlign: "center" }}>
        <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>No dataset uploaded</p>
      </div>
    );
  }

  const columns = Object.keys(data[0]);

  return (
    <div className="data-table-container">
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.slice(0, 15).map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={col}>{row[col] !== null ? String(row[col]) : "-"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ padding: "8px 16px", borderTop: "1px solid var(--border-color)", fontSize: "11px", color: "var(--text-muted)", textAlign: "right", background: "var(--bg-color)" }}>
        Previewing top 15 rows
      </div>
    </div>
  );
}