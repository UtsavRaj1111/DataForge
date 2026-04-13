import { useState } from "react";
import Navbar from "../layout/Navbar";
import Sidebar from "../layout/Sidebar";
import FileUpload from "../components/FileUpload";
import DataTable from "../components/DataTable";
import ActionBar from "../components/ActionBar";
import API from "../services/api";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [datasetId, setDatasetId] = useState(null);

  const refreshData = async () => {
    if (!datasetId) return;

    const res = await API.get(`/upload/${datasetId}`);
    setData(res.data.data);
  };

  return (
    <div className="app-container">
      <Sidebar />

      <div className="main">
        
        {/* ✅ Navbar added here */}
        <Navbar datasetId={datasetId} />

        {/* Upload */}
        <FileUpload setData={setData} setDatasetId={setDatasetId} />

        {/* Actions + Table */}
        {datasetId && (
          <>
            <ActionBar datasetId={datasetId} refreshData={refreshData} />
            <DataTable data={data} />
          </>
        )}

      </div>
    </div>
  );
}