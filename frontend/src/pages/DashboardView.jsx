import React, { useState } from 'react';
import './DashboardView.css';

export default function DashboardView({ data, datasetId }) {
  const [activeTab, setActiveTab] = useState('Dashboard');

  return (
    <div className="dashboard-view">
      {/* Top Menu Sync */}
      <div className="dv-top-menu">
        <div className="dv-menu-links">
          <span>File</span><span>Data</span><span>Worksheet</span><span>Dashboard</span>
          <span>Story</span><span>Analysis</span><span>Map</span><span>Format</span>
          <span>Server</span><span>Window</span><span>Help</span>
        </div>
        <div className="dv-toolbar">
          <button className="tb-btn">↶</button>
          <button className="tb-btn">↷</button>
          <button className="tb-btn">💾</button>
          <button className="tb-btn">➕</button>
          <span className="tb-separator"></span>
          <button className="tb-btn">T</button>
          <button className="tb-btn">Standard ▼</button>
        </div>
      </div>

      <div className="dv-main-layout">
        
        {/* Left Sidebar */}
        <div className="dv-sidebar">
          <div className="dv-tabs">
            <div className={`dv-tab ${activeTab === 'Dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('Dashboard')}>Dashboard</div>
            <div className={`dv-tab ${activeTab === 'Layout' ? 'active' : ''}`} onClick={() => setActiveTab('Layout')}>Layout</div>
          </div>
          
          <div className="dv-sidebar-content">
            {/* Device Preview */}
            <div className="dv-section">
              <div className="dv-device-box">
                <div className="dv-device-icon">📱</div>
                <div className="dv-device-text">
                  <div style={{fontWeight: 600}}>Default</div>
                  <div style={{color: '#6b7280', fontSize: '11px'}}>Phone</div>
                </div>
              </div>
              <button className="dv-device-btn">Device Preview</button>
            </div>

            {/* Size */}
            <div className="dv-section">
              <div className="dv-section-header">Size</div>
              <select className="dv-select-input">
                <option>Desktop Browser (1000 x 800)</option>
              </select>
            </div>

            {/* Sheets */}
            <div className="dv-section" style={{ flex: 0.5 }}>
              <div className="dv-section-header">Sheets</div>
              <div className="dv-sheet-item" draggable>
                ▦ Sheet 1
              </div>
            </div>

            {/* Objects */}
            <div className="dv-section" style={{ flex: 1, borderBottom: 'none' }}>
              <div className="dv-section-header">Objects</div>
              <div className="dv-objects-list">
                <div className="dv-object-item">▭ Horizontal Container</div>
                <div className="dv-object-item">▯ Vertical Container</div>
                <div className="dv-object-item">A Text</div>
                <div className="dv-object-item">🔌 Extension</div>
                <div className="dv-object-item">📈 Pulse Metric</div>
                <div className="dv-object-item">🖼️ Image</div>
              </div>

              <div className="dv-toggle-box">
                <button className="dv-toggle-btn active">Tiled</button>
                <button className="dv-toggle-btn">Floating</button>
              </div>

              <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
                <input type="checkbox" id="showTitle" />
                <label htmlFor="showTitle">Show dashboard title</label>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Canvas */}
        <div className="dv-canvas">
          <div className="dv-drop-zone">
            Drop sheets here
          </div>
        </div>

        {/* Right Show Me sidebar (Disabled state often in Dashboard) */}
        <div className="sv-show-me" style={{ opacity: 0.7 }}>
          <div className="sv-show-me-header">📊 Show Me</div>
          <div className="sv-show-me-grid">
            {/* Same icons, reusing grid layout basic */}
            <div className="sv-show-me-item">▦</div>
            <div className="sv-show-me-item">🪟</div>
            <div className="sv-show-me-item">🧮</div>
            <div className="sv-show-me-item">🗺️</div>
            <div className="sv-show-me-item">📍</div>
            <div className="sv-show-me-item">🥧</div>
            <div className="sv-show-me-item">📊</div>
            <div className="sv-show-me-item">⏸️</div>
            <div className="sv-show-me-item">🚻</div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
