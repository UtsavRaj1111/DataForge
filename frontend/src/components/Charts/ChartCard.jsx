import BarChartComponent from "./BarChart";
import LineChartComponent from "./LineChart";

export default function ChartCard({ chart, onDelete }) {
  return (
    <div className="card" style={{ width: "100%", padding: "16px", display: "flex", flexDirection: "column" }}>
      
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "16px"
      }}>
        <h4 style={{ margin: 0, fontWeight: "600", fontSize: "14px", color: "var(--text-main)", textTransform: "capitalize" }}>
          {chart.type} Chart
        </h4>

        <button 
          onClick={onDelete}
          style={{
            background: "transparent",
            padding: "4px 8px",
            boxShadow: "none",
            border: "none",
            fontSize: "14px",
            color: "var(--text-muted)",
            cursor: "pointer"
          }}
          onMouseOver={(e) => e.target.style.color = "var(--danger)"}
          onMouseOut={(e) => e.target.style.color = "var(--text-muted)"}
        >
          Remove
        </button>
      </div>

      <div style={{ flex: 1, minHeight: "250px" }}>
        {chart.type === "bar" ? (
          <BarChartComponent data={chart.data} />
        ) : (
          <LineChartComponent data={chart.data} />
        )}
      </div>
    </div>
  );
}