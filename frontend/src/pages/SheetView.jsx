import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell
} from 'recharts';
import './SheetView.css';

const SHOW_ME_CHARTS = [
  { id: 'text_table', icon: '▦' }, { id: 'heat_map', icon: '🪟' }, { id: 'highlight_table', icon: '🧮' },
  { id: 'symbol_map', icon: '🗺️' }, { id: 'filled_map', icon: '📍' }, { id: 'pie_chart', icon: '🥧' },
  { id: 'horiz_bar', icon: '📊' }, { id: 'stacked_bar', icon: '⏸️' }, { id: 'side_by_side', icon: '🚻' },
  { id: 'tree_map', icon: '🔲' }, { id: 'circle_view', icon: '🔵' }, { id: 'side_circle', icon: '🫧' },
  { id: 'line_cont', icon: '📈' }, { id: 'line_disc', icon: '〰️' }, { id: 'dual_line', icon: '✖️' },
  { id: 'area_cont', icon: '🗻' }, { id: 'area_disc', icon: '⛰️' }, { id: 'dual_combo', icon: '💹' }
];

const CUSTOM_COLORS = ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f', '#edc948', '#b07aa1'];

export default function SheetView({ data, datasetId }) {
  const [columns, setColumns] = useState([]);
  const [rows, setRows] = useState([]);
  const [activeTab, setActiveTab] = useState('Data');

  // Extract dimensions and measures
  const dimensions = [];
  const measures = [];
  
  if (data && data.length > 0) {
    const keys = Object.keys(data[0]);
    keys.forEach(k => {
      if (typeof data[0][k] === 'number') measures.push(k);
      else dimensions.push(k);
    });
  } else {
    // Mock for UI preview if no data
    dimensions.push("Equality Class", "Factory", "Job Role", "Measure Names");
    measures.push("Equality Score", "Sheet1 (Count)", "Measure Values");
  }

  const handleDragStart = (e, field, type) => {
    e.dataTransfer.setData("field", field);
    e.dataTransfer.setData("type", type);
  };

  const handleDrop = (e, dropZone) => {
    e.preventDefault();
    const field = e.dataTransfer.getData("field");
    const type = e.dataTransfer.getData("type");
    
    if (dropZone === 'columns' && !columns.includes(field)) {
      setColumns([...columns, field]);
    } else if (dropZone === 'rows' && !rows.includes(field)) {
      setRows([...rows, field]);
    }
  };

  const handleRemoveField = (field, dropZone) => {
    if (dropZone === 'columns') setColumns(columns.filter(c => c !== field));
    else setRows(rows.filter(r => r !== field));
  };

  // Grouping data for a stacked / aggregate chart
  let chartData = [];
  if (data && data.length > 0 && columns.length > 0 && rows.length > 0) {
    const dim = columns[0]; // Take first dimension
    const mes = rows[0]; // Take first measure
    
    const aggregated = {};
    data.forEach(row => {
      const dv = row[dim];
      const mv = row[mes];
      if (dv && typeof mv === 'number') {
        if (!aggregated[dv]) aggregated[dv] = 0;
        aggregated[dv] += mv;
      }
    });
    chartData = Object.keys(aggregated).map(k => ({
      name: k,
      value: aggregated[k]
    }));
  } else {
    // Generate mock graph mapping to image if empty logic
    chartData = [
      { name: 'Data 1', value: -400 },
      { name: 'Data 2', value: -250 },
      { name: 'Data 3', value: -125 },
      { name: 'Data 4', value: -40 },
    ]
  }

  return (
    <div className="sheet-view">
      {/* Top Menu Sync */}
      <div className="sv-top-menu">
        <div className="sv-menu-links">
          <span>File</span><span>Data</span><span>Worksheet</span><span>Dashboard</span>
          <span>Story</span><span>Analysis</span><span>Map</span><span>Format</span>
          <span>Server</span><span>Window</span><span>Help</span>
        </div>
        <div className="sv-toolbar">
          <button className="tb-btn">↶</button>
          <button className="tb-btn">↷</button>
          <button className="tb-btn">💾</button>
          <button className="tb-btn">➕</button>
          <span className="tb-separator"></span>
          <button className="tb-btn">T</button>
          <button className="tb-btn">Standard ▼</button>
        </div>
      </div>

      <div className="sv-main-layout">
        
        {/* Left Sidebar */}
        <div className="sv-sidebar">
          <div className="sv-tabs">
            <div className={`sv-tab ${activeTab === 'Data' ? 'active' : ''}`} onClick={() => setActiveTab('Data')}>Data</div>
            <div className={`sv-tab ${activeTab === 'Analytics' ? 'active' : ''}`} onClick={() => setActiveTab('Analytics')}>Analytics</div>
          </div>
          
          <div className="sv-data-pane">
            <div className="sv-ds-title">🛢️ Sheet 1 ({datasetId || "Data Source"})</div>
            <div className="sv-search">
              <input type="text" placeholder="Search" />
              <span>🔍</span>
            </div>
            
            <div className="sv-fields-list">
              <div className="sv-fields-title">Tables</div>
              
              {/* Dimensions */}
              {dimensions.map(dim => (
                <div 
                  key={dim} className="sv-field-item dim-item"
                  draggable onDragStart={(e) => handleDragStart(e, dim, 'dimension')}
                >
                  <span className="sv-type-icon text-icon">Abc</span> {dim}
                </div>
              ))}
              
              <div style={{ margin: '12px 0', borderTop: '1px solid #e5e7eb' }}></div>

              {/* Measures */}
              {measures.map(mes => (
                <div 
                  key={mes} className="sv-field-item mes-item"
                  draggable onDragStart={(e) => handleDragStart(e, mes, 'measure')}
                >
                  <span className="sv-type-icon num-icon">#</span> {mes}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Panel (Pages, Filters, Marks) */}
        <div className="sv-config-panel">
          <div className="sv-config-box">
            <div className="sv-box-header">Pages</div>
            <div className="sv-box-body empty-box"></div>
          </div>
          
          <div className="sv-config-box">
            <div className="sv-box-header">Filters</div>
            <div className="sv-box-body empty-box"></div>
          </div>
          
          <div className="sv-marks-card">
            <div className="sv-box-header">Marks</div>
            <select className="sv-marks-select">
              <option>Automatic</option>
              <option>Bar</option>
              <option>Line</option>
            </select>
            
            <div className="sv-marks-grid">
              <div className="sv-mark-btn"><div className="sv-mark-icon color-icon"></div>Color</div>
              <div className="sv-mark-btn"><div className="sv-mark-icon size-icon">◩</div>Size</div>
              <div className="sv-mark-btn"><div className="sv-mark-icon label-icon">T</div>Label</div>
              <div className="sv-mark-btn"><div className="sv-mark-icon detail-icon">⋮</div>Detail</div>
              <div className="sv-mark-btn"><div className="sv-mark-icon tooltip-icon">💬</div>Tooltip</div>
            </div>
            
            <div className="sv-marks-dropped">
               {/* Mocking the drops inside Marks */}
               <div className="sv-pill mark-pill"><span className="color-indicator"></span> Factory</div>
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="sv-canvas">
          {/* Columns & Rows Input */}
          <div className="sv-axis-inputs">
            <div className="sv-axis-row">
              <div className="sv-axis-label">iii Columns</div>
              <div className="sv-axis-dropzone" onDragOver={(e) => e.preventDefault()} onDrop={(e) => handleDrop(e, 'columns')}>
                {columns.map(col => (
                  <div key={col} className="sv-pill dim-pill" onClick={() => handleRemoveField(col, 'columns')}>{col} <span className="pill-close">▼</span></div>
                ))}
              </div>
            </div>
            <div className="sv-axis-row">
              <div className="sv-axis-label">☰ Rows</div>
              <div className="sv-axis-dropzone" onDragOver={(e) => e.preventDefault()} onDrop={(e) => handleDrop(e, 'rows')}>
                {rows.map(row => (
                  <div key={row} className="sv-pill mes-pill" onClick={() => handleRemoveField(row, 'rows')}>SUM({row}) <span className="pill-close">▼</span></div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Chart Display */}
          <div className="sv-chart-display">
            <div className="sv-chart-title">Sheet 1</div>
            <div className="sv-chart-container">
              {columns.length > 0 || rows.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 50 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <RechartsTooltip />
                    <Bar dataKey="value" stackId="a">
                      {chartData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={CUSTOM_COLORS[index % CUSTOM_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#9ca3af', fontStyle: 'italic' }}>
                  Drag dimensions and measures here.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Show Me sidebar */}
        <div className="sv-show-me">
          <div className="sv-show-me-header">📊 Show Me</div>
          <div className="sv-show-me-grid">
            {SHOW_ME_CHARTS.map(chart => (
              <div key={chart.id} className="sv-show-me-item">
                {chart.icon}
              </div>
            ))}
          </div>
          <div className="sv-show-me-footer">
            For a side-by-side bar chart use:<br />
            <span className="sv-req dimdim">▦ Measure</span><br />
            <span className="sv-req dimdim">▦ Dimension</span><br />
            <span className="sv-req dimdim">▦ Dimension</span>
          </div>
        </div>
        
      </div>
    </div>
  );
}
