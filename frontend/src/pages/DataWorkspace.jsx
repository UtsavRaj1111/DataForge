import { useState, useEffect } from "react";
import Topbar from "../layout/Topbar";
import Sidebar from "../layout/Sidebar";
import UploadCard from "../components/Upload/UploadCard";
import DataSourceView from "./DataSourceView";
import SheetView from "./SheetView";
import DashboardView from "./DashboardView";

export default function DataWorkspace() {
  const [data, setData] = useState([]);
  const [datasetId, setDatasetId] = useState(null);
  
  // Views: 'upload', 'datasource', 'sheet', 'dashboard'
  const [activeView, setActiveView] = useState("upload");

  useEffect(() => {
    if (datasetId && activeView === "upload") {
      setActiveView("datasource");
    }
  }, [datasetId, activeView]);

  const renderActiveView = () => {
    if (activeView === "upload") {
      return (
        <div className="app">
          <Sidebar />
          <div className="main-content">
            <Topbar sheets={[]} storyMode={false} />
            <div className="workspace-layout">
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", width: "100%", background: "var(--bg-color)" }}>
                <UploadCard setData={setData} setDatasetId={setDatasetId} />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeView === "datasource") {
      return <DataSourceView data={data} datasetId={datasetId} />;
    }

    if (activeView === "sheet") {
      return <SheetView data={data} datasetId={datasetId} />;
    }

    if (activeView === "dashboard") {
      return <DashboardView data={data} datasetId={datasetId} />;
    }

    return null;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      
      {/* Main Container for the View */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
        {renderActiveView()}
      </div>

      {/* Global Bottom Status Bar only when dataset is active */}
      {datasetId && activeView !== "upload" && (
        <div style={{
          height: '32px',
          backgroundColor: '#f3f4f6',
          borderTop: '1px solid #d1d5db',
          display: 'flex',
          alignItems: 'center',
          fontSize: '12px',
          color: '#4b5563',
          zIndex: 1000
        }}>
          <div 
            className={`ds-nav-tab ${activeView === 'datasource' ? 'active' : ''}`}
            onClick={() => setActiveView('datasource')}
            style={{ padding: '0 16px', height: '100%', display: 'flex', alignItems: 'center', borderRight: '1px solid #d1d5db', cursor: 'pointer', backgroundColor: activeView === 'datasource' ? '#ffffff' : 'transparent', fontWeight: activeView === 'datasource' ? '500' : 'normal', color: activeView === 'datasource' ? '#111827' : 'inherit' }}
          >
            🛢️ Data Source
          </div>
          <div 
            className={`ds-nav-tab ${activeView === 'sheet' ? 'active' : ''}`}
            onClick={() => setActiveView('sheet')}
            style={{ padding: '0 16px', height: '100%', display: 'flex', alignItems: 'center', borderRight: '1px solid #d1d5db', cursor: 'pointer', backgroundColor: activeView === 'sheet' ? '#ffffff' : 'transparent', fontWeight: activeView === 'sheet' ? '500' : 'normal', color: activeView === 'sheet' ? '#111827' : 'inherit' }}
          >
            📊 Sheet 1
          </div>
          <div 
            className={`ds-nav-tab ${activeView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveView('dashboard')}
            style={{ padding: '0 16px', height: '100%', display: 'flex', alignItems: 'center', borderRight: '1px solid #d1d5db', cursor: 'pointer', backgroundColor: activeView === 'dashboard' ? '#ffffff' : 'transparent', fontWeight: activeView === 'dashboard' ? '500' : 'normal', color: activeView === 'dashboard' ? '#111827' : 'inherit' }}
          >
            📈 Dashboard 1
          </div>
          <div style={{ marginLeft: 'auto', paddingRight: '16px', display: 'flex', gap: '12px', fontSize: '14px' }}>
            <span title="New Worksheet" style={{ cursor: 'pointer' }} onClick={() => setActiveView('sheet')}>➕</span>
            <span title="New Dashboard" style={{ cursor: 'pointer' }} onClick={() => setActiveView('dashboard')}>⊞</span>
            <span title="New Story" style={{ cursor: 'pointer' }}>📖</span>
          </div>
        </div>
      )}
    </div>
  );
}