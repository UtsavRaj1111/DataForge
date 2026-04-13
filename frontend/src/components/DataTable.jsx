import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

export default function DataTable({ data }) {
  if (!data || data.length === 0) return <p>No data</p>;

  const columns = Object.keys(data[0]).map((key) => ({
    field: key,
    sortable: true,
    filter: true,
    resizable: true,
  }));

  return (
    <div className="table-container">
      <div className="ag-theme-alpine" style={{ height: "100%" }}>
        <AgGridReact rowData={data} columnDefs={columns} />
      </div>
    </div>
  );
}