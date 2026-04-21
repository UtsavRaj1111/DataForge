import React, { useState } from 'react';
import './DataSourceView.css';

export default function DataSourceView({ data, datasetId }) {
  // Extracting sample headers and a few rows for the grid
  const columns = data && data.length > 0 ? Object.keys(data[0]) : [];
  
  return (
    <div className="datasource-view">
      {/* Top Menu Bar */}
      <div className="ds-top-menu">
        <div className="ds-menu-links">
          <span>File</span>
          <span>Data</span>
          <span>Server</span>
          <span>Window</span>
          <span>Help</span>
        </div>
        <div className="ds-toolbar">
          <button className="tb-btn" title="Undo">↶</button>
          <button className="tb-btn" title="Redo">↷</button>
          <button className="tb-btn" title="Save">💾</button>
          <button className="tb-btn" title="Refresh">↻</button>
        </div>
      </div>

      <div className="ds-main-container">
        {/* Left Sidebar */}
        <div className="ds-sidebar">
          <div className="ds-sidebar-section">
            <div className="ds-section-header">
              <span className="ds-section-title">Connections</span>
              <span className="ds-add-link">Add</span>
            </div>
            <div className="ds-connection-item active">
              <div className="ds-conn-name">{datasetId || "Data Source"}</div>
              <div className="ds-conn-type">Microsoft Excel / CSV</div>
            </div>
          </div>
          
          <div className="ds-sidebar-section" style={{ flexGrow: 1 }}>
            <div className="ds-section-header">
              <span className="ds-section-title">Sheets</span>
            </div>
            <div className="ds-sheet-list">
              <div className="ds-sheet-item"># Sheet1</div>
              <div className="ds-sheet-item new-item">⚡ New Union</div>
              <div className="ds-sheet-item new-item">↗ New Table Extension</div>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="ds-content">
          {/* Top Canvas */}
          <div className="ds-canvas-area">
            <div className="ds-canvas-header">
              <div className="ds-canvas-title">Sheet1 ({datasetId || "Data Source"})</div>
              <div className="ds-connection-options">
                <div className="ds-conn-radio">
                  <span>Connection</span>
                  <label><input type="radio" name="conn" defaultChecked /> Live</label>
                  <label><input type="radio" name="conn" /> Extract</label>
                </div>
                <div className="ds-filters-info">
                  <span>Filters</span>
                  <span className="ds-add-link">0 Add</span>
                </div>
              </div>
            </div>
            
            <div className="ds-canvas-body">
              <div className="ds-table-block">
                Sheet1
              </div>
            </div>
          </div>

          {/* Bottom Data Sections */}
          <div className="ds-data-area">
            {/* Left Metadata Pane */}
            <div className="ds-metadata-pane">
              <div className="ds-meta-header">
                <div>
                  <label>Name</label>
                  <input type="text" defaultValue="Sheet1" className="ds-name-input" />
                </div>
                <div style={{ marginTop: '10px' }}>
                  <label>Description ✎</label>
                  <div className="ds-desc-text">No description available.</div>
                </div>
              </div>
              
              <div className="ds-meta-table-wrapper">
                <table className="ds-meta-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Field Name</th>
                      <th>Physical Table</th>
                      <th>Remote Field...</th>
                    </tr>
                  </thead>
                  <tbody>
                    {columns.map((col, idx) => (
                      <tr key={idx}>
                        <td className="type-abc">Abc</td>
                        <td>
                          {col} <span className="ds-dropdown-arrow">▼</span>
                        </td>
                        <td>Sheet1</td>
                        <td>{col}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Data Grid Pane */}
            <div className="ds-grid-pane">
              <div className="ds-grid-header">
                <select className="ds-sheet-select">
                  <option>Sheet1</option>
                </select>
                <div className="ds-row-count">
                  {columns.length} fields {data?.length || 0} rows ⚙️
                </div>
              </div>
              
              <div className="ds-data-table-wrapper">
                <table className="ds-data-table">
                  <thead>
                    <tr>
                      {columns.map((col, idx) => (
                        <th key={idx}>
                          <div className="th-type">Abc</div>
                          <div className="th-name">{col} ▼</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data && data.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {columns.map((col, cIdx) => (
                          <td key={cIdx}>{row[col]}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Status Bar */}
      <div className="ds-status-bar">
        <div className="ds-status-tab active">🛢️ Data Source</div>
        <div className="ds-status-tab">📊 Sheet 1</div>
        <div className="ds-status-tab">📖 Story 1</div>
        <div className="ds-status-tab">📈 Dashboard 1</div>
        <div className="ds-status-controls">
          <span title="New Worksheet">➕</span>
          <span title="New Dashboard">⊞</span>
          <span title="New Story">📖</span>
        </div>
      </div>
    </div>
  );
}
