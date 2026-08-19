import React from "react";
import {
  LayoutDashboard,
  Brain,
  History,
  BarChart3,
  Info,
  Settings,
  X,
} from "lucide-react";

export default function Sidebar({
  activeTab,
  setActiveTab,
  sidebarOpen,
  setSidebarOpen,
}) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "predict", label: "Predict Performance", icon: Brain },
    { id: "history", label: "Prediction History", icon: History },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "about", label: "About", icon: Info },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">
            <Brain size={22} />
          </div>
          <div>
            <span className="logo-text">SmartPredict AI</span>
            <span className="logo-subtitle">Performance Intelligence</span>
          </div>
        </div>
        <button
          className="sidebar-close-btn"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false); // Close sidebar on mobile after clicking
              }}
            >
              <IconComponent size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <p>SmartPredict AI v1.0</p>
      </div>
    </aside>
  );
}
