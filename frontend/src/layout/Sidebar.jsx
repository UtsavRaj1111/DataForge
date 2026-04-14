export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo" style={{ color: "var(--primary)", fontSize: "24px" }}>
        ⌘
      </div>
      <div className="nav-item active" title="Workspace">📊</div>
      <div className="nav-item" title="Data Store">📁</div>
      <div className="nav-item" title="Settings">⚙️</div>
    </div>
  );
}