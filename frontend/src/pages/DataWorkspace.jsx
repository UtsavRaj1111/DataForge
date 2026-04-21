import { useState, useEffect } from "react";
import Topbar from "../layout/Topbar";
import Sidebar from "../layout/Sidebar";
import UploadCard from "../components/Upload/UploadCard";
import UploadTable from "../components/Tables/UploadTable";
import ChartBuilder from "../components/Charts/ChartBuilder";
import ChartGrid from "../components/Charts/ChartGrid";
import DataPanel from "../components/DataPanel/DataPanel";
import StoryView from "../components/StoryView";
import DataSourceView from "./DataSourceView";
import API from "../services/api";

export default function DataWorkspace() {
  const [data, setData] = useState([]);
  const [datasetId, setDatasetId] = useState(null);
  const [activeView, setActiveView] = useState("upload");

  // Sheets management
  const [sheets, setSheets] = useState([{ id: 1, name: "Sheet 1", charts: [] }]);
  const [activeSheetId, setActiveSheetId] = useState(1);
  const [storyMode, setStoryMode] = useState(false);

  const activeSheet = sheets.find(s => s.id === activeSheetId);

  useEffect(() => {
    if (datasetId) {
      setActiveView("datasource");
    }
  }, [datasetId]);

  const addChartToActiveSheet = (chart) => {
    setSheets(sheets.map(s => {
      if (s.id === activeSheetId) {
        return { ...s, charts: [...s.charts, chart] };
      }
      return s;
    }));
  };

  const updateActiveSheetCharts = (newCharts) => {
    setSheets(sheets.map(s => {
      if (s.id === activeSheetId) {
        return { ...s, charts: newCharts };
      }
      return s;
    }));
  };

  const addSheet = () => {
    const newId = sheets.length > 0 ? Math.max(...sheets.map(s => s.id)) + 1 : 1;
    setSheets([...sheets, { id: newId, name: `Sheet ${newId}`, charts: [] }]);
    setActiveSheetId(newId);
  };

  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  if (activeView === "datasource") {
    return <DataSourceView data={data} datasetId={datasetId} onGoToWorkspace={() => setActiveView("workspace")} />;
  }

  return (
    <div className="app">
      <Sidebar />

      <div className="main-content">
        <Topbar sheets={sheets} storyMode={storyMode} setStoryMode={setStoryMode} />

        <div className="workspace-layout">
          
          {storyMode ? (
            <StoryView sheets={sheets} />
          ) : (
            <>
              {/* LEFT PANEL */}
              <DataPanel columns={columns} />

              {/* CENTER PANEL */}
              <div className="center-workspace">
                
                {/* Sheets Navigator */}
                {data.length > 0 && (
                  <div className="sheet-tabs">
                    {sheets.map(sheet => (
                      <div 
                        key={sheet.id}
                        className={`sheet-tab ${sheet.id === activeSheetId ? 'active' : ''}`}
                        onClick={() => setActiveSheetId(sheet.id)}
                      >
                        {sheet.name}
                      </div>
                    ))}
                    <div className="sheet-tab" onClick={addSheet} style={{ color: "var(--primary)", fontWeight: "bold" }}>
                      + New Sheet
                    </div>
                  </div>
                )}

                {activeView === "upload" ? (
                  <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", width: "100%" }}>
                    <UploadCard setData={setData} setDatasetId={setDatasetId} />
                  </div>
                ) : (
                  <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                    
                    {/* Active Sheet Charts */}
                    <div style={{ flex: 1, marginBottom: "30px" }}>
                       {activeSheet.charts.length === 0 ? (
                         <div style={{ height: "200px", border: "1px dashed var(--border-color)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "14px", background: "var(--card-bg)" }}>
                           Drag fields into the Chart Builder (Right) to create visualizations for {activeSheet.name}.
                         </div>
                       ) : (
                         <ChartGrid 
                            charts={activeSheet.charts} 
                            setCharts={updateActiveSheetCharts} 
                          />
                       )}
                    </div>

                    {/* Data Preview Table */}
                    <div style={{ marginTop: "auto" }}>
                      <div style={{ fontSize: "14px", fontWeight: "600", marginBottom: "10px" }}>Dataset Preview</div>
                      <UploadTable data={data} />
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT PANEL */}
              <ChartBuilder datasetId={datasetId} addChart={addChartToActiveSheet} />
            </>
          )}

        </div>
      </div>
    </div>
  );
}